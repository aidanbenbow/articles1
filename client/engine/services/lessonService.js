import { LessonState } from "../state/lessonState.js"
import { saveLessonProgress } from "../api/lessonProgressApi.js"
import { progressConfig } from "../layout/config/progressConfig.js"
import { SCORING_CONFIG } from "../layout/config/scoringConfig.js"



export class LessonService {
    constructor(surveyApi, lessonProgressStore,getUserId, getAccessToken) {
        this.surveyApi = surveyApi
        this.lessonProgressStore = lessonProgressStore
        this.getUserId = getUserId
        this.getAccessToken = getAccessToken
        this.lesson = new LessonState()
        this.lessonUserId = null;
    this.completedAt = null;
    this.lastSaveError = null;
        this.progressSaveQueue = Promise.resolve()
    }
    startLesson(lessonData) {
    const userId = this.getUserId();

    if (!userId) {
        throw new Error(
            'A learner must be signed in before starting a lesson'
        );
    }
if (this.lessonUserId && this.lessonUserId !== userId) {
    throw new Error(
        "The previous learner's lesson must be saved before switching accounts"
    );
}
    this.lessonUserId = userId;
    this.completedAt = null;

    this.lesson = new LessonState(lessonData);

    const savedProgress = this.lessonProgressStore.get(
        userId,
        this.lesson.articleId
    );

    this.lesson.start();

    if (savedProgress) {
        this.completedAt = savedProgress.completedAt ?? null;

        this.lesson.restoreProgress(savedProgress);

        if (this.lesson.phase === 'active') {
            this.lesson.startActiveSession();
        }
    } else {
        this.lessonProgressStore.update(
            userId,
            this.lesson.articleId,
            {
                status: 'in_progress',
                progressPercent: 0,
                currentActivityId: this.lesson.currentSectionId,
                completedActivityIds: [],
                startedAt: this.lesson.startedAt
            }
        );
    }

    this.syncProgress();

    return this.lesson;
}
    startPhase() {
        this.lesson.startPhase()
        this.syncProgress()
    }
  async  finishLesson() {
        const current = this.lesson.getCurrentSection()

    if (current) {
        const activity = this.lesson.activities[current.id]

        if (!activity?.isComplete()) {
            console.warn('Cannot finish: current section is incomplete')
            return false
        }

        this.lesson.completeSection(current.id)
    }

    if (!this.lesson.completed) {
        this.lesson.end()
    }

    this.syncProgress()
await this.flushProgressSaves()
    return this.lesson.getResults()
    }
   async flushProgressSaves() {
    await this.progressSaveQueue;

    if (this.lastSaveError) {
        const error = this.lastSaveError;
        this.lastSaveError = null;
        throw error;
    }
}

async saveAndPauseLesson() {
    const lesson = this.lesson;

    if (!lesson || !this.lessonUserId) {
        return;
    }

    // Stop counting active learning time.
    lesson.stopActiveSession();

    // Save the final state.
    this.syncProgress();

    // Wait for the backend write.
    await this.flushProgressSaves();
}
    syncProgress() {
        const userId = this.lessonUserId 

if (!userId) {
    console.warn('Cannot save lesson progress: no logged-in user')
    return
}
// Prevent an old lesson from saving after another learner signs in.
    const currentUserId = this.getUserId();

    if (currentUserId !== userId) {
        console.warn(
            'Lesson save blocked: the authenticated learner has changed'
        );
        return;
    }
    if (!this.lesson?.articleId) {
        return
    }

    const progress = this.lesson.getProgress()
const totalScore = this.lesson.getScoreTotal()
const maxPossibleScore = this.lesson.getMaxPossibleScore()
const scorePercentage = maxPossibleScore > 0
    ? Math.round((totalScore / maxPossibleScore) * 100)
    : null
        const quizAnswers = {}
         let quizScore = 0

    const surveyResponses = {}
    const orderingAnswers = {}
const dragDropAnswers = {}
    for (const [sectionId, activity] of Object.entries(
        this.lesson.activities
    )) {
        if (activity.type === 'quiz') {
            quizAnswers[sectionId] = activity.getAnswers()

            quizScore += activity.getScore()
        }

        if (activity.type === 'survey') {
    const response = activity.getResponse()

    if (response) {
        surveyResponses[sectionId] = {
            response,
            results: activity.getResults()
        }
    }
}

        if (activity.type === 'ordering') {
            orderingAnswers[sectionId] = {
                items: activity.getItems(),
                checked: activity.getChecked(),
                correct: activity.isCorrect(),
                correctCount: activity.correctCount,
    totalCount: activity.getItems().length,
                feedback: activity.getFeedback()
            }
        }
       if (activity.type === 'dragdrop') {
    dragDropAnswers[sectionId] = {
        answers: activity.getAnswers(),
        wordbank: activity.getWordbank(),
        checked: activity.getChecked(),
        correct: activity.isCorrect(),
        correctCount: activity.correctCount,
        totalCount: Object.keys(activity.correctAnswers).length,
        feedback: activity.getFeedback(),
        scoreAwarded: activity.scoreAwarded
    }
}
    }
const completedAt = this.lesson.completed
    ? (this.lesson.completedAt ?? new Date().toISOString())
    : null
 const result =   this.lessonProgressStore.update(userId,
        this.lesson.articleId,
        {
            status: this.lesson.completed? 'completed': 'in_progress',

            progressPercent: progress,

            currentActivityId:this.lesson.currentSectionId,

            completedActivityIds:[...this.lesson.completedSections],

            quizAnswers,
            quizScore,
            totalScore,
            maxPossibleScore,
            scorePercentage,
            scoringVersion: SCORING_CONFIG.version,
            surveyResponses,
            orderingAnswers,
dragDropAnswers,
            completedAt,
            activeTimeSeconds: this.lesson.activeTimeSeconds,
            startedAt: this.lesson.startedAt ?? null,
lastAccessedAt: new Date().toISOString(),
        }
    )
   
if (progressConfig.enabled) {
    this.progressSaveQueue = this.progressSaveQueue
        .catch(() => {})
        .then(async () => {

            // Check learner ownership before requesting token.
            if (this.getUserId() !== userId) {
                console.warn(
                    'Queued lesson save cancelled: learner changed'
                );
                return;
            }

            // Retrieve Cognito access token.
            const accessToken = await this.getAccessToken();

            if (!accessToken) {
                throw new Error(
                    'Cannot save lesson progress: authentication token missing.'
                );
            }

            // Check ownership again before sending request.
            if (this.getUserId() !== userId) {
                console.warn(
                    'Queued lesson save cancelled: learner changed'
                );
                return;
            }

            // Send progress with authentication.
            await saveLessonProgress(result, accessToken);
        })
        .catch(error => {
            console.error(
                'Failed to save lesson progress to the server:',
                error
            );

            this.lastSaveError = error;
        });
}

return result
}

    getLesson() {
        return this.lesson
    }
    
   setCurrentSection(sectionId) {
    if (!this.lesson)       return 
    this.lesson.setCurrentSection(sectionId)
    this.syncProgress()
}
 
    answerQuiz(sectionId, quizId, optionIndex, correctAnswerIndex) {
const quiz = this.lesson.activities[sectionId]

    if (!quiz || quiz.type !== 'quiz') {
       console.warn('[answerQuiz] No quiz state', {
            sectionId,
            quizId,
            availableActivityKeys: Object.keys(this.lesson.activities || {}),
            activityTypeAtKey: quiz?.type
        })
        return {
            result: {
                isCorrect: false,
                invalid: true,
                reason: 'quiz-not-found'
            },
            score: 0,
            progress: this.lesson.getProgress(),
            currentSection: this.lesson.currentSectionId,
            total: 0,
            complete: false
        }
    }

    if (typeof quiz.answerQuestion !== 'function') {
        console.warn(
            `Invalid quiz state for sectionId: ${sectionId} (missing answerQuestion)`
        )
        return {
            result: {
                isCorrect: false,
                invalid: true,
                reason: 'invalid-quiz-state'
            },
            score:
                typeof quiz.getScore === 'function'
                    ? quiz.getScore()
                    : Number(quiz.score ?? 0),
            progress: this.lesson.getProgress(),
            currentSection: this.lesson.currentSectionId,
            total:
                typeof quiz.getTotalQuestions === 'function'
                    ? quiz.getTotalQuestions()
                    : 0,
            complete:
                typeof quiz.isComplete === 'function'
                    ? quiz.isComplete()
                    : Boolean(quiz.completed)
        }
    }

    const result = quiz.answerQuestion(
        quizId,
        optionIndex,
        correctAnswerIndex
    )
       
    this.syncProgress()

    return {
        result,
        score:
            typeof quiz.getScore === 'function'
                ? quiz.getScore()
                : Number(quiz.score ?? 0),
        progress: this.lesson.getProgress(),
        currentSection: this.lesson.currentSectionId,
        total:
            typeof quiz.getTotalQuestions === 'function'
                ? quiz.getTotalQuestions()
                : 0,
        complete:
            typeof quiz.isComplete === 'function'
                ? quiz.isComplete()
                : Boolean(quiz.completed)
    }
}
      completeSection(sectionId) {
        this.lesson.completeSection(sectionId)
        this.syncProgress()
    }
      async answerSurvey(surveyId, optionIndex) {
        const survey = this.lesson.activities[surveyId]

        if (!survey || survey.type !== 'survey') {
            console.warn(
                `No survey found for surveyId: ${surveyId}`
            )
            return {
                success: false,
                reason: 'survey-not-found'
            }
        }
    const result = survey.answerQuestion(optionIndex)

    if (result.alreadyAnswered) {
        return result
    }

    const results =await this.surveyApi.recordSurveyResponse( surveyId, optionIndex)

    survey.setResults(results)

    this.syncProgress()

    return {
        ...result,
        results
    }
}
    updateCurrentSection(sectionId) {
    this.lesson.setCurrentSection(sectionId)
    this.syncProgress()
}
async advanceSection() {
    const moved =this.lesson.advanceSection()
    if (!moved)return {
        success: true,
        completed: false
    }
        this.syncProgress()
    if (this.lesson.completed) {
        const results = await this.finishLesson()
        return {
            success: true,
            completed: true,
            results
        }
    }
  return {
        success: true,
        completed: false
    }
  
}
moveOrderingItem( sectionId, itemIndex, direction
) {
    const activity =this.lesson.activities[sectionId]

    if (!activity || activity.type !== 'ordering') {
        return {
            success: false,
            reason: 'activity-not-found-or-not-ordering'
        }
    }

const result = activity.moveItem(itemIndex, direction)

        if (result)   this.syncProgress()
        return result
}
checkOrdering(sectionId) {
    const activity =this.lesson.activities[sectionId]

        const section = this.lesson.sections.find( section => section.id === sectionId)

    if (!activity || !section || activity.type !== 'ordering') {
        return {
            success: false,
            reason: 'activity-not-found-or-not-ordering'
        }
    }

    const result = activity.checkAnswer(section.items)

        this.syncProgress()

        return {
            result,
            feedback: activity.getFeedback()
        }

}
checkDragDrop(sectionId) {
    const activity = this.lesson.activities[sectionId]

    if (!activity || activity.type !== 'dragdrop') {
        return {
            success: false,
            reason: 'activity-not-found-or-not-dragdrop'
        }
    }

    const result = activity.checkAnswers()
      

    this.syncProgress()

    return {
        ...result,
        totalScore: this.lesson.getScoreTotal(),
        progress: this.lesson.getProgress(),
        complete: activity.isComplete(),
        feedback: activity.getFeedback()
    }
}
placeDragDropWord(sectionId, gapIndex, word) {
    const activity = this.lesson.activities[sectionId]

    if (!activity || activity.type !== 'dragdrop') {
        return false
    }

    const result = activity.placeWord(gapIndex, word)

    if (result) {
        this.syncProgress()
    }

    return result
}
reorderOrderingItem(sectionId, sourceIndex, targetIndex) {
    const activity = this.lesson.activities[sectionId]

    if (!activity || activity.type !== 'ordering') {
        return false
    }

    const result = activity.reorderItem(sourceIndex, targetIndex)

    if (result) {
        this.syncProgress()
    }

    return result
}
}
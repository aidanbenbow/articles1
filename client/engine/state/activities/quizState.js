import { SCORING_CONFIG } from '../../layout/config/scoringConfig.js'
import { ActivityState } from './activityState.js'

// filepath: d:\articles1\client\engine\state\activities\quizState.js

export class QuizState extends ActivityState {
    constructor(section) {
        super(section)
        this.answers = {}
        this.score = 0
        this.feedback = section.feedback || ''
        this.pointsPerCorrectAnswer = SCORING_CONFIG.activities.quiz.pointsPerCorrectAnswer
    }

    answerQuestion(questionId, selectedOptionIndex, correctAnswerIndex) {
        if (this.hasAnswered(questionId)) {
            return this.answers[questionId]
        }

        const isCorrect = selectedOptionIndex === correctAnswerIndex
const feedback = isCorrect
        ? this.section.correctFeedback || this.feedback
        : this.section.incorrectFeedback || this.feedback
        this.answers[questionId] = {
            selected: selectedOptionIndex,
            correct: correctAnswerIndex,
            isCorrect,
            feedback
        }

        if (isCorrect) {
            this.score+= this.pointsPerCorrectAnswer
        }
this.completed = true
        return this.answers[questionId]
    }
isComplete() {
    return this.completed
}
    getScore() {
        return this.score
    }

    getTotalQuestions() {
        
        return this.section?.question?.length ? 1 : 0
    }

    getAnsweredQuestions() {
        return Object.keys(this.answers).map(questionId => ({
            questionId,
            ...this.answers[questionId]
        }))
    }

    getAnsweredCount() {
        return Object.keys(this.answers).length
    }
    getAnswer(questionId) {
    return this.answers[questionId] ?? null
}

getAnswers() {
        return this.answers
    }

    hasAnswered(questionId) {
        return questionId in this.answers
    }

    resetAnswers() {
        this.answers = {}
        this.score = 0
        this.completed = false
    }
    restoreAnswers(answers = {}) {
    this.answers = { ...answers }

    this.score = Object.values(this.answers).reduce(
        (total, answer) => total + (answer.isCorrect ? this.pointsPerCorrectAnswer : 0),
        0
    )

    this.completed = Object.keys(this.answers).length > 0
}
}
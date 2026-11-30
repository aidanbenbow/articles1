
export function getLessonStats({ lesson, analytics }) {
if (!lesson) return ''

    const stats = []
    const lessonTotal = lesson.lessonTotal || 0
    const quizCount = lesson.quizTotal || 0
    const surveyCount = lesson.surveyTotal || 0
const orderingCount = lesson.orderingTotal || 0
const dragDropCount = lesson.dragDropTotal || 0
if (lessonTotal) stats.push(`${lessonTotal} activities`)
    if (quizCount) stats.push(`${quizCount} quizzes`)
    if (surveyCount) stats.push(`${surveyCount} surveys`)
    if (orderingCount) stats.push(`${orderingCount} ordering tasks`)
    if (dragDropCount) stats.push(`${dragDropCount} drag and drop tasks`)
    if (analytics?.available && analytics.estimatedDurationMinutes > 0) {
        stats.push(`${analytics.estimatedDurationMinutes} min typical`)
    } else if (lesson.duration > 0) {
        stats.push(`${lesson.duration} min estimated`)
    }
    if (analytics?.available && analytics.participantCount != null) {
        stats.push(`${analytics.participantCount} learners`)
    }

    return stats.join(' • ')
}



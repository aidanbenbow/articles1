export function createLessonCardLayout(article, recommended = false) {
    const analytics = article.analytics;
    const hasAnalytics = analytics?.available === true;

    const difficulty =
        analytics?.empiricalDifficulty?.label ??
        article.difficulty ??
        'Not specified';

    const participantCount = hasAnalytics
        ? analytics.participantCount
        : null;

    const duration =
        analytics?.duration?.estimatedMinutes ??
        article.duration ??
        null;

    const isCompleted = article.completed === true;

    return {
        id: `lesson-card-${article.articleId}`,
        type: 'card',
        kind: recommended ? 'featuredLessonCard' : 'lessonCard',
        padding: 16,
        style: {
            card: {
                radius: recommended ? 16 : 14,
                surface: recommended ? '#eff6ff' : (isCompleted ? '#f0fdf4' : '#ffffff'),
                borderColor: recommended ? '#93c5fd' : (isCompleted ? '#bbf7d0' : '#e5e7eb'),
                borderWidth: recommended ? 2 : 1,
                shadowBlur: recommended ? 5 : 1,
                shadowOffsetY: recommended ? 2 : 0
            }
        },
        layout: {
            gap: 8
        },
        children: [
            ...(recommended ? [{
                id: `lesson-recommended-${article.articleId}`,
                type: 'text',
                typography: 'caption',
                color: '#1d4ed8',
                value: 'RECOMMENDED NEXT LESSON'
            }] : []),
            {
                id: `lesson-title-${article.articleId}`,
                type: 'text',
                typography: 'heading',
                color: 'heading',
                value: article.title
            },
            ...(article.description ? [{
                id: `lesson-description-${article.articleId}`,
                type: 'text',
                typography: 'paragraph',
                color: 'text',
                value: article.description
            }] : []),
            {
                id: `lesson-difficulty-${article.articleId}`,
                type: 'text',
                typography: 'caption',
                color: 'muted',
                value: `Difficulty: ${difficulty}`
            },
            ...(participantCount != null ? [{
                id: `lesson-popularity-${article.articleId}`,
                type: 'text',
                typography: 'caption',
                color: 'muted',
                value: `${participantCount} learners`
            }] : []),
            ...(duration != null ? [{
                id: `lesson-duration-${article.articleId}`,
                type: 'text',
                typography: 'caption',
                color: 'muted',
                value: `${duration} min`
            }] : []),
            {
                id: `lesson-action-${article.articleId}`,
                type: 'button',
                action: 'openLesson',
                articleId: article.articleId,
                completed: isCompleted,
                text: isCompleted
                    ? 'Review lesson →'
                    : recommended
                        ? 'Start this lesson →'
                        : 'Open lesson →',
                height: 44
            }
        ]
    };
}

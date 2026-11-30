
export function createLessonCardLayout(article, recommended = false) {
    const analytics = article.analytics;
    const hasAnalytics = analytics?.available === true;

    const difficulty =
        analytics?.empiricalDifficulty?.label ??
        article.difficulty ??
        'Unknown';

    const participantCount = hasAnalytics
        ? analytics.participantCount
        : null;

    const duration =
        analytics?.duration?.estimatedMinutes ??
        article.duration ??
        null;

    return {
        id: `lesson-card-${article.articleId}`,
        type: 'card',
        kind: recommended ? 'featuredLessonCard' : 'lessonCard',
        padding: 16,
        layout: {
            gap: 8
        },
        children: [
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
                completed: article.completed,
                text: article.completed
                    ? 'Review lesson →'
                    : recommended
                        ? 'Start learning →'
                        : 'Open lesson →'
            }
        ]
    };
}

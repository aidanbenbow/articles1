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
    const metadata = [
        difficulty,
        duration != null ? `${duration} min` : null,
        participantCount != null ? `${participantCount} learners` : null
    ].filter(Boolean).join('  ·  ');

    return {
        id: `lesson-card-${article.articleId}`,
        type: 'card',
        kind: recommended ? 'featuredLessonCard' : 'lessonCard',
        padding: 12,
        style: {
            card: {
                radius: recommended ? 14 : 12,
                surface: recommended ? '#eff6ff' : (isCompleted ? '#f0fdf4' : '#ffffff'),
                borderColor: recommended ? '#93c5fd' : (isCompleted ? '#bbf7d0' : '#e5e7eb'),
                borderWidth: recommended ? 2 : 1,
                shadowBlur: recommended ? 3 : 0,
                shadowOffsetY: recommended ? 1 : 0
            }
        },
        layout: {
            type: 'vertical',
            gap: 5
        },
        children: [
            ...(recommended ? [{
                id: `lesson-recommended-${article.articleId}`,
                type: 'text',
                typography: 'caption',
                color: '#1d4ed8',
                value: 'RECOMMENDED NEXT'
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
                typography: 'caption',
                color: 'text',
                value: article.description
            }] : []),
            {
                id: `lesson-footer-${article.articleId}`,
                type: 'card',
                padding: 0,
                style: {
                    card: {
                        surface: recommended ? '#eff6ff' : (isCompleted ? '#f0fdf4' : '#ffffff'),
                        borderWidth: 0,
                        radius: 0
                    }
                },
                layout: {
                    type: 'horizontal',
                    gap: 10,
                    wrap: true
                },
                children: [
                    {
                        id: `lesson-meta-${article.articleId}`,
                        type: 'text',
                        typography: 'caption',
                        color: 'muted',
                        value: metadata
                    },
                    {
                        id: `lesson-action-${article.articleId}`,
                        type: 'button',
                        action: 'openLesson',
                        articleId: article.articleId,
                        completed: isCompleted,
                        width: 170,
                        height: 36,
                        text: isCompleted
                            ? 'Review →'
                            : recommended
                                ? 'Start lesson →'
                                : 'Open lesson →'
                    }
                ]
            }
        ]
    };
}

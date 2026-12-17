function formatDuration(seconds = 0) {
    const totalSeconds = Math.max(0, Number(seconds) || 0);
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = Math.round(totalSeconds % 60);

    if (minutes < 1) return `${remainingSeconds}s`;
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
}

function metricCard(id, label, value, detail) {
    return {
        id,
        type: 'card',
        padding: 14,
        style: {
            card: {
                radius: 14,
                surface: '#ffffff',
                borderColor: '#e5e7eb',
                borderWidth: 1
            }
        },
        children: [
            {
                id: `${id}-label`,
                type: 'text',
                typography: 'caption',
                color: 'muted',
                value: label
            },
            {
                id: `${id}-value`,
                type: 'text',
                typography: 'heading',
                color: 'heading',
                value: String(value)
            },
            {
                id: `${id}-detail`,
                type: 'text',
                typography: 'caption',
                color: 'muted',
                value: detail
            }
        ]
    };
}

export const ANALYTICS_LAYOUT = {
    screen: 'analytics',

    nodes: (context) => {
        const analytics = context.engine.context.getLessonAnalyticsService();
        const completionRate = Number(analytics.getCompletionRate()) || 0;
        const difficulty = analytics.getDifficultyDistribution() || {};
        const progress = analytics.getAllProgress() || [];
        const completedLessons = progress.filter(
            record => record.status === 'completed'
        ).length;
        const averageActiveTime = Number(analytics.getAverageActiveTime()) || 0;
        const averageEstimatedDuration = Number(analytics.getAverageEstimatedDuration()) || 0;
        const leaderboard = context.engine.context.getLeaderboard?.() ?? { players: [] };
        const players = Array.isArray(leaderboard.players) ? leaderboard.players : [];

        const difficultyItems = [
            { key: 'easy', label: 'Easy', color: '#16a34a' },
            { key: 'medium', label: 'Medium', color: '#d97706' },
            { key: 'hard', label: 'Hard', color: '#dc2626' }
        ];

        return [
            {
                id: 'analytics-header',
                type: 'card',
                padding: 18,
                style: {
                    card: {
                        radius: 18,
                        surface: '#172554',
                        borderColor: '#172554'
                    }
                },
                children: [
                    {
                        id: 'analytics-eyebrow',
                        type: 'text',
                        typography: 'caption',
                        color: '#bfdbfe',
                        value: 'YOUR LEARNING OVERVIEW'
                    },
                    {
                        id: 'analytics-title',
                        type: 'text',
                        typography: 'title',
                        color: '#ffffff',
                        value: 'Learning analytics'
                    },
                    {
                        id: 'analytics-intro',
                        type: 'text',
                        typography: 'body',
                        color: '#dbeafe',
                        value: 'A snapshot of learning progress, time and lesson difficulty.'
                    }
                ]
            },
            {
                id: 'analytics-summary-heading',
                type: 'text',
                typography: 'heading',
                color: 'heading',
                value: 'At a glance'
            },
            {
                id: 'analytics-summary-grid',
                type: 'card',
                padding: 0,
                layout: { type: 'grid', columns: 2, gap: 10, rowGap: 10 },
                children: [
                    metricCard('analytics-completion', 'Completion rate', `${Math.round(completionRate)}%`, 'Lessons completed'),
                    metricCard('analytics-completed', 'Completed lessons', completedLessons, 'Your finished lessons'),
                    metricCard('analytics-active-time', 'Average active time', formatDuration(averageActiveTime), 'Per learning session'),
                    metricCard('analytics-estimated-time', 'Estimated lesson length', `${averageEstimatedDuration.toFixed(1)} min`, 'Average lesson duration')
                ]
            },
            {
                id: 'analytics-difficulty-card',
                type: 'card',
                padding: 16,
                style: {
                    card: {
                        radius: 16,
                        surface: '#ffffff',
                        borderColor: '#e5e7eb',
                        borderWidth: 1
                    }
                },
                children: [
                    {
                        id: 'analytics-difficulty-title',
                        type: 'text',
                        typography: 'heading',
                        color: 'heading',
                        value: 'Lesson difficulty'
                    },
                    {
                        id: 'analytics-difficulty-subtitle',
                        type: 'text',
                        typography: 'caption',
                        color: 'muted',
                        value: 'Distribution across easy, medium and hard lessons'
                    },
                    {
                        id: 'analytics-difficulty-grid',
                        type: 'card',
                        padding: 0,
                        layout: { type: 'grid', columns: 3, gap: 8 },
                        children: difficultyItems.map(item => ({
                            id: `analytics-difficulty-${item.key}`,
                            type: 'card',
                            padding: 10,
                            style: {
                                card: {
                                    radius: 12,
                                    surface: '#f8fafc',
                                    borderColor: '#e2e8f0'
                                }
                            },
                            children: [
                                {
                                    id: `analytics-difficulty-${item.key}-label`,
                                    type: 'text',
                                    typography: 'caption',
                                    color: item.color,
                                    value: item.label
                                },
                                {
                                    id: `analytics-difficulty-${item.key}-count`,
                                    type: 'text',
                                    typography: 'heading',
                                    color: 'heading',
                                    value: String(Number(difficulty[item.key]) || 0)
                                }
                            ]
                        }))
                    }
                ]
            },
            {
                id: 'analytics-leaderboard-card',
                type: 'card',
                padding: 16,
                style: {
                    card: {
                        radius: 16,
                        surface: '#ffffff',
                        borderColor: '#e5e7eb',
                        borderWidth: 1
                    }
                },
                children: [
                    {
                        id: 'leaderboard-title',
                        type: 'text',
                        typography: 'heading',
                        color: 'heading',
                        value: 'Global leaderboard'
                    },
                    {
                        id: 'leaderboard-subtitle',
                        type: 'text',
                        typography: 'caption',
                        color: 'muted',
                        value: 'Learners ranked by their overall score'
                    },
                    ...(players.length
                        ? players.slice(0, 8).map((player, index) => ({
                            id: `leaderboard-row-${player.userId ?? index}`,
                            type: 'card',
                            padding: 10,
                            layout: {
                                type: 'horizontal',
                                gap: 10,
                                defaultChildWidth: 72
                            },
                            style: {
                                card: {
                                    radius: 10,
                                    surface: index === 0 ? '#eff6ff' : '#f8fafc',
                                    borderColor: '#e2e8f0'
                                }
                            },
                            children: [
                                {
                                    id: `leaderboard-rank-${index}`,
                                    type: 'text',
                                    typography: 'heading',
                                    color: 'primary',
                                    width: 42,
                                    value: `#${player.rank ?? index + 1}`
                                },
                                {
                                    id: `leaderboard-name-${index}`,
                                    type: 'text',
                                    typography: 'body',
                                    color: 'heading',
                                    value: player.displayName || 'Learner'
                                },
                                {
                                    id: `leaderboard-score-${index}`,
                                    type: 'text',
                                    typography: 'caption',
                                    color: 'muted',
                                    value: `${Number(player.totalScore) || 0} pts`
                                }
                            ]
                        }))
                        : [{
                            id: 'leaderboard-empty',
                            type: 'text',
                            typography: 'body',
                            color: 'muted',
                            value: 'No leaderboard results are available yet. Complete lessons to appear here.'
                        }])
                ]
            },
            {
                id: 'analytics-back-button',
                type: 'button',
                text: 'Back to category',
                action: 'returnToCategory',
                kind: 'lessonButton',
                height: 48
            }
        ];
    }
};

export function playerStatsCardLayout(context) {
    const stats = context.playerStats ?? {};

    const completed = stats.completedLessons ?? 0;
    const inProgress = stats.inProgressLessons ?? 0;
    const notStarted = stats.lessonsNotStarted ?? 0;
    const total = stats.totalAvailableLessons ?? 0;
    const xp = stats.totalXP ?? 0;
    const activeMinutes = Math.floor((stats.totalActiveTime ?? 0) / 60);
    const completion = total > 0
        ? Math.round((completed / total) * 100)
        : 0;

    const metricCard = (id, label, value, accent, surface) => ({
        id: `stats-metric-${id}`,
        type: 'card',
        padding: 10,
        style: {
            card: {
                radius: 11,
                surface,
                borderColor: '#e2e8f0',
                borderWidth: 1,
                shadowBlur: 0,
                shadowOffsetY: 0
            }
        },
        layout: { type: 'vertical', gap: 3 },
        children: [
            {
                id: `stats-metric-${id}-value`,
                type: 'text',
                typography: 'categoryTitle',
                color: accent,
                value
            },
            {
                id: `stats-metric-${id}-label`,
                type: 'text',
                typography: 'categoryMeta',
                color: 'muted',
                value: label
            }
        ]
    });

    return {
        id: 'player-stats-card',
        type: 'card',
        kind: 'playerStatsCard',
        color: '#ffffff',
        padding: 14,
        style: {
            card: {
                radius: 16,
                surface: '#ffffff',
                borderColor: '#e2e8f0',
                borderWidth: 1,
                shadowBlur: 2,
                shadowOffsetY: 1
            }
        },
        layout: { type: 'vertical', gap: 9 },
        children: [
            {
                id: 'stats-heading',
                type: 'text',
                typography: 'heading',
                color: 'heading',
                value: 'Your learning at a glance'
            },
            {
                id: 'stats-progress-card',
                type: 'card',
                padding: 10,
                style: {
                    card: {
                        radius: 11,
                        surface: '#eff6ff',
                        borderWidth: 0,
                        shadowBlur: 0,
                        shadowOffsetY: 0
                    }
                },
                layout: { type: 'vertical', gap: 4 },
                children: [
                    {
                        id: 'stats-completed',
                        type: 'text',
                        typography: 'categoryTitle',
                        color: '#1d4ed8',
                        value: `${completed} of ${total} lessons completed`
                    },
                    {
                        id: 'stats-completion-caption',
                        type: 'text',
                        typography: 'categoryMeta',
                        color: 'muted',
                        value: `${completion}% complete  ·  ${notStarted} not started`
                    }
                ]
            },
            {
                id: 'stats-metrics-grid',
                type: 'card',
                padding: 0,
                style: {
                    card: {
                        surface: '#ffffff',
                        borderWidth: 0,
                        radius: 0,
                        shadowBlur: 0,
                        shadowOffsetY: 0
                    }
                },
                layout: {
                    type: 'grid',
                    columns: 2,
                    gap: 8,
                    rowGap: 8,
                    columnGap: 8
                },
                children: [
                    metricCard('in-progress', 'In progress', inProgress, '#2563eb', '#f8fafc'),
                    metricCard('experience', 'XP earned', xp.toLocaleString(), '#a16207', '#fffbeb'),
                    metricCard('time', 'Learning time', `${activeMinutes} min`, '#0f766e', '#f0fdfa'),
                    metricCard('completed', 'Lessons completed', completed, '#15803d', '#f0fdf4')
                ]
            }
        ]
    };
}
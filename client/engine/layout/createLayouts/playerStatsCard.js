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

    const stat = (id, value, label, color) => ({
        id: `stats-${id}`,
        type: 'card',
        padding: 5,
        style: {
            card: {
                radius: 7,
                surface: '#f8fafc',
                borderWidth: 0,
                shadowBlur: 0,
                shadowOffsetY: 0
            }
        },
        layout: { type: 'vertical', gap: 1 },
        children: [
            {
                id: `stats-${id}-value`,
                type: 'text',
                typography: 'categoryMeta',
                color,
                value: String(value)
            },
            {
                id: `stats-${id}-label`,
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
        padding: 8,
        style: {
            card: {
                radius: 12,
                surface: '#ffffff',
                borderColor: '#e2e8f0',
                borderWidth: 1,
                shadowBlur: 0,
                shadowOffsetY: 0
            }
        },
        layout: { type: 'vertical', gap: 5 },
        children: [
            {
                id: 'stats-heading',
                type: 'text',
                typography: 'categoryMeta',
                color: 'heading',
                value: 'YOUR LEARNING'
            },
            {
                id: 'stats-progress-summary',
                type: 'text',
                typography: 'categoryMeta',
                color: '#1d4ed8',
                value: `${completed}/${total} lessons complete  ·  ${completion}%`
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
                    gap: 4,
                    rowGap: 4,
                    columnGap: 4
                },
                children: [
                    stat('in-progress', inProgress, 'In progress', '#2563eb'),
                    stat('experience', xp.toLocaleString(), 'XP earned', '#a16207'),
                    stat('time', `${activeMinutes}m`, 'Learning time', '#0f766e'),
                    stat('not-started', notStarted, 'Not started', '#64748b')
                ]
            }
        ]
    };
}
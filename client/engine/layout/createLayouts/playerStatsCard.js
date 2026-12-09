export function playerStatsCardLayout(context) {
const stats = context.playerStats ?? {};

        const completed = stats.completedLessons ?? 0;
        const inProgress = stats.inProgressLessons ?? 0;
        const notStarted = stats.lessonsNotStarted ?? 0;
        const total = stats.totalAvailableLessons ?? 0;
        const xp = stats.totalXP ?? 0;
        const activeMinutes = Math.floor(
            (stats.totalActiveTime ?? 0) / 60
        );

    // Player statistics summary
        const statsCard = {
            id: 'player-stats-card',
            type: 'card',
            kind: 'playerStatsCard',
            color: '#f1f5f9',
            padding: 16,
            layout: { gap: 8 },
            children: [
                {
                    id: 'stats-heading',
                    type: 'text',
                    typography: 'heading',
                    color: 'heading',
                    value: 'Your learning at a glance'
                },
                {
                    id: 'stats-completed',
                    type: 'text',
                    typography: 'categoryTitle',
                    color: '#15803d',
                    value: `${completed} / ${total} lessons completed`
                },
                {
                    id: 'stats-remaining',
                    type: 'text',
                    typography: 'body',
                    color: 'muted',
                    value: `${inProgress} in progress  ·  ${notStarted} not started`
                },
                {
                    id: 'stats-xp',
                    type: 'text',
                    typography: 'body',
                    color: 'heading',
                    value: `⭐ ${xp.toLocaleString()} XP earned`
                },
                {
                    id: 'stats-time',
                    type: 'text',
                    typography: 'categoryMeta',
                    color: 'muted',
                    value: `⏱ ${activeMinutes} minutes of learning`
                }
            ]
        };
        return statsCard;
    }
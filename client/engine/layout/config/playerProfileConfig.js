
const XP_PER_LEVEL = 500;

function getPlayerInitials(user) {
   
    const name =
        user?.displayName ||
        user?.name ||
        user?.username ||
        user?.email ||
        "Learner";

    const parts = String(name)
        .trim()
        .split(/[\s@._-]+/)
        .filter(Boolean);

    if (parts.length > 1) {
        return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }

    return (parts[0] || "L").slice(0, 2).toUpperCase();
}

function formatLearningTime(seconds = 0) {
    const totalMinutes = Math.floor(Number(seconds || 0) / 60);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if (hours === 0) return `${minutes} min`;
    return `${hours} hr ${minutes} min`;
}

export const Player_Profile_LAYOUT = {
    screen: 'playerProfile',

    nodes: ({
        appState = {},
        playerStats = {},
        weeklyLeaderboard = { players: [] },
        playerProgress = []
    } = {}) => {

        const user = appState.user || {};
 
        const totalXP = Number(playerStats.totalXP || 0);
        const level = Math.floor(totalXP / XP_PER_LEVEL) + 1;
        const currentLevelXP = totalXP % XP_PER_LEVEL;
        const xpRemaining = XP_PER_LEVEL - currentLevelXP;
        const levelProgress = (currentLevelXP / XP_PER_LEVEL) * 100;

        const completedLessons =
            Number(playerStats.completedLessons || 0);

        const inProgressLessons =
            Number(playerStats.inProgressLessons || 0);

        const learningTime =
            formatLearningTime(playerStats.totalActiveTime || 0);

        const achievements = playerStats.achievements || [];

        const players = weeklyLeaderboard?.players || [];

        const userRank = players.find(
            player => player.userId === user.id
        )?.rank;

        return [

            // PROFILE HEADER
            {
                id: 'profile-header',
                type: 'card',
                padding: 10,
                owner: 'playerProfile',
              layout: {
    type: "horizontal",
    wrap: true,
    gap: 12,
    rowGap: 8,
    defaultChildWidth: 100
},
                children: [
                    {
                        id: 'profile-avatar',
                        type: 'text',
                        typography: 'title',
                        color: 'primary',
                         width: 48,
                        value: getPlayerInitials(user)
                    },
                    {
                        id: 'profile-name',
                        type: 'text',
                        typography: 'title',
                        color: 'heading',
                         width: 160,
                        value: user.displayName ||
                            user.name ||
                            user.email ||
                            'Learner'
                    },
                    {
                        id: 'profile-level',
                        type: 'text',
                        typography: 'body',
                        color: 'text',
                        value: `⭐ Level ${level}`
                    },
                    {
                        id: 'profile-xp',
                        type: 'text',
                        typography: 'body',
                        color: 'text',
                        value: `${totalXP} Total XP`
                    },
                    {
                        id: 'profile-level-progress',
                        type: 'progress',
                        value: levelProgress
                    },
                    {
                        id: 'profile-xp-remaining',
                        type: 'text',
                        typography: 'body',
                        color: 'muted',
                        value: `${xpRemaining} XP to reach Level ${level + 1}`
                    }
                ]
            },

            // LEARNING STATISTICS
            {
                id: 'profile-statistics',
                type: 'card',
                padding: 10,
                owner: 'playerProfile',
                layout: {
        type: 'grid',
        columns: 2,
        gap: 12,
        rowGap: 10
    },
                children: [
                    {
                        id: 'statistics-title',
                        type: 'text',
                        typography: 'title',
                        color: 'heading',
                        value: '📊 Learning Statistics',
                        columnSpan: 2
                    },
                    {
                        id: 'statistics-completed',
                        type: 'text',
                        typography: 'body',
                        color: 'text',
                        value: `✅ Completed Lessons: ${completedLessons}`
                    },
                    {
                        id: 'statistics-progress',
                        type: 'text',
                        typography: 'body',
                        color: 'text',
                        value: `📚 In Progress: ${inProgressLessons}`
                    },
                    {
                        id: 'statistics-time',
                        type: 'text',
                        typography: 'body',
                        color: 'text',
                        value: `⏱ Learning Time: ${learningTime}`,
                        columnSpan: 2
                    }
                ]
            },
{
    id: 'profile-achievements',
    type: 'card',
    padding: 10,
    owner: 'playerProfile',
    layout: {
        type: 'grid',
        columns: 2,
        gap: 6,
        rowGap: 6
    },
    children: [
        {
            id: 'achievements-title',
            type: 'text',
            typography: 'title',
            color: 'heading',
            value: '🏆 Achievements',
            columnSpan: 2
        },

        ...(achievements.length
            ? achievements.map(achievement => ({
                id: `achievement-${achievement.id}`,
                type: 'card',
                padding: 7,
                style: { card: { radius: 9, surface: achievement.unlocked ? '#F4F8FF' : '#F7F7F8', borderColor: '#E5E7EB', borderWidth: 1, shadowBlur: 0 } },
                layout: { type: 'vertical', gap: 3 },
                children: [
                    {
                        type: 'text',
                        typography: 'small',
                        color: achievement.unlocked ? 'text' : 'muted',
                        value: `${achievement.unlocked ? '🏅' : '🔒'} ${achievement.title}`
                    },
                    {
                        type: 'text',
                        typography: 'small',
                        color: 'muted',
                        value: achievement.description
                    }
                ]
            }))
            : [{
                id: 'achievements-empty',
                type: 'text',
                typography: 'body',
                color: 'muted',
                value: 'Complete lessons to unlock achievements!',
                columnSpan: 2
            }]
        )
    ]
},
// WEEKLY LEADERBOARD
{
    id: 'profile-weekly-leaderboard',
    type: 'card',
    padding: 10,
    owner: 'playerProfile',
    layout: {
        type: 'grid',
        columns: 2,
        gap: 12,
        rowGap: 8
    },
    children: [
        {
            id: 'profile-weekly-title',
            type: 'text',
            typography: 'title',
            color: 'heading',
            value: '🏅 Weekly Leaderboard',
            columnSpan: 2
        },
        {
            id: 'profile-weekly-rank',
            type: 'text',
            typography: 'body',
            color: 'text',
            value: userRank
                ? `Your weekly position: #${userRank}`
                : 'You have not been ranked this week yet.',
            columnSpan: 2
        },
        {
            id: 'profile-weekly-week',
            type: 'text',
            typography: 'body',
            color: 'muted',
            value: `Week ${weeklyLeaderboard?.weekKey || ''}`,
            columnSpan: 2
        }
    ]
},
      // NAVIGATION
{
    id: 'profile-navigation',
    type: 'card',
    padding: 8,
    owner: 'playerProfile',
    layout: {
        type: 'horizontal',
        wrap: true,
        gap: 12,
        rowGap: 12
    },
    children: [
        {
            id: 'profile-continue',
            type: 'button',
            action: 'browseLessons',
            text: 'Continue Learning',
            width: 200
        },
        {
            id: 'profile-analytics',
            type: 'button',
            action: 'openAnalytics',
            text: 'View Analytics',
            width: 200
        },
        {
            id: 'profile-home',
            type: 'button',
            action: 'goHome',
            text: 'Back to Home',
            width: 200
        }
    ]
}
        ];
    }
};

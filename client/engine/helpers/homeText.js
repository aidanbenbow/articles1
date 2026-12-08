
export function getWelcomeTitle({ appState }) {
    const user = appState.user;

    const displayName =
        user?.displayName ||
        user?.name ||
        user?.givenName ||
        'Guest';

    return `Welcome, ${displayName}`;
}

export function getProgressText({
    playerStats,
}) {
    
    const score = playerStats?.totalXP || 0
    const completed =playerStats?.completedLessons || 0
    const inProgress = playerStats?.inProgressLessons || 0
const total = playerStats?.totalLessons || 0
    const notStarted = playerStats?.lessonsNotStarted || 0

    return [
        'Your learning progress:',
        '',
        `Lessons completed: ${completed}`,
        `Lessons in progress: ${inProgress}`,
        `Lessons not started: ${notStarted}`,
        `Points earned: ${score}`
    ].join('\n')
}

export function getPromptText() {
    return 'A series of educational lessons to help you learn and grow. Start your learning journey today!'
}

export function getInstructions() {
    return [
        'How it works:',
        '1. Read the lesson',
        '2. Think about what you learned',
        '3. Answer the questions',
        '4. Complete the lesson'
    ].join('\n')
}


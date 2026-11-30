const DIFFICULTY_ORDER = {
    easy: 1,
    beginner: 1,
    medium: 2,
    intermediate: 2,
    hard: 3,
    advanced: 3
};

function getLessonDifficulty(article) {
    const empirical = article.analytics?.available
        ? article.analytics.empiricalDifficulty?.label
        : null;

    const label = empirical ?? article.difficulty;

    return DIFFICULTY_ORDER[String(label ?? '').toLowerCase()] ?? 99;
}

export function sortLessonsByPathway(lessons = []) {
    return [...lessons].sort((a, b) => {
        // Incomplete lessons first
        if (a.completed !== b.completed) {
            return a.completed ? 1 : -1;
        }

        // Easy to hard
        const difficultyDifference =
            getLessonDifficulty(a) - getLessonDifficulty(b);

        if (difficultyDifference !== 0) {
            return difficultyDifference;
        }

        // More participants first, when analytics are available
        const popularityA = a.analytics?.available
            ? a.analytics.participantCount ?? -1
            : -1;

        const popularityB = b.analytics?.available
            ? b.analytics.participantCount ?? -1
            : -1;

        return popularityB - popularityA;
    });
}
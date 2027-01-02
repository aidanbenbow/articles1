
import {
    CATEGORY_METADATA,
    DEFAULT_CATEGORY_METADATA
} from "../config/categoryMetadata.js";

export function prepareCategories(
    groupedLessons,
    categoryStats
) {
    return Object.entries(groupedLessons)
        .filter(([, lessons]) => lessons.length > 0)
        .map(([category, lessons]) => {
            const metadata = {
                ...DEFAULT_CATEGORY_METADATA,
                ...(CATEGORY_METADATA[category] ?? {})
            };

            const stats = categoryStats[category] ?? {
                totalLessons: lessons.length,
                completedLessons: 0,
                completed: false
            };

            return {
                category,
                lessons,
                metadata,
                ...stats,
                popularity: metadata.popularity ?? lessons.length
            };
        })
        .sort((a, b) => {
            if (a.completed !== b.completed) {
                return Number(a.completed) - Number(b.completed);
            }

            return b.popularity - a.popularity;
        });
}

export function getSuggestedCategories(categories, limit = 3) {
    const inProgress = categories.filter(
        category =>
            category.completedLessons > 0 &&
            !category.completed
    );

    const notStarted = categories.filter(
        category =>
            category.completedLessons === 0 &&
            !category.completed
    );

    return [
        ...inProgress,
        ...notStarted
    ].slice(0, limit);
}
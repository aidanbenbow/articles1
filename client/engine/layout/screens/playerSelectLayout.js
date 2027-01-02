

import { PLAYER_SELECT_LAYOUT } from "../config/playerSelect.js"
import { getSuggestedCategories, prepareCategories } from "../createLayouts/categoryHelpers.js"
import { BaseScreenLayout } from "./basicScreenLayout.js"

export class PlayerSelectLayout extends BaseScreenLayout {

    constructor(engine, layout) {
        super(engine, layout, 'playerSelect')
    }

    build(context) {
        const {appState, searchTerm='' } = context
      const lessonDataService =
            this.engine.context.getLessonDataService?.()

        const groupedLessons =
            lessonDataService?.getGroupedLessons() ?? {}

        
            const categoryStats =
        lessonDataService?.getCategoryStats() ?? {};
        const categories = prepareCategories(
    groupedLessons,
    categoryStats
  );
  const query = searchTerm.trim().toLowerCase();

const filteredCategories = query
    ? categories.filter(({ category }) =>
        category.toLowerCase().includes(query)
    )
    : categories;
    const suggestedCategories =
    getSuggestedCategories(categories);
        const userId = appState?.user?.id
        const playerStats = this.engine.context.getPlayerStats(userId) || {}
    const availableLessons =
    lessonDataService?.getLessons() ?? [];

const lessonsNotStarted = Math.max(
    0,
    availableLessons.length -
    playerStats.completedLessons -
    playerStats.inProgressLessons
);
const displayStats = {
    ...playerStats,
    totalAvailableLessons: availableLessons.length,
    lessonsNotStarted
};
        this.compile(PLAYER_SELECT_LAYOUT, {
            ...context,
            categories: filteredCategories,
            suggestedCategories,
            playerStats: displayStats,
            appState
        })
    }
}
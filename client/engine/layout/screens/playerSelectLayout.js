
import { CATEGORY_METADATA, DEFAULT_CATEGORY_METADATA } from "../config/categoryMetadata.js"
import { PLAYER_SELECT_LAYOUT } from "../config/playerSelect.js"
import { BaseScreenLayout } from "./basicScreenLayout.js"

export class PlayerSelectLayout extends BaseScreenLayout {

    constructor(engine, layout) {
        super(engine, layout, 'playerSelect')
    }

    build(context) {
        const {appState } = context
      const lessonDataService =
            this.engine.context.getLessonDataService?.()

        const groupedArticles =
            lessonDataService?.getGroupedLessons() ?? {}

        const availableLessons =
            lessonDataService?.getLessons() ?? []
        const userId = appState?.user?.id
        const playerStats = this.engine.context.getPlayerStats(userId) || {}
    
        this.compile(PLAYER_SELECT_LAYOUT, {
            ...context,
            availableLessons,
            groupedArticles,
          categoryMetadata:  CATEGORY_METADATA,
            defaultCategoryMetadata: DEFAULT_CATEGORY_METADATA,
            appState,
            playerStats
        })
    }
}
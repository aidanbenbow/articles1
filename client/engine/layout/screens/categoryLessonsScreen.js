import { enrichLessonsWithAnalytics } from "../../helpers/enrichLessonsWithAnalytics.js"
import { CATEGORY_LESSONS_LAYOUT } from "../config/categoryLessonsConfig.js"
import { BaseScreenLayout } from "./basicScreenLayout.js"


export class CategoryLessonsLayout extends BaseScreenLayout {

    constructor(engine, layout) {
        super(engine, layout, 'category')
    }

    build(context) {
        const { articleNodes, appState } = context

        const selectedCategory = appState.selectedCategory

        const lessonDataService = this.engine.context.getLessonDataService?.()

        const availableLessons = lessonDataService?.getLessonsByCategory(selectedCategory) ?? []
     

        this.compile(CATEGORY_LESSONS_LAYOUT, {
            ...context,
            selectedCategory,
            availableLessons,
            appState
        })
    
    }
}
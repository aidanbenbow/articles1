
export class LessonDataService {
    constructor(engine, progressStore, analyticsService) {
        this.engine = engine
        this.progressStore = progressStore
        this.analyticsService = analyticsService
    }

    getUserId() {
        return this.engine.context.app
            ?.getState()?.user?.userId
    }

    getArticles() {
        const articles = this.engine.context.getArticles?.() ?? []
        
        return articles
    }

    getCompletedLessonIds() {
        const userId = this.getUserId()

        if (!userId) return new Set()

        return new Set(
            this.progressStore
                .getAllForUser(userId)
                .filter(record => record.completed)
                .map(record => record.lessonId)
        )
    }

    getLessons() {
    const articles = this.getArticles()
    const completedIds = this.getCompletedLessonIds()


    const result = articles.map(article => ({
        ...article,
        completed: completedIds.has(article.articleId),
        analytics:
            this.analyticsService?.getCachedAnalytics(
                article.articleId
            ) ?? { available: false }
    }))

    return result
}

getLessonsByCategory(category) {
    const lessons = this.getLessons()

    return lessons.filter(
        article => article.category === category
    )
}

    getGroupedLessons() {
        return this.getLessons().reduce((groups, article) => {
            const category = article.category || 'Uncategorized'

            if (!groups[category]) {
                groups[category] = []
            }

            groups[category].push(article)

            return groups
        }, {})
    }

    getLessonById(articleId) {
        return this.getLessons().find(
            article => article.articleId === articleId
        ) ?? null
    }

getCategoryStats() {
    const groupedLessons = this.getGroupedLessons();

    return Object.entries(groupedLessons).reduce(
        (stats, [category, lessons]) => {
            const completedLessons = lessons.filter(
                lesson => lesson.completed
            ).length;

            const totalLessons = lessons.length;

            stats[category] = {
                totalLessons,
                completedLessons,
                inProgressLessons: lessons.filter(
                    lesson => !lesson.completed
                ).length,
                completed:
                    totalLessons > 0 &&
                    completedLessons === totalLessons
            };

            return stats;
        },
        {}
    );
}

}

export const categoryCardsLayout = (context) => {
    const categories = context.categories ?? [];

    return categories.map((categoryData) => {
        const {
            category,
            metadata,
            completed,
            completedLessons,
            totalLessons
        } = categoryData;

        return {
            id: `category-card-${category}`,
            type: 'card',
            kind: 'categoryCard',
            color: completed
                ? metadata.completedColor ?? '#e8f5e9'
                : metadata.color,
            children: [
                {
                    id: `category-icon-${category}`,
                    type: 'text',
                    typography: 'categoryTitle',
                    color: 'heading',
                    value: metadata.icon
                },
                {
                    id: `category-title-${category}`,
                    type: 'text',
                    typography: 'categoryTitle',
                    paragraphGap: 2,
                    color: 'heading',
                    value: category
                },
                {
                    id: `category-description-${category}`,
                    type: 'text',
                    typography: 'categoryDescription',
                    paragraphGap: 2,
                    color: 'text',
                    value: metadata.description
                },
                {
                    id: `category-count-${category}`,
                    type: 'text',
                    typography: 'categoryMeta',
                    paragraphGap: 2,
                    color: 'muted',
                    value: `${totalLessons} lessons available`
                },
                {
                    id: `category-progress-${category}`,
                    type: 'text',
                    typography: 'categoryMeta',
                    paragraphGap: 2,
                    color: 'muted',
                    value: `${completedLessons}/${totalLessons} lessons completed`
                },
                {
                    id: `category-button-${category}`,
                    type: 'button',
                    kind: 'lessonOption',
                    action: 'openCategory',
                    category,
                    text: completed
                        ? 'Review category'
                        : 'Explore category'
                }
            ]
        };
    });
};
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

        const surface = completed ? '#f0fdf4' : '#ffffff';
        const borderColor = completed ? '#bbf7d0' : '#e5e7eb';

        return {
            id: `category-card-${category}`,
            type: 'card',
            kind: 'categoryCard',
            padding: 12,
            style: {
                card: {
                    radius: 14,
                    surface,
                    borderColor,
                    borderWidth: 1,
                    shadowBlur: 0,
                    shadowOffsetY: 0
                }
            },
            layout: {
                type: 'vertical',
                gap: 5
            },
            children: [
                {
                    id: `category-heading-row-${category}`,
                    type: 'card',
                    padding: 0,
                    style: {
                        card: {
                            surface,
                            borderWidth: 0,
                            radius: 0
                        }
                    },
                    layout: {
                        type: 'horizontal',
                        gap: 8
                    },
                    children: [
                        {
                            id: `category-icon-${category}`,
                            type: 'text',
                            width: 30,
                            typography: 'categoryTitle',
                            color: 'heading',
                            value: metadata.icon
                        },
                        {
                            id: `category-title-${category}`,
                            type: 'text',
                            typography: 'categoryTitle',
                            color: 'heading',
                            value: category
                        }
                    ]
                },
                ...(metadata.description ? [{
                    id: `category-description-${category}`,
                    type: 'text',
                    typography: 'categoryDescription',
                    paragraphGap: 1,
                    color: 'text',
                    value: metadata.description
                }] : []),
                {
                    id: `category-footer-${category}`,
                    type: 'card',
                    padding: 0,
                    style: {
                        card: {
                            surface,
                            borderWidth: 0,
                            radius: 0
                        }
                    },
                    layout: {
                        type: 'horizontal',
                        gap: 8,
                        wrap: true
                    },
                    children: [
                        {
                            id: `category-progress-${category}`,
                            type: 'text',
                            typography: 'categoryMeta',
                            color: 'muted',
                            value: `${completedLessons}/${totalLessons} completed`
                        },
                        {
                            id: `category-button-${category}`,
                            type: 'button',
                            kind: 'lessonOption',
                            action: 'openCategory',
                            category,
                            width: 150,
                            height: 36,
                            text: completed
                                ? 'Review →'
                                : 'Explore →'
                        }
                    ]
                }
            ]
        };
    });
};

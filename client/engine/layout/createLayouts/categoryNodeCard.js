export const categoryCardsLayout = (context) => {
    const categories = context.categories ?? [];
const idPrefix = context.idPrefix ?? "category";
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
            id: `${idPrefix}-card-${category}`,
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
                    id: `${idPrefix}-heading-row-${category}`,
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
                            id: `${idPrefix}-icon-${category}`,
                            type: 'text',
                            width: 30,
                            typography: 'categoryTitle',
                            color: 'heading',
                            value: metadata.icon
                        },
                        {
                            id: `${idPrefix}-title-${category}`,
                            type: 'text',
                            typography: 'categoryTitle',
                            color: 'heading',
                            value: category
                        }
                    ]
                },
                ...(metadata.description ? [{
                    id: `${idPrefix}-description-${category}`,
                    type: 'text',
                    typography: 'categoryDescription',
                    paragraphGap: 1,
                    color: 'text',
                    value: metadata.description
                }] : []),
                {
                    id: `${idPrefix}-footer-${category}`,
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
                            id: `${idPrefix}-progress-${category}`,
                            type: 'text',
                            typography: 'categoryMeta',
                            color: 'muted',
                            value: `${completedLessons}/${totalLessons} completed`
                        },
                        {
                            id: `${idPrefix}-button-${category}`,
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

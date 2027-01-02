
import { UI } from "../../UI/UI.js";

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

        const surface = completed ? "#f0fdf4" : "#ffffff";
        const borderColor = completed ? "#bbf7d0" : "#e5e7eb";

        return UI.card({
            id: `${idPrefix}-card-${category}`,
            kind: "categoryCard",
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
            children: [
                UI.row({
                    id: `${idPrefix}-heading-row-${category}`,
                    gap: 8,
                    children: [
                        UI.text({
                            id: `${idPrefix}-icon-${category}`,
                            width: 30,
                            typography: "categoryTitle",
                            color: "heading",
                            value: metadata.icon
                        }),
                        UI.text({
                            id: `${idPrefix}-title-${category}`,
                            typography: "categoryTitle",
                            color: "heading",
                            value: category
                        })
                    ]
                }),

                ...(metadata.description ? [
                    UI.text({
                        id: `${idPrefix}-description-${category}`,
                        typography: "categoryDescription",
                        paragraphGap: 1,
                        color: "text",
                        value: metadata.description
                    })
                ] : []),

                UI.row({
                    id: `${idPrefix}-footer-${category}`,
                    gap: 8,
                    wrap: true,
                    children: [
                        UI.text({
                            id: `${idPrefix}-progress-${category}`,
                            typography: "categoryMeta",
                            color: "muted",
                            value: `${completedLessons}/${totalLessons} completed`
                        }),
                        UI.button({
                            id: `${idPrefix}-button-${category}`,
                            kind: "lessonOption",
                            action: "openCategory",
                            category,
                            width: 150,
                            height: 36,
                            text: completed ? "Review →" : "Explore →"
                        })
                    ]
                })
            ]
        });
    });
};

import {
    getProgressText,
    getWelcomeTitle
} from "../../helpers/homeText.js";

export const PLAYER_SELECT_LAYOUT = {
    screen: 'playerSelect',

    nodes: (context) => {
const categories = context.categories ?? [];
        const playerStats = context.playerStats ?? {};
const categoryNodes = categories.map((categoryData) => {
            const {
                category,
                lessons,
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
                                typography: "categoryTitle",
    paragraphGap: 2,
                            color: 'heading',
                            value: category
                        },
                        {
                            id: `category-description-${category}`,
                            type: 'text',
                           typography: "categoryDescription",
    paragraphGap: 2,
                            color: 'text',
                            value: metadata.description
                        },
                        {
                            id: `category-count-${category}`,
                            type: 'text',
                            typography: "categoryMeta",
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

        return [
            {
                id: 'title',
                type: 'text',
                typography: 'title',
                color: 'heading',
                value: getWelcomeTitle
            },
            {
                id: 'progress',
                type: 'text',
                typography: 'body',
                color: 'text',
                value: getProgressText
            },
            
           {
                id: 'category-heading',
                type: 'text',
                typography: 'heading',
                color: 'heading',
                value: 'Explore your topics'
            },
            {
                id: 'category-description',
                type: 'text',
                typography: 'body',
                color: 'muted',
                value: 'Choose a topic and continue your learning journey.'
            },
            ...categoryNodes,
            {
                id: 'analytics-button',
                type: 'button',
                kind: 'lessonOption',
                action: 'openAnalytics',
                text: '📊 View Learning Analytics'
            }
        ];
    }
};
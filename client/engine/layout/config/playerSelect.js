import {
   
    getWelcomeTitle
} from "../../helpers/homeText.js";
import { UI } from "../../UI/UI.js";
import { categoryCardsLayout } from "../createLayouts/categoryNodeCard.js";
import { playerStatsCardLayout } from "../createLayouts/playerStatsCard.js";

export const PLAYER_SELECT_LAYOUT = {
    screen: 'playerSelect',

    nodes: (context) => {
        const stats = playerStatsCardLayout(context);
        const categories = categoryCardsLayout(context)
        const suggestedCards = categoryCardsLayout({
    categories: context.suggestedCategories ?? [],
    idPrefix: "suggested"
});
        return [
            {
                id: 'title',
                type: 'text',
                typography: 'title',
                color: 'heading',
                value: getWelcomeTitle
            },
    UI.input({
    id: "category-search",
    stateKey: "searchTerm",
    placeholder: "Search topics...",
    keyboardMode: "custom",
    inputType: "text"
}),
            stats,
            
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
            {
            id: 'category-scroll',
            type: 'horizontalScroll',
            height: 220,
            gap: 12,
            children: categories.map(category => ({
                ...category,
                width: 260
            }))
        },
            {
                id: 'analytics-button',
                type: 'button',
                kind: 'lessonOption',
                action: 'openAnalytics',
                text: '📊 View Learning Analytics'
            },
    
{
    id: "app-keyboard",
    type: "keyboard",
    height: 190
},
        ];
    }
};
import {
   
    getWelcomeTitle
} from "../../helpers/homeText.js";
import { categoryCardsLayout } from "../createLayouts/categoryNodeCard.js";
import { playerStatsCardLayout } from "../createLayouts/playerStatsCard.js";

export const PLAYER_SELECT_LAYOUT = {
    screen: 'playerSelect',

    nodes: (context) => {
        const stats = playerStatsCardLayout(context);
        const categories = categoryCardsLayout(context)
        return [
            {
                id: 'title',
                type: 'text',
                typography: 'title',
                color: 'heading',
                value: getWelcomeTitle
            },
                    {
    id: "keyboard-test-input",
    type: "input",
    stateKey: "searchTerm",
    placeholder: "Test the custom keyboard...",
    keyboardMode: "custom",
    inputType: "text"
},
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
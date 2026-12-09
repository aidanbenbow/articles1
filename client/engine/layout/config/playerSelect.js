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
            ...categories,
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
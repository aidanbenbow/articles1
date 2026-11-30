import { getLessonStats } from "../../helpers/lessonStats.js";

export const LESSON_INTRO_LAYOUT = {
    
        
            id: 'intro',
            type: 'card',
            kind: 'lessonIntro',
            padding: ({ metrics }) =>
        metrics.lessonIntro.padding,

    style: {
        card: {
            radius: 16,
            borderWidth: 1,
            borderColor: "#e5e7eb",
            surface: "#ffffff",
            shadowBlur: 12,
            shadowOffsetY: 3
        }
    },
 layout: {
        gap: ({ metrics }) => metrics.lessonIntro.gap,
        
    },

            children: [
                {
                    id: 'title',
                    type: 'text',
                    kind: 'lessonTitle',
                    typography: 'title',
                    color: 'heading',
                    value: ({ lesson }) => lesson.title
                },

                {
                    id: 'description',
                    type: 'text',
                    kind: 'lessonDescription',
                    typography: 'body',
                    color: 'text',
                    value: ({ lesson }) => lesson.description,
                    visible: ({ lesson }) => Boolean(lesson.description)
                },

                {
                    id: 'stats',
                    type: 'text',
                    kind: 'lessonStats',
                    typography: 'eyebrow',
                    color: 'muted',
                    value: getLessonStats
                },

                {
                    id: 'start-button',
                    type: 'button',
                    kind: 'lessonStartButton',
                    typography: 'button',
                    text: 'Start Lesson',
                    action: 'startLessonPhase'
                }
            ]
        
    
}
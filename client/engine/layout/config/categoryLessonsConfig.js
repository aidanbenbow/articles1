import { sortLessonsByPathway } from "../../helpers/lessonOrder";
import { createLessonCardLayout } from "../createLayouts/createLessonCardLayout";

export const CATEGORY_LESSONS_LAYOUT = {
    screen: 'category',

    nodes: (context) => {
        const { selectedCategory, availableLessons = [] } = context;
        const lessons = sortLessonsByPathway(availableLessons);
        const completed = availableLessons.filter(article => article.completed).length;
        const total = availableLessons.length;
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
        const nextLesson = lessons.find(article => !article.completed);

        // Render each lesson exactly once. The next incomplete lesson is
        // highlighted in the main list rather than repeated in a separate section.
        const lessonNodes = lessons.map(article =>
            createLessonCardLayout(article, article.articleId === nextLesson?.articleId)
        );

        return [
            {
                id: 'category-header-card',
                type: 'card',
                padding: 20,
                style: {
                    card: {
                        radius: 18,
                        surface: '#172554',
                        borderColor: '#172554',
                        borderWidth: 1
                    }
                },
                children: [
                    {
                        id: 'category-eyebrow',
                        type: 'text',
                        typography: 'caption',
                        color: '#bfdbfe',
                        value: 'LEARNING PATHWAY'
                    },
                    {
                        id: 'category-title',
                        type: 'text',
                        typography: 'title',
                        color: '#ffffff',
                        value: selectedCategory || 'Your category'
                    },
                    {
                        id: 'category-intro',
                        type: 'text',
                        typography: 'body',
                        color: '#dbeafe',
                        value: 'Build your knowledge one lesson at a time.'
                    }
                ]
            },
            {
                id: 'category-progress-card',
                type: 'card',
                padding: 16,
                style: {
                    card: {
                        radius: 16,
                        surface: '#ffffff',
                        borderColor: '#e5e7eb',
                        borderWidth: 1
                    }
                },
                children: [
                    {
                        id: 'progress-heading',
                        type: 'text',
                        typography: 'heading',
                        color: 'heading',
                        value: 'Your progress'
                    },
                    {
                        id: 'progress-summary',
                        type: 'text',
                        typography: 'body',
                        color: 'text',
                        value: `${completed} of ${total} lessons completed · ${percentage}%`
                    },
                    {
                        id: 'category-progress',
                        type: 'progress',
                        value: percentage,
                        height: 12
                    },
                    {
                        id: 'progress-encouragement',
                        type: 'text',
                        typography: 'caption',
                        color: 'muted',
                        value: percentage === 100
                            ? 'Excellent work — you have completed this category.'
                            : percentage >= 50
                                ? 'You are making great progress. Keep it going!'
                                : 'Every lesson is a step forward. Start with the next lesson below.'
                    }
                ]
            },
            {
                id: 'lesson-list-heading',
                type: 'text',
                typography: 'heading',
                color: 'heading',
                value: total > 0 ? 'Your lessons' : 'No lessons available'
            },
            {
                id: 'lesson-list-description',
                type: 'text',
                typography: 'caption',
                color: 'muted',
                value: total > 0
                    ? 'Your recommended next lesson is highlighted. Unfinished lessons appear first, ordered by difficulty.'
                    : 'There are currently no lessons in this category.'
            },
            ...lessonNodes,
            ...(total > 0 && completed === total ? [
                {
                    id: 'category-complete-card',
                    type: 'card',
                    padding: 16,
                    style: {
                        card: {
                            radius: 14,
                            surface: '#ecfdf5',
                            borderColor: '#86efac',
                            borderWidth: 1
                        }
                    },
                    children: [
                        {
                            id: 'category-complete',
                            type: 'text',
                            typography: 'body',
                            color: '#166534',
                            value: '🎉 Congratulations! You have completed every lesson in this category.'
                        }
                    ]
                }
            ] : []),
            {
                id: 'back-to-categories',
                type: 'button',
                action: 'openLessonBrowser',
                text: 'Back to categories',
                height: 48
            }
        ];
    }
};

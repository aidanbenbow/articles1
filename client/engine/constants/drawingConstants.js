import { DESIGN_TOKENS } from "./designTokens.js";

// Legacy drawing constants now share the app-wide design system.
// Keep this shape in place for existing renderer imports.
const { colors, typography, dimensions } = DESIGN_TOKENS;

const font = (role) => {
    const style = typography[role] ?? typography.body;
    return `${style.weight} ${style.size}px ${typography.family}`;
};

export const DRAWING_CONSTANTS = {
    colors: {
        accent: colors.accent,
        background: colors.statBackground,
        text: colors.text,
        border: colors.border,
        button: colors.primary,
        buttonText: colors.primaryText,
        lessonCardBackground: colors.surface,
        lessonCardText: colors.heading,
        lessonCardProgress: colors.successBorder,
    },
    fonts: {
        header: font("title"),
        subheader: font("heading"),
        body: font("body"),
        small: font("eyebrow"),
        button: font("button"),
        quizQuestion: font("heading"),
        quizOption: font("body"),
        feedback: `italic ${typography.paragraph.weight} ${typography.paragraph.size}px ${typography.family}`,
        orderingQuestion: font("heading"),
        orderingItem: font("body"),
        orderingButton: font("button"),
    },
    fontSizes: {
        header: typography.title.size,
        subheader: typography.heading.size,
        body: typography.body.size,
        small: typography.eyebrow.size,
    },
    spacing: {
        padding: dimensions.padding,
        margin: dimensions.marginTop,
        gap: dimensions.cardGap,
    },
    lessonCard: {
        width: dimensions.articleWidth,
        height: 110,
        padding: dimensions.cardPadding,
    },
};

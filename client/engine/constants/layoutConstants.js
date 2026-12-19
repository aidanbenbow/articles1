// layoutConstants.js

import { get } from "aws-amplify/api"
import { DESIGN_TOKENS } from "./designTokens.js"
import { getDragDropLayout } from "./LAYOUTS/dragDropLayoutGet.js"
import { getLessonHeaderLayout } from "./LAYOUTS/lessonHeaderLayoutGet.js"
import { getLessonIntroLayout } from "./LAYOUTS/lessonIntroLayoutGet.js"
import { getNameInputLayout } from "./LAYOUTS/nameInputLayout.js"
import { getOrderingLayout } from "./LAYOUTS/orderingLayoutGet.js"
import { getQuizLayout } from "./LAYOUTS/quizLayoutGet.js"
import { getResponsiveReading } from "./LAYOUTS/readingWidth.js"
import { getSurveyLayout } from "./LAYOUTS/surveyLayoutGet.js"
import { getResponsiveTypography } from "./LAYOUTS/typographyLayoutGet.js"
import { getCardResponsiveConstants } from "./LAYOUTS/cardResponsiveConstants.js"
import { getButtonResponsiveConstants } from "./LAYOUTS/buttonResponsiveLayout.js"



// export const LAYOUT =  DESIGN_TOKENS

export function getResponsiveLayout(screenWidth, screenHeight) {

    const {dimensions, typography: baseTypography} = DESIGN_TOKENS

    const compact = screenWidth < dimensions.breakpoints.compact
    const mobile =screenWidth < dimensions.breakpoints.mobile
    const tablet = screenWidth < dimensions.breakpoints.tablet

    const padding = compact ? dimensions.minPadding: dimensions.padding;

   const contentWidth = screenWidth - padding * 2;
  const contentHeight = screenHeight - padding * 2;


    const reading = getResponsiveReading(contentWidth)
    const typography = getResponsiveTypography(compact, baseTypography)
    typography.body = {
        ...typography.body,
        size: reading.bodySize,
        lineHeight: Math.max(
    Math.ceil(reading.bodySize * reading.lineHeight),
    Math.ceil(reading.bodySize * 1.3)
  )
    }

    return {
        screenWidth,
        screenHeight,

        compact: compact,
        mobile: mobile,
        tablet: tablet,

        padding,
        contentWidth,
        contentHeight,

        colors: DESIGN_TOKENS.colors,
    buttonStyles: DESIGN_TOKENS.buttonStyles,
    categoryCardPadding: DESIGN_TOKENS.dimensions.categoryCardPadding,
    categoryCardGap: DESIGN_TOKENS.dimensions.categoryCardGap,
    categoryCardSpacingY: DESIGN_TOKENS.dimensions.categoryCardSpacingY,
    typography,
        reading,
       
        gap: mobile ? 18 : 30,

        
lessonIntro: {
    ...getLessonIntroLayout(compact),
    ...DESIGN_TOKENS.lessonIntro,
    padding: compact ? 16 : DESIGN_TOKENS.lessonIntro.padding,
    titleSize: compact ? 24 : DESIGN_TOKENS.lessonIntro.titleSize
},
lessonHeader: getLessonHeaderLayout(compact, mobile),
button: getButtonResponsiveConstants(compact),
card: getCardResponsiveConstants(compact),
   nameInput: getNameInputLayout(compact),
         dragDrop: getDragDropLayout(compact),
        heading: {
    height: compact ? 40 : 45,
    gap: compact ? 8 : 10
},
survey: getSurveyLayout(compact),
ordering: getOrderingLayout(compact),
quiz: getQuizLayout(compact)

    }
}

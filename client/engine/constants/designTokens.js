// designTokens.js

export const DESIGN_TOKENS = {
  dimensions: {
    padding: 20,
    minPadding: 12,
    maxPadding: 32,
    articleWidth: 600,
    minContentWidth: 280,
    inputGap: 80,
    buttonGap: 160,
    
    
    spacingY: 20,
    marginTop: 20,
    cardPadding: 12,
    cardGap: 8,
    cardSpacingY: 12,
    categoryCardPadding: 12,
categoryCardGap: 8,
categoryCardSpacingY: 12,

    breakpoints: {
      compact: 420,
      mobile: 520,
      tablet: 768,
      readingWide: 900,
    },
  },

  colors: {
    surface: "#ffffff",
    border: "#e5e7eb",

    accent: "#9481ed",
    accentLight: "#f0eefc",
    primary: "#9481ed",
    primaryText: "#ffffff",

    heading: "#171717",
    text: "#4b5563",
    muted: "#8f9094",
    sectionHeading: "#374151",

    success: "#b8f5b8", 
    successBorder: "#16a34a",
    successText: "#166534",

    error: "#f5b8b8",
    errorBorder: "#dc2626",
    errorText: "#991b1b",

    statBackground: "#f9fafb",
    shadow: "rgba(0, 0, 0, 0.08)",

    category: {
    background: "#ffffff",
    completedBackground: "#ecfdf5",
    border: "#e5e7eb",
    completedBorder: "#86efac",
    accentBackground: "#f0eefc",
  },
  },

  buttonStyles: {
    default: {
      background: "#9481ed",
      text: "#ffffff",
      radius: 8,
    },

    disabled: {
      background: "#d1d5db",
      text: "#6b7280",
      radius: 8,
    },
    hover: {
      background: "#7c5de0",
      text: "#ffffff",
      radius: 8,
    },
     completed: {
        background: "#dc2626",
        text: "#ffffff",
        radius: 8,
    },
    active: {
    background: "#6b4fc7",
    text: "#ffffff",
    radius: 8,
},
  },
  card:{
padding: 12,
gap: 8,
spacingY: 12,
  },

  typography: {
    family: "sans-serif",

    eyebrow: {
      size: 11,
      lineHeight: 16,
      weight: 600,
    },

    heading: {
      size: 18,
      lineHeight: 24,
      weight: 600,
    },

    paragraph: {
      size: 14,
      lineHeight: 20,
      weight: 400,
    },

    title: {
      size: 26,
      lineHeight: 32,
      weight: 700,
    },

    sectionHeading: {
      size: 14,
      lineHeight: 20,
      weight: 600,
    },

    body: {
      size: 18,
      lineHeight: 25,
      weight: 500,
    },

    step: {
      size: 16,
      lineHeight: 18,
      weight: 400,
    },

    question: {
      size: 14,
      lineHeight: 20,
      weight: 400,
    },

    button: {
      size: 16,
      lineHeight: 20,
      weight: 600,
    },

    weights: {
      regular: 400,
      medium: 600,
      bold: 700,
    },
    categoryTitle: {
        size: 16,
        lineHeight: 21,
        weight: 600,
    },

    categoryDescription: {
        size: 12,
        lineHeight: 16,
        weight: 400,
    },

    categoryMeta: {
        size: 12,
        lineHeight: 16,
        weight: 600,
    },
  },
  lessonIntro: {
    padding: 24,
    gap: 16,
    radius: 16,
    shadowBlur: 12,
    shadowOffsetY: 3,
    borderWidth: 1,

    titleSize: 28,
    descriptionSize: 16,

    statsBackground: "#f9fafb",
    statsRadius: 10
},
};
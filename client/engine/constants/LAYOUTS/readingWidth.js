import { DESIGN_TOKENS } from "../designTokens.js"

export function getResponsiveReading(contentWidth) {
  const breakPoints = DESIGN_TOKENS.dimensions.breakpoints
  if (contentWidth < breakPoints.compact) {
    return { bodySize: 15, lineHeight: 1.45, maxReadableWidth: 360, paragraphGap: 2 }
  }
  if (contentWidth < breakPoints.readingWide) {
    return { bodySize: 16, lineHeight: 1.5, maxReadableWidth: 640, paragraphGap: 3 }
  }
  return { bodySize: 17, lineHeight: 1.55, maxReadableWidth: 720, paragraphGap: 4 }
}
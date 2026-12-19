export function getCardResponsiveConstants(compact) {
    return {
        cardPadding: compact ? 12 : 16,
        cardGap: compact ? 8 : 12,
        cardSpacingY: compact ? 12 : 16,
        cardBorderRadius: compact ? 8 : 12,
    }
}
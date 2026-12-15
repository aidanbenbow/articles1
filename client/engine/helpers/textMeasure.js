import { getTextMeasurementContext } from "../draw/textMeasurement.js"
import { getTypography } from "../draw/typographyHelpers.js";

export function setMeasurementFont(ctx, typography) {
    if (!ctx) return;

    const weight = typography?.weight ?? 400;
    const size = typography?.size ?? 14;
    const family = typography?.family ?? 'sans-serif';

    ctx.font = `${weight} ${size}px ${family}`;
}

export function measureText(text, typography) {
    if (!typography) return 0

    const ctx = getTextMeasurementContext()

    setMeasurementFont(ctx, typography)

    return ctx.measureText(
        text == null ? '' : String(text)
    ).width
}

export function measureTextWithPadding(
    text,
    typography,
    paddingX = 0
) {
    return (
        measureText(text, typography) +
        paddingX * 2
    )
}

export function measureTextByStyle(
    text,
    typography,
    style = 'body'
) {
    const typo =
        typography?.[style] ??
        typography?.body

    if (!typo) {
        return 0
    }

    return measureText(
        text,
        typo
    )
}

export function measureIntrinsicTextWidth(config, context) {
    const role = config.typography ?? "body";
    const typo = getTypography(context, role);

    const text = config.value ?? config.text ?? "";
    const padding = config.padding ?? 0;

    return measureTextWithPadding(
        text,
        {
            weight: typo.weight,
            size: typo.size,
            family: typo.family
        },
        padding
    );
}
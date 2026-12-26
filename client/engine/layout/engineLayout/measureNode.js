import { resolveValue } from "../builders/resolveValue.js";
import { calculateTextLayout } from "./calculateTextLayout.js";

export function measureNode(config, context) {
    if (
        config.visible != null &&
        !resolveValue(config.visible, context)
    ) {
        return null;
    }

    const type = resolveValue(config.type, context);

    switch (type) {
        case "text":
        case "heading":
        case "paragraph": {
            const metrics = context.metrics;
            const reading = metrics?.reading ?? {};

            const baseWidth =
                resolveValue(config.width, context) ??
                context.contentWidth ??
                metrics.contentWidth;

            const maxReadableWidth =
                resolveValue(config.maxReadableWidth, context) ??
                reading.maxReadableWidth ??
                baseWidth;

            const width = Math.min(baseWidth, maxReadableWidth);

            const typography =
                resolveValue(config.typography, context) ??
                (type === "heading" ? "heading" : "body");

            const text = resolveValue(
                config.value ?? config.text,
                context
            );

            const textLayout = calculateTextLayout(
                {
                    ...config,
                    width,
                    typography,
                    value: text,
                    text
                },
                context,
                width
            );

            const configuredHeight =
                resolveValue(config.height, context);

            const height =
                configuredHeight == null
                    ? textLayout.height
                    : Math.max(
                        configuredHeight,
                        textLayout.height
                    );

            return {
                layoutAdvance: height + 4
            };
        }

        case "button":
            return {
                layoutAdvance:
                    resolveValue(config.height, context) ??
                    context.metrics.button.height
            };

       case "spacer": {
    const height = resolveValue(config.height, context) ?? 0;
    const flexValue = resolveValue(config.flex, context);

    const flex =
        typeof flexValue === "number" &&
        Number.isFinite(flexValue) &&
        flexValue > 0
            ? flexValue
            : 0;

    return {
        layoutAdvance: height,
        flex
    };
}

        case "divider": {
            const thickness =
                resolveValue(config.thickness, context) ?? 1;

            const margin =
                resolveValue(config.margin, context) ?? 12;

            if (context.direction === "horizontal") {
                return {
                    layoutAdvance:
                        resolveValue(config.height, context) ?? 0
                };
            }

            return {
                layoutAdvance: margin * 2 + thickness
            };
        }

        default:
            return null;
    }
}
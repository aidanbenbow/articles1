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
case "surveyOption": {
    const height =
        resolveValue(config.height, context) ??
        context.metrics.survey.optionHeight;

    const gap =
        context.metrics.survey.optionGap;

    return {
        layoutAdvance: height + gap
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
case "layoutGroup": {
    const layout = resolveValue(config.layout, context) ?? "vertical";
    const layoutType =
        typeof layout === "string"
            ? layout
            : layout.type ?? "vertical";

    // Only measure nested vertical groups for now.
    if (layoutType !== "vertical") return null;

    const children = config.children ?? [];
    const gap =
    typeof layout === "object"
        ? resolveValue(layout.rowGap, context) ??
          resolveValue(layout.gap, context) ??
          0
        : 0;

    const measurements = children
        .map(child => measureNode(child, {
            ...context,
            direction: "vertical"
        }))
        .filter(Boolean);

    if (measurements.length !== children.filter(
        child => child.visible !== false
    ).length) {
        return null;
    }

    const layoutAdvance = measurements.reduce(
        (total, measurement) =>
            total + measurement.layoutAdvance,
        0
    );

    return {
        layoutAdvance:
            layoutAdvance +
            Math.max(0, measurements.length - 1) * gap
    };
}
case "card": {
    const configuredHeight = resolveValue(config.height, context);

    // Fixed-height cards have a known outer height.
    if (configuredHeight != null) {
        return {
            layoutAdvance: configuredHeight,
            flex: 0
        };
    }

    const padding =
        resolveValue(config.padding, context) ??
        context.metrics.card?.cardPadding ??
        0;

    const width =
        resolveValue(config.width, context) ??
        context.contentWidth ??
        context.metrics.contentWidth;

    const layout = resolveValue(config.layout, context) ?? "vertical";
    const layoutType =
        typeof layout === "string"
            ? layout
            : layout.type ?? "vertical";

    // Only support vertical auto-height cards for now.
    if (layoutType !== "vertical") return null;

    const children = config.children ?? [];
    const gap =
    typeof layout === "object"
        ? resolveValue(layout.rowGap, context) ??
          resolveValue(layout.gap, context) ??
          0
        : 0;

    const childContext = {
        ...context,
        contentWidth: Math.max(0, width - padding * 2),
        availableHeight: undefined,
        direction: "vertical"
    };

    const measurements = children.map(child =>
        measureNode(child, childContext)
    );

    const visibleChildren = children.filter(child =>
        child.visible == null ||
        resolveValue(child.visible, childContext)
    );

    if (measurements.some((measurement, index) =>
        visibleChildren[index] && measurement === null
    )) {
        return null;
    }

    const visibleMeasurements = measurements.filter(Boolean);

    const contentHeight = visibleMeasurements.reduce(
        (total, measurement) =>
            total + measurement.layoutAdvance,
        0
    );

    const totalGaps =
        Math.max(0, visibleMeasurements.length - 1) * gap;

    return {
        layoutAdvance: contentHeight + totalGaps + padding * 2,
        flex: 0
    };
}
case "progress": {
    const height =
        resolveValue(config.height, context) ?? 12;

    const padding =
        context.metrics.padding ?? 0;

    return {
        layoutAdvance: height + padding
    };
}
case "dragDropWord": {
    const height =
        resolveValue(config.height, context) ??
        context.metrics.dragDrop.wordHeight;

    const gap =
        context.metrics.dragDrop.wordGap;

    return {
        layoutAdvance: height + gap
    };
}
case "image": {
    const configuredHeight = resolveValue(config.height, context);

    // An explicitly configured height takes priority.
    if (configuredHeight != null) {
        return {
            layoutAdvance: configuredHeight
        };
    }

    const width =
        resolveValue(config.width, context) ??
        context.contentWidth ??
        context.metrics?.contentWidth;

    const src = resolveValue(config.src, context);

    const assetManager =
        context.engine?.context?.getAssetManager?.();

    if (!src || !assetManager || !width) {
        return {
            layoutAdvance: 0
        };
    }

    const image = assetManager.loadImage(src);

    // The image may still be loading. Its layout will be
    // recalculated once the asset-loaded event is handled.
    if (
        !image?.complete ||
        !image.naturalWidth ||
        !image.naturalHeight
    ) {
        return {
            layoutAdvance: 0
        };
    }

    return {
        layoutAdvance:
            width * (image.naturalHeight / image.naturalWidth)
    };
}
        default:
            return null;
    }
}
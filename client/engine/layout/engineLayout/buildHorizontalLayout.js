import { measureIntrinsicTextWidth } from "../../helpers/textMeasure.js";
import { compileNode } from "../general/nodeComplier.js";

function getChildWidth(config, context, availableWidth) {
    if (typeof config.width === "number") {
        return Math.min(config.width, availableWidth);
    }
if (config.type === "spacer") {
    return config.width ?? 0;
}
    if (config.type === "text") {
        const naturalWidth = measureIntrinsicTextWidth(
            config,
            context
        );

        return Math.min(naturalWidth, availableWidth);
    }
if (config.type === "button") {
    const buttonWidth = config.width ?? context.metrics.button.width;
    
    return Math.min(buttonWidth, availableWidth);
}
    // Non-text nodes need an explicit width for now.
    return Math.min(
        config.flexBasis ?? availableWidth,
        availableWidth
    );
}

export function buildHorizontalLayout({
    children = [],
    layout = {},
    context,
    parent
}) {
    const gap = layout.gap ?? context.metrics.gap;
    const rowGap = layout.rowGap ?? gap;
    const wrap = layout.wrap ?? false;

    const x = context.contentX;
    const width = context.contentWidth;
    const startY = context.currentY;

    const nodes = [];

    let cursorX = x;
    let rowY = startY;
    let rowHeight = 0;
    let maxBottom = startY;

    for (const child of children) {
        const childWidth = getChildWidth(
            child,
            context,
            width,
            layout
        );

        if (
            wrap &&
            cursorX > x &&
            cursorX + childWidth > x + width
        ) {
            cursorX = x;
            rowY += rowHeight + rowGap;
            rowHeight = 0;
        }

        const result = compileNode(child, {
            ...context,
            parent,
            currentY: rowY,
            contentX: cursorX,
            contentWidth: childWidth,
            direction: "horizontal",
        });

        if (!result) continue;

        const childNodes = result.nodes ?? [];

        nodes.push(...childNodes);

        if (!childNodes.length) continue;

        const childRight = Math.max(
            ...childNodes.map(node => node.x + node.width)
        );

        const childBottom = Math.max(
            ...childNodes.map(node => node.worldY + node.height)
        );

        rowHeight = Math.max(
            rowHeight,
            childBottom - rowY
        );

        cursorX = childRight + gap;
        maxBottom = Math.max(maxBottom, childBottom);
    }

    return {
        nodes,
        currentY: maxBottom
    };
}

import { measureIntrinsicTextWidth } from "../../helpers/textMeasure.js";
import { compileNode } from "../general/nodeComplier.js";

function getChildWidth(config, context, availableWidth) {
    if (typeof config.width === "number") {
        return Math.min(config.width, availableWidth);
    }

    if (config.type === "spacer") {
        return config.width ?? 0;
    }

    if (config.type === "divider") {
        return config.thickness ?? 1;
    }

    if (config.type === "text") {
        const naturalWidth = measureIntrinsicTextWidth(
            config,
            context
        );

        return Math.min(naturalWidth, availableWidth);
    }

    if (config.type === "button") {
        const buttonWidth =
            config.width ?? context.metrics.button.width;

        return Math.min(buttonWidth, availableWidth);
    }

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

    const nodes = [];
    let rowNodes = [];

    let cursorX = x;
    let rowY = context.currentY;
    let rowHeight = 0;
    let maxBottom = rowY;

    function finishRow() {
        // Automatically size vertical dividers using
        // the tallest non-divider item in this row.
        const finalHeight = rowHeight || 24;

        for (const node of rowNodes) {
            if (node.type === "divider" && node.autoHeight) {
                node.height = finalHeight;
            }
        }

        nodes.push(...rowNodes);

        maxBottom = Math.max(
            maxBottom,
            rowY + rowHeight
        );
    }

    for (const child of children) {
        const childWidth = getChildWidth(
            child,
            context,
            width
        );

        if (
            wrap &&
            cursorX > x &&
            cursorX + childWidth > x + width
        ) {
            finishRow();

            rowY += (rowHeight || 24) + rowGap;
            cursorX = x;
            rowHeight = 0;
            rowNodes = [];
        }

        const result = compileNode(child, {
            ...context,
            parent,
            currentY: rowY,
            contentX: cursorX,
            contentWidth: childWidth,
            direction: "horizontal"
        });

        if (!result) continue;

        const childNodes = result.nodes ?? [];

        rowNodes.push(...childNodes);

        if (!childNodes.length) continue;

        // Dividers must not determine the row height.
        const contentNodes = childNodes.filter(
            node => node.type !== "divider"
        );

        if (contentNodes.length) {
            const childBottom = Math.max(
                ...contentNodes.map(
                    node => node.worldY + node.height
                )
            );

            rowHeight = Math.max(
                rowHeight,
                childBottom - rowY
            );
        }

        const childRight = Math.max(
            ...childNodes.map(
                node => node.x + node.width
            )
        );

        cursorX = childRight + gap;
    }

    finishRow();

    return {
        nodes,
        currentY: maxBottom
    };
}

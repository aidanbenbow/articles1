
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
    const gap = layout.columnGap ?? layout.gap ?? context.metrics.gap;
const rowGap = layout.rowGap ?? layout.gap ?? context.metrics.gap;
    const wrap = layout.wrap ?? false;

    const x = context.contentX;
    const width = context.contentWidth;

    // Measure natural child widths.
    const childWidths = children.map(child =>
        getChildWidth(child, context, width)
    );

    // Flexible spacers have no natural width.
    const flexWeights = children.map(child =>
        child.type === "spacer" && !Number.isFinite(child.width)
            ? Math.max(0, Number(child.flex) || 0)
            : 0
    );

    // Pass 1: determine rows using natural widths.
    // Gaps are counted only between children, not after the last child.
    const rows = [];

    let currentRow = [];
    let currentRowWidth = 0;

    for (let i = 0; i < children.length; i++) {
        const childWidth = childWidths[i];

        const nextWidth =
            currentRowWidth +
            (currentRow.length > 0 ? gap : 0) +
            childWidth;

        // Exact fits remain on the current row.
        if (
            wrap &&
            currentRow.length > 0 &&
            nextWidth > width
        ) {
            rows.push(currentRow);

            currentRow = [];
            currentRowWidth = 0;
        }

        if (currentRow.length > 0) {
            currentRowWidth += gap;
        }

        currentRow.push(i);
        currentRowWidth += childWidth;
    }

    if (currentRow.length > 0) {
        rows.push(currentRow);
    }

    // Pass 2: distribute flex space independently per row.
    const nodes = [];

    let rowY = context.currentY;
    let maxBottom = rowY;

    for (const row of rows) {
        const rowFlex = row.reduce(
            (total, index) => total + flexWeights[index],
            0
        );

        const fixedWidth = row.reduce(
            (total, index) =>
                total +
                (flexWeights[index] > 0
                    ? 0
                    : childWidths[index]),
            0
        );

        const totalGaps = Math.max(0, row.length - 1) * gap;

        const remainingWidth = Math.max(
            0,
            width - fixedWidth - totalGaps
        );

        const flexUnit = rowFlex > 0
            ? remainingWidth / rowFlex
            : 0;

        let cursorX = x;
        let rowHeight = 0;

        const rowNodes = [];

        for (let position = 0; position < row.length; position++) {
            const index = row[position];
            const child = children[index];

            const childWidth =
                flexWeights[index] > 0
                    ? flexUnit * flexWeights[index]
                    : childWidths[index];

            const childConfig =
                flexWeights[index] > 0
                    ? { ...child, width: childWidth }
                    : child;

            const result = compileNode(childConfig, {
                ...context,
                parent,
                currentY: rowY,
                contentX: cursorX,
                contentWidth: childWidth,
                direction: "horizontal"
            });

            if (result) {
                const childNodes = result.nodes ?? [];

                rowNodes.push(...childNodes);

                const contentNodes = childNodes.filter(
                    node => node.type !== "divider"
                );

                if (contentNodes.length > 0) {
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

                if (childNodes.length > 0) {
                    const childRight = Math.max(
                        ...childNodes.map(
                            node => node.x + node.width
                        )
                    );

                    cursorX = childRight;
                } else {
                    cursorX += childWidth;
                }
            } else {
                cursorX += childWidth;
            }

            // Only add a gap when another child follows.
            if (position < row.length - 1) {
                cursorX += gap;
            }
        }

        const finalHeight = rowHeight || 24;

        for (const node of rowNodes) {
            if (node.type === "divider" && node.autoHeight) {
                node.height = finalHeight;
            }
        }

        nodes.push(...rowNodes);

        maxBottom = Math.max(
    maxBottom,
    rowY + finalHeight
);

        rowY += finalHeight + rowGap;
    }

    return {
        nodes,
        currentY: maxBottom
    };
}

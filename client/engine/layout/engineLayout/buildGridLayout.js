import { compileNode } from "../general/nodeComplier.js";

export function buildGridLayout({
    children = [],
    layout = {},
    context,
    parent
}) {
   
    const gap = layout.gap ?? context.metrics.gap;

    const columns = Math.max(1, layout.columns ?? 2);
    const columnGap = layout.columnGap ?? gap;
    const rowGap = layout.rowGap ?? gap;

    const x = context.contentX;
    const width = context.contentWidth;

    const childWidth =
        (width - columnGap * (columns - 1)) / columns;

    const nodes = [];

    let currentY = context.currentY;

    let currentColumn = 0;
    let rowBottom = currentY;

    for (const child of children) {
        const span = Math.min(
            columns,
            Math.max(1, child.columnSpan ?? 1)
        );

        // If the child doesn't fit in the current row,
        // move it to the next row.
        if (currentColumn + span > columns) {
            currentY = rowBottom + rowGap;
            currentColumn = 0;
            rowBottom = currentY;
        }

        const allocatedWidth =
            childWidth * span +
            columnGap * (span - 1);

        const result = compileNode(child, {
            ...context,
            parent,
            currentY,
            contentX: x + currentColumn * (childWidth + columnGap),
            contentWidth: allocatedWidth
        });

        if (result) {
            const childNodes = result.nodes ?? [];

            nodes.push(...childNodes);

            rowBottom = Math.max(
                rowBottom,
                result.currentY ?? currentY,
                ...childNodes.map(node => node.worldY + node.height)
            );
        }

        currentColumn += span;

        // Row is full.
        if (currentColumn >= columns) {
            currentY = rowBottom + rowGap;
            currentColumn = 0;
            rowBottom = currentY;
        }
    }

    // Don't add an extra row gap after the final row.
    if (currentColumn > 0) {
        currentY = rowBottom;
    } else if (children.length > 0) {
        currentY = rowBottom - rowGap;
    }

    return {
        nodes,
        currentY
    };
}
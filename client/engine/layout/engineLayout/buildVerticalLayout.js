import { compileNode } from "../general/nodeComplier.js";

export function buildVerticalLayout({
    children = [],
    layout = {},
    context,
    parent
}) {
    const gap = layout.gap ?? context.metrics.gap;

    const nodes = [];

    let currentY = context.currentY;

    for (const child of children) {
        const result = compileNode(child, {
            ...context,
            parent,
            currentY,
            contentX: context.contentX,
            contentWidth: context.contentWidth
        });

        if (!result) continue;

        nodes.push(...(result.nodes ?? []));

        currentY = result.currentY;
    }

    return {
        nodes,
        currentY
    };
}
import { compileNode } from "../general/nodeComplier.js";

export function buildVerticalLayout({
    children = [],
    layout = {},
    context,
    parent
}) {
    const gap = layout.gap ?? 0

    const nodes = [];
    let currentY = context.currentY;
    let hasChild = false;

    for (const child of children) {
        const childY = hasChild ? currentY + gap : currentY;

        const result = compileNode(child, {
            ...context,
            parent,
            currentY: childY,
            contentX: context.contentX,
            contentWidth: context.contentWidth,
            direction: "vertical"
        });

        if (!result) continue;

        nodes.push(...(result.nodes ?? []));
        currentY = result.currentY;
        hasChild = true;
    }

    return {
        nodes,
        currentY
    };
}


import { createBaseNode } from "../nodeFactories/baseNode.js";
import { compileNode } from "../general/nodeComplier.js";
import { resolveValue } from "./resolveValue.js";

export function buildHorizontalScrollNode(config, context) {
    const width = resolveValue(config.width, context)
        ?? context.contentWidth;

    const height = resolveValue(config.height, context);

    if (!Number.isFinite(height) || height <= 0) {
        throw new Error(
            "horizontalScroll requires a positive height"
        );
    }

    const x = context.contentX ?? context.metrics.padding;
    const worldY = context.currentY;
    const gap = resolveValue(config.gap, context) ?? 12;

    const node = createBaseNode({
        id: config.id,
        owner: config.owner ?? context.owner,
        type: "horizontalScroll",
        kind: "horizontalScroll",
        x,
        worldY,
        width,
        height,
        interactive: false,
        children: [],
        scrollX: 0,
        contentWidth: 0
    });

    let cursorX = x;
    let maxBottom = worldY;

    for (const child of config.children ?? []) {
        const childWidth =
            resolveValue(child.width, context) ??
            resolveValue(child.flexBasis, context) ??
            width;

        const result = compileNode(
            {
                ...child,
                width: childWidth
            },
            {
                ...context,
                currentY: worldY,
                contentX: cursorX,
                contentWidth: childWidth
            }
        );

        if (!result) continue;

        node.children.push(...result.nodes);

        for (const childNode of result.nodes) {
            cursorX = Math.max(
                cursorX,
                childNode.x + childNode.width
            );

            maxBottom = Math.max(
                maxBottom,
                childNode.worldY + childNode.height
            );
        }

        cursorX += gap;
    }

    node.contentWidth = Math.max(0, cursorX - x - gap);

    return {
        node,
        currentY: worldY + height
    };
}

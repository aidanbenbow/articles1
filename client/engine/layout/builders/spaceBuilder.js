import { createBaseNode } from "../nodeFactories/baseNode.js";
import { resolveValue } from "./resolveValue.js";

export function buildSpacerNode(config, context) {
    const width = resolveValue(config.width, context) ?? 0;
    const height = resolveValue(config.height, context) ?? 0;

    const x = context.contentX ?? context.metrics.padding;
    const worldY = context.currentY;

    const node = createBaseNode({
        id: config.id,
        owner: config.owner ?? context.owner,
        type: "spacer",
        kind: "spacer",
        x,
        worldY,
        width,
        height,
        interactive: false
    });

    return {
        node,
        currentY: worldY + height
    };
}
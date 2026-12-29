
import { createBaseNode } from "../nodeFactories/baseNode.js";
import { resolveValue } from "./resolveValue.js";

export function buildImageNode(config, context) {
    const width =
        resolveValue(config.width, context) ??
        context.contentWidth;

    const height =
        resolveValue(config.height, context) ?? 0;

    const node = createBaseNode({
        id: config.id,
        owner: config.owner ?? context.owner,
        type: "image",
        kind: "image",
        x: context.contentX,
        worldY: context.currentY,
        width,
        height,
        src: resolveValue(config.src, context),
        radius: resolveValue(config.radius, context) ?? 0
    });

    return {
        node,
        currentY: node.worldY + node.height
    };
}

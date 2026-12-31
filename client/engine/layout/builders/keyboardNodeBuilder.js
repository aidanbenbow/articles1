import { createBaseNode } from "../nodeFactories/baseNode.js";
import { resolveValue } from "./resolveValue.js";

export function buildKeyboardNode(config, context) {
    const width =
        resolveValue(config.width, context) ??
        context.contentWidth;

    const height =
        resolveValue(config.height, context) ?? 190;

    const node = createBaseNode({
        id: config.id,
        owner: config.owner ?? context.owner,
        type: "keyboard",
        kind: "keyboard",
        x: context.contentX ?? context.metrics.padding,
        worldY: context.currentY,
        width,
        height,
        interactive: true,
        layout: config.layout ?? "text",
        keySize: config.keySize ?? 42,
        gap: config.gap ?? 6,
        keys: []
    });

    return {
        node,
        currentY: node.worldY + node.height
    };
}
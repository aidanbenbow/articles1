import { createBaseNode } from "../nodeFactories/baseNode.js";
import { resolveValue } from "./resolveValue.js";

export function buildDividerNode(config, context) {
    const thickness = resolveValue(config.thickness, context) ?? 1;
    const margin = resolveValue(config.margin, context) ?? 12;

    const isHorizontal = context.direction === "horizontal";

    const x = context.contentX ?? context.metrics.padding;
    const worldY = context.currentY;

    const width = isHorizontal
        ? thickness
        : context.contentWidth ?? context.metrics.contentWidth;

    const height = isHorizontal
        ? context.contentHeight ?? 0
        : thickness;

    const node = createBaseNode({
        id: config.id,
        owner: config.owner ?? context.owner,
        type: "divider",
        kind: "divider",
        x: x + (isHorizontal ? margin : 0),
        worldY: worldY + (isHorizontal ? 0 : margin),
        width,
        height,
        interactive: false,
        color: config.color,
        visible: config.visible ?? true,
    });

    return {
        node,
        currentY: isHorizontal
            ? worldY
            : worldY + margin * 2 + thickness
    };
}
import { createBaseNode } from "../nodeFactories/baseNode.js";
import { resolveValue } from "./resolveValue.js";

export function buildDividerNode(config, context) {
    const thickness = resolveValue(config.thickness, context) ?? 1;
    const margin = resolveValue(config.margin, context) ?? 12;

    const x = context.contentX ?? context.metrics.padding;
    const worldY = context.currentY;

    const isVerticalDivider = context.direction === "horizontal";

const width = isVerticalDivider
    ? thickness
    : context.contentWidth ?? context.metrics.contentWidth;

const explicitHeight = resolveValue(config.height, context);

const height = isVerticalDivider
    ? explicitHeight ?? 0
    : thickness;

    const node = createBaseNode({
        id: config.id,
        owner: config.owner ?? context.owner,
        type: "divider",
        kind: "divider",
        x: x + (isVerticalDivider ? margin : 0),
        worldY: worldY + (isVerticalDivider ? 0 : margin),
        width,
        height,
        interactive: false,
        color: config.color,
        visible: config.visible ?? true,
        autoHeight: isVerticalDivider && explicitHeight == null,
    });

    return {
        node,
        currentY: isVerticalDivider
            ? worldY
            : worldY + margin * 2 + thickness
    };
}
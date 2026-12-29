import { getScreenPosition } from "../../modules/renderUtils.js";
import { nodeRenderers } from "./nodeRenderers.js"

export function renderNode(ctx, node, viewport, context) {
    if (!node) return

    const renderer = nodeRenderers[node.type]

    if (renderer) {
        renderer(ctx, node, viewport, context)
    }
  
    if (node.type === "card" && node.children) {
    const rect = getScreenPosition(node, viewport);

    ctx.save();

    try {
        ctx.beginPath();
        ctx.roundRect(
            rect.x,
            rect.y,
            node.width,
            node.height,
            node.style?.card?.radius ?? 12
        );
        ctx.clip();

        renderNodeChildren(ctx, node, viewport, context);
    } finally {
        ctx.restore();
    }
} else {
    renderNodeChildren(ctx, node, viewport, context);
}
}

function renderNodeChildren(ctx, node, viewport, context) {
    if (!node.children) return

    const children = Array.isArray(node.children)
        ? node.children
        : Object.values(node.children).flat()

    for (const child of children) {
        if (!child) continue

        renderNode(
            ctx,
            child,
            viewport,
            context
        )
    }
}
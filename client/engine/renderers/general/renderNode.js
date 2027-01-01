import { getScreenPosition } from "../../modules/renderUtils.js";
import { nodeRenderers } from "./nodeRenderers.js"

export function renderNode(ctx, node, viewport, context) {
    if (!node) return
    if (
        node.type === "keyboard" &&
        !context.interactionState?.keyboardVisible
    ) {
        return;
    }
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
    return
} 
if (node.type === "horizontalScroll" && node.children) {
        const rect = getScreenPosition(node, viewport);

        const childViewport = {
            ...viewport,
            x: (viewport?.x ?? 0) + (node.scrollX ?? 0)
        };

        ctx.save();

        try {
            ctx.beginPath();
            ctx.rect(rect.x, rect.y, node.width, node.height);
            ctx.clip();

            renderNodeChildren(
                ctx,
                node,
                childViewport,
                context
            );
        } finally {
            ctx.restore();
        }
return;
    }

    renderNodeChildren(ctx, node, viewport, context);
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
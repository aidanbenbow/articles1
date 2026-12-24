import { getScreenPosition } from "../modules/renderUtils.js";

export function renderDivider(ctx, node, viewport) {
    if (node.visible === false) return;

    const rect = getScreenPosition(node, viewport);

    if (!rect) return;

    ctx.save();

    ctx.fillStyle = node.color ?? "#444";

    ctx.fillRect(
        rect.x,
        rect.y,
        node.width,
        node.height
    );

    ctx.restore();
}
import { getScreenPosition } from "../modules/renderUtils.js";
import { drawImage } from "../draw/drawHelpers.js";

export function renderImage(ctx, node, viewport, context) {
    if (node.visible === false || !node.src) return;

    const assetManager = context?.assetManager;
    if (!assetManager) return;

    const image = assetManager.loadImage(node.src);
    const rect = getScreenPosition(node, viewport);

    if (!rect) return;

    drawImage(
        ctx,
        image,
        rect.x,
        rect.y,
        node.width,
        node.height,
        node.radius ?? 0
    );
}
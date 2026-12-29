import { createBaseNode } from "../nodeFactories/baseNode.js";
import { resolveValue } from "./resolveValue.js";

export function buildImageNode(config, context) {
    const width =
        resolveValue(config.width, context) ??
        context.contentWidth;

    const configuredHeight = resolveValue(config.height, context);
    let height = configuredHeight ?? 0;

    if (configuredHeight == null) {
        const src = resolveValue(config.src, context);
        const assetManager =
            context.engine?.context?.getAssetManager?.();

        if (src && assetManager && width) {
            const image = assetManager.loadImage(src);

            if (
                image?.complete &&
                image.naturalWidth &&
                image.naturalHeight
            ) {
                height =
                    width * (image.naturalHeight / image.naturalWidth);
            }
        }
    }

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
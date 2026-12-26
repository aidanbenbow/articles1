import { createCardNode } from "../nodeFactories/cardNode.js"
import { resolveValue } from "./resolveValue.js"
import { layoutChildren } from "../engineLayout/layoutChildren.js"

export function buildCardNode(config, context) {
    const {  metrics, owner, currentY} = context

    const padding =
    resolveValue(config.padding, context) ??
    metrics.card?.cardPadding 

    const x = config.x ?? context.contentX ?? metrics.padding
const width = config.width ?? context.contentWidth ?? metrics.contentWidth

 const node = createCardNode({
        id: config.id,
        owner: config.owner ?? owner,
        type: 'card',
        x,
        worldY: config.worldY ?? currentY,
        width,
        height: config.height?? 0,
        color:  config.color ?? null,
        padding,
        kind:  config.kind ??'card',
        sectionType:   config.sectionType ?? null,
        style:    config.style ?? {},
        children: []
    })
    const availableHeight =
    config.height != null
        ? Math.max(0, node.height - padding * 2)
        : undefined
     const result = layoutChildren({
        children: config.children ?? [],
        layout: config.layout ?? "vertical",
        parent: node,
        context: {
            ...context,
            currentY: node.worldY + padding,
            contentX: node.x + padding,
            contentWidth: Math.max(0, node.width - padding * 2),
             availableHeight

        }
    })

    node.children.push(...result.nodes)

if (config.height == null) {
        node.height = result.currentY - node.worldY + padding }
const cardSpacing = resolveValue(config.spacing, context) ?? metrics.card?.cardSpacingY ?? 12
    return {
        node,
        currentY:
            node.worldY +
            node.height// +cardSpacing
    }
}
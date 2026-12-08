import { createOrderingItemNode } from '../nodeFactories/orderingItemNode.js'
import { resolveValue } from './resolveValue.js'
import { compileNode } from '../general/nodeComplier.js'

export function buildOrderingItemNode(config, context) {
    const { metrics, owner, currentY } = context
    const ordering = metrics.ordering

    const text = String(
        resolveValue(config.text ?? config.value, context) ?? ''
    )

    const itemIndex = resolveValue(config.itemIndex, context) ?? context.index
    const items = context.activity?.getItems?.() ?? []
const correctItems = context.section?.items ?? []
    const width = resolveValue(config.width, context)
        ?? context.contentWidth/2

    const height = resolveValue(config.height, context)
        ?? ordering.itemHeight



    const x = resolveValue(config.x, context)
        ?? context.contentX

    const worldY = resolveValue(config.worldY, context)
        ?? currentY
// Check whether the activity has been submitted.
    const checked =
        context.activity?.getChecked?.() ?? false

    // Determine whether this item occupies its correct position.
    const isCorrect =
        checked &&
        items[itemIndex] === correctItems[itemIndex]
    const node = createOrderingItemNode({
        id: config.id,
        owner: config.owner ?? owner,
        sectionId: context.section?.id,
        orderingId: context.section?.id,
        itemIndex,
        text,
        x,
        worldY,
        width,
        height,
        padding: ordering.itemPaddingX,
        color: resolveValue(config.color, context) ?? '#ffffff',
        checked: checked,
        isCorrect: isCorrect,
    })

    return {
        nodes: [   node],
        currentY: worldY + height + ordering.itemGap,
    }
}
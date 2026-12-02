import { getScreenPosition } from "../../modules/renderUtils.js"

export function renderOrderingItem(ctx, node, viewport, context) {
    const rect = getScreenPosition(node, viewport)
    if (!rect) return
 const dragState = context.dragState

    const draggedNode = dragState?.node ?? dragState?.wordNode
    // Use the pointer position while this item is being dragged.
    const isDragging = draggedNode === node

    const x = isDragging
        ? dragState.x - node.width / 2
        : rect.x

    const y = isDragging
        ? dragState.y - node.height / 2
        : rect.y
    ctx.save()

    ctx.fillStyle = node.color || '#ffffff'
    ctx.fillRect(x, y, node.width, node.height)

    ctx.fillStyle = '#000000'
    ctx.font = '16px sans-serif'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'

    ctx.fillText(
        node.text ?? '',
        x + (node.padding || 12),
        y + node.height / 2
    )

    ctx.restore()
}
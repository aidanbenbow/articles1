import { getCanvasFont, getTextColor, getTypography, resolveNodeColor } from "../../draw/typographyHelpers.js"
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
        const colors =
        context?.responsive?.colors ??
        context?.metrics?.colors ??
        {}
const checked = node.checked === true
// Resolve typography.
    
    const font = getCanvasFont(context, "body")
    const textColor = getTextColor(context, "body")

    // Resolve item colours.
    let backgroundColor = resolveNodeColor(
        node.color,
        context,
        "body"
    )

     let borderColor = colors.border ?? "#e5e7eb"
    let finalTextColor = textColor

   // Answer feedback
    if (checked) {
        if (node.isCorrect) {
            backgroundColor =
                colors.success ?? "#b8f5b8"

            borderColor =
                colors.successBorder ?? "#16a34a"

            finalTextColor =
                colors.successText ?? "#166534"
        } else {
            backgroundColor =
                colors.error ?? "#f5b8b8"

            borderColor =
                colors.errorBorder ?? "#dc2626"

            finalTextColor =
                colors.errorText ?? "#991b1b"
        }
    }

    ctx.save()

    ctx.fillStyle = backgroundColor
    ctx.fillRect(x, y, node.width, node.height)
// Draw item border.
    ctx.strokeStyle = borderColor
    ctx.lineWidth = node.checked ? 2 : 1
    ctx.strokeRect(x, y, node.width, node.height)
    ctx.font = font
    ctx.fillStyle = finalTextColor
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'

    ctx.fillText(
        node.text ?? '',
        x + (node.padding || 12),
        y + node.height / 2
    )

    ctx.restore()
}
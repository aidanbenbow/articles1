
import { getTextColor, getCanvasFont } from "../../draw/typographyHelpers.js"
import { getScreenPosition } from "../../modules/renderUtils.js"

export function renderDragDropGap(ctx, node,  viewport, context) {
    const lesson = context.lesson
    const rect = getScreenPosition(node, viewport)
    const { x, y } = rect
    const width = node.width
    const height = node.height

    const activity = lesson?.activities?.[node.sectionId] ?? null
    const answers = activity?.getAnswers?.() ?? {}
    
    const answer = answers[node.gapIndex] ?? null
    ctx.save()

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(x, y, width, height)

    ctx.strokeStyle = '#777'
    ctx.lineWidth = 1
    ctx.strokeRect(x, y, width, height)

    if (answer) {
        ctx.beginPath()
        ctx.rect(x + 1, y + 1, width - 2, height - 2)
        ctx.clip()

        ctx.fillStyle = getTextColor(context, 'body') || '#000000'
        ctx.font = getCanvasFont(context, 'body') || '16px sans-serif'
        ctx.textBaseline = 'middle'

        ctx.fillText(
            String(answer),
            x + 8,
            y + height / 2
        )
    }

    ctx.restore()
}
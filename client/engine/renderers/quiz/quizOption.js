
import { drawRect } from "../../draw/drawHelpers.js"
import { getCanvasFont, getTextColor, getTypography, resolveNodeColor } from "../../draw/typographyHelpers.js";
import { getScreenRect } from "../../modules/renderUtils.js"

export function renderQuizOption(ctx, node, viewport, context) {

    const rect = getScreenRect(node, viewport)

const answered = Boolean(node.answered);
  const selected = Boolean(node.selected);
  const correct = Boolean(node.correct);
  
const colors = context?.responsive?.colors ??  context?.metrics?.colors ??context?.colors ??{}
   // Shared typography helpers
  const role = node.typography ?? "body";
  const typo = getTypography(context, role);
  const font = getCanvasFont(context, role);
  const textColor = node.textColor
    ? resolveNodeColor(node.textColor, context, role)
    : getTextColor(context, role)

  // Option background
  let background = selected
        ? colors.accentLight ?? '#f0eefc'
        : colors.surface ?? '#ffffff'

  if (answered && correct) {
        background = colors.success ?? '#b8f5b8'
    } else if (answered && selected) {
        background = colors.error ?? '#f5b8b8'
    }

    const radioX = rect.x + 16
    const centerY = rect.y + rect.height / 2
    const textX = rect.x + 36
    const markerSpace = 30
    const textWidth = Math.max(0, rect.width - 36 - markerSpace)

  ctx.save();

  try {
   drawRect(ctx, {
      ...rect,
      color: background,
      borderColor: selected
                ? colors.primary ?? '#9481ed'
                : colors.border ?? '#e5e7eb',
      borderWidth:selected ? 2 : 1,
      borderRadius: 8
    }, { showSelection: true });

    // Radio indicator
        ctx.beginPath()
        ctx.arc(radioX, centerY, 7, 0, Math.PI * 2)
        ctx.fillStyle = colors.surface ?? '#ffffff'
        ctx.fill()
        ctx.strokeStyle = ctx.strokeStyle = selected
    ? colors.primary ?? '#9481ed'
    : colors.border ?? '#e5e7eb'
        ctx.lineWidth = 1.5
        ctx.stroke()

    // Selected radio indicator
    if (selected) {
      ctx.beginPath()
            ctx.arc(radioX, centerY, 3.5, 0, Math.PI * 2)
            ctx.fillStyle = colors.primary ?? '#9481ed'
            ctx.fill()
    }
// Wrapped option text
        const lines = node.lines?.length
            ? node.lines
            : [node.text ?? '']

        const lineHeight = node.lineHeight ?? typo.lineHeight ?? 20
        const totalTextHeight = lines.length * lineHeight

        let textY = rect.y + (rect.height - totalTextHeight) / 2

        ctx.font = font
        ctx.fillStyle = textColor
        ctx.textBaseline = 'top'
        ctx.textAlign = 'left'

        ctx.save()
        ctx.beginPath()
        ctx.rect(textX, rect.y, textWidth, rect.height)
        ctx.clip()

        for (const line of lines) {
            ctx.fillText(line, textX, textY)
            textY += lineHeight
        }

        ctx.restore()

        // Answer marker
        if (answered && (correct || selected)) {
            const marker = correct ? "✓" : "✗"
const markerFont = getCanvasFont(context, 'sectionHeading')

ctx.font = markerFont
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillStyle = correct
                ? colors.text ?? '#166534'
                : colors.errorText ?? '#991b1b'

            ctx.fillText(
                marker,
                rect.x + rect.width - 16,
                centerY
            )
        }
  } finally {
    ctx.restore();
  }
}
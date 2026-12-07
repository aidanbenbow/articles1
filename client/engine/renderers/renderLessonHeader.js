
import { getCanvasFont, getTypography } from "../draw/typographyHelpers.js"
import { getScreenRect } from "../modules/renderUtils.js"

export function renderLessonHeader(
    ctx,
    node,
    viewport,
    context
){
     
    const lesson = context.lesson
    if(!lesson) return
const responsive = context.responsive
const layout = responsive.lessonHeader

const colors = responsive.colors ?? {};
const rect = getScreenRect(node, viewport)
const { x, y } = rect
const width = node.width
const height = node.height
const actualScore = lesson.getScoreTotal()
const animatedScore = context.animations.getValue(
   'lesson-score')??actualScore
    
const totalScore = lesson.maxScore ?? 0

const section = lesson.sections[lesson.currentSectionIndex]
const sectionIndex = lesson.currentSectionIndex
const sectionCount = lesson.sections.length
const progress = Math.max(0, Math.min(1, lesson.getProgress() / 100))
// Layout values
    const paddingX = layout.paddingX ?? 20
    const paddingY = layout.paddingY ?? 12
// Shared typography system
    const headingTypography = getTypography(context, "heading")
    const stepTypography = getTypography(context, "step")

    const headingFont = getCanvasFont(context, "heading")
    const stepFont = getCanvasFont(context, "step")

    const progressHeight = layout.progressHeight ?? 4
    const progressGap = layout.progressGap ?? 8

    const barX = x + paddingX
    const barWidth = Math.max(0, width - paddingX * 2)

    const barY =
        y + height - progressHeight - progressGap

    // Text alignment
    const textY =
        y + paddingY +
        Math.max(
            headingTypography.size,
            stepTypography.size
        ) / 2

ctx.save();

  try {
    // Header background
    ctx.fillStyle = colors.surface ?? "#ffffff";
    ctx.fillRect(x, y, width, height);

    // Header bottom border
    ctx.fillStyle = colors.border ?? "#e5e7eb";
    ctx.fillRect(x, y + height, width, 1);

    // Section title
        ctx.font = headingFont
        ctx.fillStyle = colors.heading ?? "#171717"
        ctx.textAlign = "left"
        ctx.textBaseline = "middle"

        ctx.fillText(
            section?.title ?? section?.id ?? "The Investigation",
            x + paddingX,
            textY
        )

     // Section counter
        ctx.font = stepFont
        ctx.fillStyle = colors.muted ?? "#6b7280"
        ctx.textAlign = "center"

        ctx.fillText(
            `${sectionIndex + 1} / ${sectionCount}`,
            x + width / 2,
            textY
        )

     // Score
        ctx.font = headingFont
        ctx.fillStyle = colors.text ?? "#4b5563"
        ctx.textAlign = "right"

        ctx.fillText(
            `${Math.round(animatedScore)}/${totalScore}`,
            x + width - paddingX,
            textY
        )

   // Progress track
        ctx.fillStyle = colors.border ?? "#e5e7eb"

        ctx.fillRect(
            barX,
            barY,
            barWidth,
            progressHeight
        )

        // Progress fill
        ctx.fillStyle = colors.primary ?? "#9481ed"

        ctx.fillRect(
            barX,
            barY,
            barWidth * progress,
            progressHeight
        )
  } finally {
    ctx.restore();
  }
}
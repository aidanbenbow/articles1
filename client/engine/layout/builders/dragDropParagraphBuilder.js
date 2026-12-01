import { layoutDragDropParagraph } from "../dragDropParagraphLayout.js"
import { resolveValue } from "./resolveValue.js"
import { getTypography } from "../../draw/typographyHelpers.js"

export function buildDragDropParagraphNode(config, context) {
    
    const {section, metrics, owner,currentY} = context
    const y = resolveValue(config.worldY, context) ?? currentY
    const x = resolveValue(config.x, context) ?? context.contentX
    const width = resolveValue(config.width, context) ?? context.contentWidth
    const bodyTypography = getTypography(context, 'body')
    const result = layoutDragDropParagraph({
        id: config.id,
        owner: config.owner??owner,
        section,
        paragraph: resolveValue(config.paragraph, context),
        paragraphIndex: resolveValue(config.paragraphIndex, context),
        y: y,
        x: x,
        width: width,
        gapHeight: metrics.dragDrop.gapHeight,
        answers: resolveValue(config.answers, context)??{},
        feedback: resolveValue(config.feedback, context)??'',
        metrics,
        typography: bodyTypography,
    })

    return{
        node: result.node,
        currentY: result.node.worldY+metrics.dragDrop.paragraphGap+result.node.height,
    }
}
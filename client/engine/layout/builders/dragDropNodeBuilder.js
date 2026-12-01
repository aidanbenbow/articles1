import{createDragDropWordNode} from '../nodeFactories/dragDropWordNode.js'
import{measureText, measureTextWithPadding} from '../../helpers/textMeasure.js'
import{resolveValue} from '../builders/resolveValue.js'
import { getTypography } from '../../draw/typographyHelpers.js'

export function buildDragDropNode(config, context) {
const{metrics,owner,currentY} = context
const dragDrop = metrics.dragDrop
const text = String(resolveValue(config.text ?? config.value, context) ?? '')
 const bodyTypography = getTypography(context, 'body')
const paddingX = dragDrop.wordPaddingX
const width = Math.max(
    dragDrop.wordMinWidth,
    measureTextWithPadding(
        text,
        bodyTypography,
        paddingX
    )
)
const x = resolveValue(config.x, context) ?? context.contentX
const worldY = resolveValue(config.worldY, context) ?? currentY
const nodeWidth = resolveValue(config.width, context) ?? width
const nodeHeight = resolveValue(config.height, context) ?? dragDrop.wordHeight
const node = createDragDropWordNode({
    id: config.id,
    owner: config.owner??owner,
    sectionId: context.section?.id,
    dragDropId: context.section?.id,
    wordIndex: resolveValue(config.wordIndex, context),
    text,
    x: x,
    worldY: worldY,
    width: nodeWidth,
    height: nodeHeight,
    padding: paddingX,
    color: resolveValue(config.color, context)??'#23979d',
    kind: config.kind??'lessonSection',
    sectionType: 'dragDropWord',
})

return {
    node,
    currentY: node.worldY + node.height + dragDrop.wordGap,
}
}
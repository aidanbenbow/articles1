import { createButtonNode } from "../nodeFactories/buttonNode.js"
import { resolveValue } from "./resolveValue.js"

export function buildButtonNode(config, context) {
    const {  
        metrics,
        owner,
        contentX,
        contentWidth
    } = context

const completed = resolveValue(config.completed, context)
const disabled = resolveValue(
        config.disabled ?? (({ disabled }) => disabled),
        context
    )
    const width = config.width ?? contentWidth ?? metrics.contentWidth
const x = resolveValue(config.x, context) ?? contentX ??  metrics.padding + (contentWidth - width) / 2
const buttonStyle = completed
        ? metrics.buttonStyles.completed
        : disabled
            ? metrics.buttonStyles.disabled
            : metrics.buttonStyles.default

    const node = createButtonNode({
        id: config.id,
        owner: config.owner?? owner,
        articleId: resolveValue( config.articleId, context ),

articleData: resolveValue(
        config.articleData,
        context
    ),
        kind: config.kind ?? 'button',
        x,
        worldY: config.worldY ?? context.currentY,
        width,
        height: resolveValue(config.height, context) ?? metrics.button.height,
        color:  buttonStyle.background,
        text: 
            resolveValue(
                config.text,
                context
            ),
            action: config.action ?? null,
        typography: config.typography ?? 'body',
        sectionId: resolveValue(
    config.sectionId ?? (({ section }) => section?.id),
    context
),
itemIndex: resolveValue(
    config.itemIndex ?? (({ index }) => index),
    context
),
direction: resolveValue(
    config.direction ?? (({ direction }) => direction),
    context
),
disabled: resolveValue(
    config.disabled ?? (({ disabled }) => disabled),
    context
),
disabled,
completed,
category: config.category,
    })


    return {node,
        currentY: node.worldY + node.height + metrics.padding
    }
}
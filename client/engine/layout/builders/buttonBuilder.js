import { createButtonNode } from "../nodeFactories/buttonNode.js"
import { resolveValue } from "./resolveValue.js"

export function buildButtonNode(config, context) {
    const {  
        metrics,  owner,  contentX,  contentWidth} = context
const metadata = config.metadata ?? {};
const completed = resolveValue(config.completed, context)
const disabled = resolveValue( config.disabled ?? (({ disabled }) => disabled), context )
    const width = config.width ?? metrics.button.width 
const x = resolveValue(config.x, context) ?? contentX ??  metrics.padding 
const buttonStyle = completed
        ? metrics.buttonStyles.completed
        : disabled
            ? metrics.buttonStyles.disabled
            : metrics.buttonStyles.default

    const node = createButtonNode({
        id: config.id,
        owner: config.owner?? owner,
        articleId: resolveValue( metadata.articleId ??config.articleId, context ),

articleData: resolveValue(metadata.articleData ??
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
                config.text??config.props?.text,
                context
            ),
            action: config.action ?? config.props?.action ?? null,
        typography: config.typography ?? 'body',
        sectionId: resolveValue(metadata.sectionId ??
    config.sectionId ?? (({ section }) => section?.id),
    context
),
itemIndex: resolveValue(metadata.itemIndex ??
    config.itemIndex ?? (({ index }) => index),
    context
),
direction: resolveValue(metadata.direction ??
    config.direction ?? (({ direction }) => direction),
    context
),
disabled: resolveValue(
    config.disabled ?? (({ disabled }) => disabled),
    context
),
disabled,
completed,
category:metadata.category ??config.category,
    })


    return {node,
        currentY: node.worldY + node.height// + metrics.padding
    }
}
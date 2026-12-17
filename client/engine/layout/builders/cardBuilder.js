import { createCardNode } from "../nodeFactories/cardNode.js"
import { compileNode } from "../general/nodeComplier.js"
import { resolveValue } from "./resolveValue.js"
import { layoutChildren } from "../engineLayout/layoutChildren.js"

export function buildCardNode(config, context) {
    const {  metrics, owner, currentY} = context

    const padding =
    resolveValue(config.padding, context) ??
    (config.kind === 'categoryCard'
        ? metrics.categoryCardPadding
        : 10)

    const x = config.x ?? context.contentX ?? metrics.padding
const width = config.width ?? context.contentWidth ?? metrics.contentWidth

 const node = createCardNode({
        id: config.id,
        owner: config.owner ?? owner,
        type: 'card',
        x,
        worldY: config.worldY ?? currentY,
        width,
        height: config.height?? 0,
        color:  config.color ?? null,
        padding,
        kind:  config.kind ??'card',
        sectionType:   config.sectionType ?? null,
        style:    config.style ?? {},
        children: []
    })
     const result = layoutChildren({
        children: config.children ?? [],
        layout: config.layout ?? "vertical",
        parent: node,
        context: {
            ...context,
            currentY: node.worldY + padding,
            contentX: node.x + padding,
            contentWidth: Math.max(0, node.width - padding * 2)
        }
    })

    node.children.push(...result.nodes)

// const contentX = node.x + padding
// const contentWidth = Math.max(0, node.width - padding * 2)
//     let childY = node.worldY + padding
    
//     for (const childConfig of config.children ?? []) {
//         const result = compileNode(
//             childConfig,
//             {
//                 ...context,
//                 currentY: childY, 
//                 parent: node,
//                 contentX,
//                 contentWidth
//             }
//         )

//         if (!result) continue
       
// node.children.push(...result.nodes)
// childY = result.currentY


//     }
     
if (config.height == null) {
        node.height = result.currentY - node.worldY + padding }
const cardSpacing =
    config.kind === 'categoryCard'
        ? metrics.categoryCardSpacingY
        : metrics.gap
    return {
        node,
        currentY:
            node.worldY +
            node.height +
            cardSpacing
    }
}
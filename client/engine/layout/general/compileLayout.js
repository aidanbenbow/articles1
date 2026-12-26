
import { compileChildren } from "../../UI/compiler/compileChildren.js"
import { compileNode } from "./nodeComplier.js"

export function compileLayout(config, context) {
    
    const metrics = context.engine.context.getResponsiveMetrics()

    const compileContext = {
        ...context,
        metrics,
        contentX: metrics.padding,
    contentWidth: metrics.contentWidth,
    contentHeight: metrics.contentHeight,
    }
   
// Support both static and dynamic node configurations
    const nodes = typeof config.nodes === 'function'
        ? config.nodes(compileContext)
        : config.nodes || []
        const rootNodes = []
    let currentY = Math.max(  40, metrics.screenHeight * 0.05)
const compiledNodes = compileChildren(nodes, compileContext);
    for (const child of compiledNodes) {
        const result = compileNode(
            child,
            {   ...compileContext,  currentY}
        )

        if (!result) continue
        rootNodes.push(...result.nodes)

        if (result.currentY != null) {
            currentY = result.currentY
        }
    }

    return {
        nodes: rootNodes,
        currentY
    }
}
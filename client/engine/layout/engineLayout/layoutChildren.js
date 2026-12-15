

import { buildHorizontalLayout } from "./buildHorizontalLayout.js";
import { buildVerticalLayout } from "./buildVerticalLayout.js";
import { buildGridLayout } from "./buildGridLayout.js";

export function layoutChildren({
    children = [],
    layout = {},
    context,
    parent
}) {
    const type =
        typeof layout === "string"
            ? layout
            : layout.type ?? "vertical";

    const options = {
        children,
        layout: typeof layout === "string" ? {} : layout,
        context,
        parent
    };

    switch (type) {
        case "horizontal":
            return buildHorizontalLayout(options);

        case "grid":
            return buildGridLayout(options);

        case "vertical":
        default:
            return buildVerticalLayout(options);
    }
}

// export function layoutChildren({
//     children = [],
//     layout = {},
//     context,
//     parent
// }) {
//     const type =
//         typeof layout === "string"
//             ? layout
//             : layout.type ?? "vertical"

//     const gap = layout.gap ?? context.metrics.gap

//     const x = context.contentX
//     const width = context.contentWidth
//     const startY = context.currentY

//     const nodes = []

//     let currentY = startY

   

// if (type === "horizontal") {

//     const wrap = layout.wrap ?? false
//     const rowGap = layout.rowGap ?? gap

//     let cursorX = x
//     let rowY = startY
//     let rowHeight = 0
//     let maxBottom = startY

//     for (const child of children) {

//         // Natural width, constrained by available space.
//         // Explicit child.width takes priority.
//         const requestedWidth =
//             child.width ??
//             child.maxWidth ??
//             layout.defaultChildWidth ??
//             width

//         const childWidth = Math.min(
//             requestedWidth,
//             width
//         )

//         // Wrap only when the next child cannot fit.
//         if (
//             wrap &&
//             cursorX > x &&
//             cursorX + childWidth > x + width
//         ) {
//             cursorX = x
//             rowY += rowHeight + rowGap
//             rowHeight = 0
//         }

//         const result = compileNode(child, {
//             ...context,
//             parent,
//             currentY: rowY,
//             contentX: cursorX,
//             contentWidth: childWidth
//         })

//         if (!result) continue

//         nodes.push(...result.nodes)

//         if (!result.nodes.length) continue

//         const childRight = Math.max(
//             ...result.nodes.map(n => n.x + n.width)
//         )

//         const childBottom = Math.max(
//             ...result.nodes.map(n => n.worldY + n.height)
//         )

//         rowHeight = Math.max(
//             rowHeight,
//             childBottom - rowY
//         )

//         cursorX = childRight + gap

//         maxBottom = Math.max(
//             maxBottom,
//             childBottom
//         )
//     }

//     currentY = Math.max(
//         maxBottom,
//         rowY + rowHeight
//     )
// }


//     else if (type === "grid") {
//         const columns = Math.max(1, layout.columns ?? 2)
//         const columnGap = layout.columnGap ?? gap
//         const rowGap = layout.rowGap ?? gap

//         const childWidth =
//             (width - columnGap * (columns - 1)) / columns

//         for (let i = 0; i < children.length; i += columns) {
//             let rowBottom = currentY

//             for (let col = 0; col < columns; col++) {
//                 const child = children[i + col]

//                 if (!child) continue

//                 const result = compileNode(child, {
//                     ...context,
//                     parent,
//                     currentY,
//                     contentX: x + col * (childWidth + columnGap),
//                     contentWidth: childWidth
//                 })

//                 if (!result) continue

//                 nodes.push(...result.nodes)

//                 rowBottom = Math.max(rowBottom, result.currentY)
//             }

//             currentY = rowBottom

//             if (i + columns < children.length) {
//                 currentY += rowGap
//             }
//         }
//     }

//     else {
//         for (const child of children) {
//             const result = compileNode(child, {
//                 ...context,
//                 parent,
//                 currentY,
//                 contentX: x,
//                 contentWidth: width
//             })

//             if (!result) continue

//             nodes.push(...result.nodes)
//             currentY = result.currentY
//         }
//     }

//     return {
//         nodes,
//         currentY
//     }
// }

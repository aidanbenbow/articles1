
import { measureText } from "../helpers/textMeasure.js"
import { parseDragDropText } from "../parsers/dragDropText.js"
import { createDragDropGapNode } from "./nodeFactories/dragDropGapNode.js"
import { createTextNode } from "./nodeFactories/textNode.js"

export function layoutDragDropParagraph({
    id,
    owner,
    section,
    paragraph,
    paragraphIndex,
    x,
    y,
    width,
    gapHeight,
    answers={},
    feedback='',
    metrics,
    typography
}
) {
    const {paragraphLineHeight:lineHeight, paragraphGap} = metrics.dragDrop
    const parts = parseDragDropText(paragraph)

    let cursorX = x
    let cursorY = y
    let lineCount = 1
    const rightEdge = x + width
    const horizontalGap = 4 
    const actualGapHeight = gapHeight ?? 32
const children = []
    function moveToNextLine() {
        cursorX = x
        cursorY += lineHeight + paragraphGap
        lineCount++
    }
    function placeItem(itemWidth) { if (cursorX > x && cursorX + itemWidth > rightEdge) { moveToNextLine() } }

   function addText(word) {
        const wordWidth = measureText(word, typography)+2
         placeItem(wordWidth)
            const textNode = createTextNode({
                id: `${id}-${section.id}-text-${children.length}`,
                owner: owner,
                sectionId: section.id,
                x: cursorX,
                worldY: cursorY,
                width: wordWidth,
                height: lineHeight,
                color: '#000000',
                text: word,
                kind: 'lessonSection',
                sectionType: 'dragDropParagraphText',
                typography: 'body'
            })
            textNode.dragDropId = section.id
            textNode.paragraphIndex = paragraphIndex
            children.push(textNode)

            cursorX += wordWidth
      
        }
        function addGap(gapIndex) {
const gapPaddingX = 10
const correctAnswer = section.answers?.[gapIndex] ?? ''

const candidates = section.wordbank ?? []

const widestCandidateWidth = candidates.reduce(
    (max, word) => Math.max(
        max,
        measureText(word, typography)
    ),
    measureText(correctAnswer, typography)
)

const actualGapWidth = Math.max(
    48,
    widestCandidateWidth + gapPaddingX * 2
)
            const currentAnswer = answers?.[gapIndex] ?? ''

            
placeItem(actualGapWidth + horizontalGap)
            const gapNode =createDragDropGapNode({
                id: `${id}-${id}-gap-${gapIndex}`,
                owner: owner,
                sectionId: section.id,
                dragDropId: section.id,
                paragraphIndex,
                gapIndex,
                x: cursorX,
                worldY: cursorY,
                width: actualGapWidth,
                height: actualGapHeight,
                color: '#ffffff',
                text: currentAnswer,
                correctAnswer,
                kind: 'lessonSection',
                sectionType: 'dragDropGap'
            })
           children.push(gapNode)

            cursorX += actualGapWidth+horizontalGap
        }
    for (const part of parts) {
        if (part.type === "gap") {
            addGap(part.gapIndex)
            continue
        }

        const words = part.text.split(/(\s+)/)

        for (const word of words) {
            if (/^\s+$/.test(word)) {
                if (cursorX > x) {
                    const spaceWidth = measureText(   " ", typography)

                    if (cursorX > x) {
    const spaceWidth = measureText(" ", typography);

    if (cursorX + spaceWidth > rightEdge) {
        moveToNextLine();
    } else {
        cursorX += spaceWidth;
    }
}
                }

                continue
            }

            if (word) addText(word)
        }
    }

    const bottom = children.reduce( (maxY, child) => Math.max(maxY, child.worldY + child.height), y ) 
    const height = bottom - y

    const node = {
        id: `${id}-${section.id}-paragraph-${paragraphIndex}`,
owner,
        sectionId: section.id,
        dragDropId: section.id,
        paragraphIndex,
        x,
        worldY: y,
        width,
        height,
        type: 'dragDropParagraph',
        kind: 'lessonSection',
        sectionType: 'dragDropParagraph',
        interactive: false,
        children
    }
   
    return {
        node,
        height,
        lineCount
    }
}
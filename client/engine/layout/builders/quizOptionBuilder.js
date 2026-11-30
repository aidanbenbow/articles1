import { calculateTextLayout } from "../engineLayout/calculateTextLayout.js"
import { createQuizOptionNode } from "../nodeFactories/quizOptionNode.js"
import { resolveValue } from "./resolveValue.js"


export function buildQuizOptionNode(config, context) {
    const {
        metrics,
        owner,
        currentY,
        section,
        activity
    } = context
const optionIndex = resolveValue(config.optionIndex, context)
const answer = activity?.getAnswer?.(section.id)

const text = resolveValue(config.text, context) ?? ''
    const padding = config.padding ?? 10

    const width = config.width ?? context.contentWidth

    const textLayout = calculateTextLayout(
        {
            ...config,
            text,
            padding: 0,
            typography: config.typography ?? 'body'
        },
        context,
        width - 56 - padding * 2
    )

    const minimumHeight = metrics.quiz.optionHeight
    const height = Math.max(
        minimumHeight,
        textLayout.height + padding * 2
    )

const answered = Boolean(answer)
const selected = answered && answer.selected === optionIndex
const correct = answered && answer.correct === optionIndex
    const node = createQuizOptionNode({
        id: config.id,
        owner: config.owner ?? owner,
        sectionId: section.id,
        quizId: section.id,

        optionIndex,
        
        x: config.x ?? context.contentX,
        worldY: config.worldY ?? currentY,
        width,
        height,

        text: resolveValue(config.text, context),
        lines: textLayout.lines,
        lineHeight: textLayout.lineHeight,
        color: resolveValue(config.color, context) ?? '#d0d0d0',
        answer: resolveValue(config.answer, context),
 answered,
    correct,
    selected,
    
        padding: config.padding ?? 0,

        kind: config.kind ?? 'quizOption',
        sectionType: 'quizOption'
    })

    return {
        node,
        currentY: node.worldY + node.height + metrics.quiz.optionGap
    }
}
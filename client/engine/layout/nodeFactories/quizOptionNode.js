export function createQuizOptionNode({
    id,
    owner = null,
    sectionId = null,
    quizId = null,
    optionIndex = null,

    x,
    worldY,
    width,
    height,

    color = '#d0d0d0',
    text = '',
    lines = [],
    lineHeight = 20,

    answer = null,
selected = false,
answered = false,
correct = false,
    interactive = true,
    action = 'answerQuiz',

    padding = 10,
    typography = 'body',

    kind = 'lessonSection',
    sectionType = 'quizOption'
}) {
  
    return {
        id,

        owner,
        sectionId,
        quizId,
        optionIndex,

        x,
        worldY,
        width,
        height,

        color,
        text,
        lines,
        lineHeight,
        answer,
selected,
answered,
correct,
        padding,

        type: 'quizOption',
        kind,
        sectionType,

        interactive,
        action,

        typography,

    }
}
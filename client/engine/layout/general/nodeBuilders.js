import { buildButtonNode } from "../builders/buttonBuilder.js";
import { buildCardNode } from "../builders/cardBuilder.js";
import { buildCollectionNode } from "../builders/collectionBuilde.js";
import { buildDividerNode } from "../builders/dividerBuilder.js";
import { buildDragDropNode } from "../builders/dragDropNodeBuilder.js";
import { buildDragDropParagraphNode } from "../builders/dragDropParagraphBuilder.js";
import { buildDynamicSectionNode } from "../builders/dynamicSectionBuilder.js";
import { buildHorizontalScrollNode } from "../builders/horizontalScrollNodeBuilder.js";
import { buildImageNode } from "../builders/imageBuilder.js";
import { buildKeyboardNode } from "../builders/keyboardNodeBuilder.js";
import { buildLayoutGroup } from "../builders/layoutGroupBuilder.js";
import { buildLessonHeaderNode } from "../builders/lessonHeaderBuilder.js";

import { buildLessonNavigationNode } from "../builders/lessonNavigationBuilder.js";
import { buildLessonResultsNode } from "../builders/lessonResultsBuilder.js";
import { buildNameInputNode } from "../builders/nameInputNodeBuilder.js";
import { buildOrderingItemNode } from "../builders/orderingItemBuilder.js";
import { buildOrderingNode } from "../builders/orderingNodeBuilder.js";
import { buildProgressNode } from "../builders/progressNodeBuilder.js";
import { buildQuizOptionNode } from "../builders/quizOptionBuilder.js";
import { buildSpacerNode } from "../builders/spaceBuilder.js";
import { buildSurveyOptionNode } from "../builders/surveyOptionBuilder.js";

import { buildTextNode } from "../builders/textBuilder.js";

export const nodeBuilders = {
    text: buildTextNode,
    heading: buildTextNode,
    paragraph: buildTextNode,
    button: buildButtonNode,
    progress: buildProgressNode,
    nameInput: buildNameInputNode,
    emailInput: buildNameInputNode,
    passwordInput: buildNameInputNode,
    input: buildNameInputNode,
    confirmationCodeInput: buildNameInputNode,
    card: buildCardNode,
    layoutGroup: buildLayoutGroup,
    collection: buildCollectionNode,
    quizOption: buildQuizOptionNode,
    surveyOption: buildSurveyOptionNode,
    lessonHeader: buildLessonHeaderNode,
    lessonNavigation: buildLessonNavigationNode,
    dynamicSection: buildDynamicSectionNode,
    dragDropWord: buildDragDropNode,
    dragDropParagraph: buildDragDropParagraphNode,
    ordering: buildOrderingNode,
    orderingItem: buildOrderingItemNode,
    lessonResults: buildLessonResultsNode,
    spacer: buildSpacerNode,
    divider: buildDividerNode,
    image: buildImageNode,
    horizontalScroll: buildHorizontalScrollNode,
    keyboard: buildKeyboardNode
};

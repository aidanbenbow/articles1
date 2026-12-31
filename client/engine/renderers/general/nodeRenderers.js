import { renderHeader } from "../../modules/renderUtils.js";
import { renderButton } from "../buttons/buttonRenderer.js";
import { renderProgress } from "../buttons/progressRenderer.js";
import { renderCard } from "../CardRenderer.js";
import { renderDivider } from "../dividerRenderer.js";
import { renderDragDropGap } from "../dragDrop/dragDropGapRenderer.js";
import { renderDragDrop } from "../dragDrop/dragDropRenderer.js";
import { renderDragDropWord } from "../dragDrop/dragDropWordRenderer.js";
import { renderHome } from "../homeRenderer.js";
import { renderImage } from "../imageRenderer.js";
import { renderHeading } from "../lesson/headerRenderer.js";
import { renderLessonResults } from "../lesson/lessonResultsRenderer.js";
import { renderLessonTitle } from "../lesson/lessonTitleRenderer.js";
import { renderParagraph } from "../lesson/paragraphRenderer.js";
import { renderNameInput } from "../nameInputRenderer.js";
import { renderOrderingItem } from "../ordering/orderingListRenderer.js";
import { renderOrdering } from "../ordering/orderingRenderer.js";
import { renderQuizOption } from "../quiz/quizOption.js";
import { renderQuiz } from "../quiz/quizRenderer.js";
import { renderLessonHeader } from "../renderLessonHeader.js";
import { renderSurveyOption } from "../survey/surveyOption.js";
import { renderSurvey } from "../survey/surveyRenderer.js";
import { renderText } from "../TextRenderer.js";
import {
    renderKeyboard,
    renderKeyboardKey
} from "../keyboardRenderer.js";

export const nodeRenderers = {
    text: renderText,
    button: renderButton,
    progress: renderProgress,
    nameInput: renderNameInput,
    emailInput: renderNameInput,
    passwordInput: renderNameInput,
    confirmationCodeInput: renderNameInput,
    input: renderNameInput,
    heading: renderHeading,
    paragraph: renderParagraph,
    lessonTitle: renderLessonTitle,
    lessonHeader: renderLessonHeader,
    lessonResults: renderLessonResults,
    card: renderCard,
    homeWelcome: renderHome,
    ordering: renderOrdering,
    orderingItem: renderOrderingItem,
    survey: renderSurvey,
    surveyOption: renderSurveyOption,
    dragDrop: renderDragDrop,
    dragDropWord: renderDragDropWord,
    dragDropGap: renderDragDropGap,
    quiz: renderQuiz,
    quizOption: renderQuizOption,
    divider: renderDivider,
    image: renderImage,
    KeyboardEvent: renderKeyboard,
    KeyboardKeyEvent: renderKeyboardKey
}
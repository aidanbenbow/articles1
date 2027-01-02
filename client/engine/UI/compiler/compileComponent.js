import { compileButton } from "./compileButton.js";
import { compileCard } from "./compileCard.js";
import { compileDivider } from "./compileDivider.js";
import { compileHorizontalScroll } from "./compileHorizontalScroll.js";
import { compileImage } from "./compileImage.js";
import { compileInput } from "./compileInput.js";
import { compileKeyboard } from "./compileKeyboard.js";
import { compileLayoutGroup } from "./compileLayoutGroup.js";
import { compileSpacer } from "./compileSpacer.js";
import { compileText } from "./compileText.js";

const componentCompilers = {
  card: compileCard,
  row: compileLayoutGroup,
  column: compileLayoutGroup,
  text: compileText,
  button: compileButton,
    grid: compileLayoutGroup,
    image: compileImage,
    spacer: compileSpacer,
    divider: compileDivider,
    input: compileInput,
    keyboard: compileKeyboard,
    horizontalScroll: compileHorizontalScroll,
};

export function compileComponent(component, context = {}) {
  if (!component?.__uiComponent) {
    return component;
  }

  const compiler = componentCompilers[component.type];

  if (!compiler) {
    throw new Error(
      `Unknown UI component: ${component.type}`
    );
  }

  return compiler(component, context);
}

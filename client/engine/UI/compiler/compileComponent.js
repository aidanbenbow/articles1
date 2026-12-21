
import { compileButton } from "./compileButton.js";
import { compileCard } from "./compileCard.js";
import { compileText } from "./compileText.js";

const componentCompilers = {
  card: compileCard,
  text: compileText,
  button: compileButton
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

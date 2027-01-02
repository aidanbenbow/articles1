import { createComponent } from "./runtime/createComponent.js";

export const UI = {
  card: (props = {}) => createComponent("card", props),
  row: (props = {}) => createComponent("row", props),
  column: (props = {}) => createComponent("column", props),
  text: (props = {}) => createComponent("text", props),
  button: (props = {}) => createComponent("button", props),
  grid: (props = {}) => createComponent("grid", props),
  image: (props = {}) => createComponent("image", props),
  spacer: (props = {}) => createComponent("spacer", props),
    divider: (props = {}) => createComponent("divider", props),
    input: (props = {}) => createComponent("input", props),
    keyboard: (props = {}) => createComponent("keyboard", props),
    horizontalScroll: (props = {}) =>
    createComponent("horizontalScroll", props),
};


import { createComponent } from "./runtime/createComponent.js";

export const UI = {
  card: (props = {}) => createComponent("card", props),
  text: (props = {}) => createComponent("text", props),
  button: (props = {}) => createComponent("button", props)
};

import { compileChildren } from "./compileChildren.js";

export function compileLayoutGroup(component, context = {}) {
  const { id, type, props = {}, children = [] } = component;

  return {
    id,
    type: "layoutGroup",
    width: props.width,
    flexBasis: props.flexBasis,
    visible: props.visible ?? true,
    layout: {
      type: type === "row" ? "horizontal" : "vertical",
      gap: props.gap,
      rowGap: props.rowGap,
      wrap: props.wrap
    },
    children: compileChildren(children, context)
  };
}

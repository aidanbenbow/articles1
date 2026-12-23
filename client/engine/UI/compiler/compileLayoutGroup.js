
import { compileChildren } from "./compileChildren.js";

export function compileLayoutGroup(component, context = {}) {
  const { id, type, props = {}, children = [] } = component;

  const layoutType = {
    row: "horizontal",
    column: "vertical",
    grid: "grid"
  }[type];

  return {
    id,
    type: "layoutGroup",
    width: props.width,
    flexBasis: props.flexBasis,
    visible: props.visible ?? true,
    layout: {
      type: layoutType,
      gap: props.gap,
      rowGap: props.rowGap,
      columnGap: props.columnGap,
      columns: props.columns,
      wrap: props.wrap
    },
    children: compileChildren(children, context)
  };
}


import { compileChildren } from "./compileChildren.js";

export function compileCard(component, context = {}) {
  const { id, props, children } = component;

  return {
    id,
    type: "card",

    // Properties supported by buildCardNode()
    x: props.x,
    width: props.width,
    worldY: props.y ?? props.worldY,
    height: props.height,
    color: props.color,
    padding: props.padding,
    kind: props.kind,
    sectionType: props.sectionType,
    style: props.style,
    layout: props.layout,
    spacing: props.spacing,
    owner: props.owner,
    columnSpan: props.columnSpan,
visible: props.visible ?? true,
    children: compileChildren(children, context)
  };
}

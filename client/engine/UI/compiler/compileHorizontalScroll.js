import { compileChildren } from "./compileChildren.js";

export function compileHorizontalScroll(component, context = {}) {
    const { id, props = {}, children = [] } = component;

    return {
        id,
        type: "horizontalScroll",
        width: props.width,
        height: props.height,
        gap: props.gap,
        owner: props.owner,
        visible: props.visible ?? true,
        children: compileChildren(children, context)
    };
}
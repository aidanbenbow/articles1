export function compileSpacer(component) {
    const { id, props = {} } = component;

    return {
        id,
        type: "spacer",
        width: props.width,
        height: props.height,
        visible: props.visible ?? true
    };
}
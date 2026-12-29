
export function compileImage(component) {
    const { id, props = {} } = component;

    return {
        id,
        type: "image",
        src: props.src,
        width: props.width,
        height: props.height,
        radius: props.radius,
        visible: props.visible ?? true
    };
}

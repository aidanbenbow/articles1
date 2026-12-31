export function compileKeyboard(component) {
    const { id, props = {} } = component;

    return {
        id,
        type: "keyboard",
        layout: props.layout ?? "text",
        visible: props.visible ?? true,
        width: props.width,
        height: props.height,
        keySize: props.keySize,
        gap: props.gap,
        owner: props.owner
    };
}
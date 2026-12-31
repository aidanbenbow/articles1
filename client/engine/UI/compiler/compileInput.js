export function compileInput(component) {
    const { id, props = {} } = component;

    return {
        id,
        type: "input",
        value: props.value ?? "",
        placeholder: props.placeholder ?? "Enter text...",
        inputType: props.inputType ?? "text",
        stateKey: props.stateKey,
        action: props.action ?? "focusInput",
        width: props.width,
        height: props.height,
        padding: props.padding,
        color: props.color,
        disabled: props.disabled ?? false,
        visible: props.visible ?? true,
        x: props.x,
        worldY: props.y ?? props.worldY,
        owner: props.owner,
        keyboardMode: props.keyboardMode ?? "native",
    };
}
export function compileDivider(component) {
    const { id, props = {} } = component;

    return {
        id,
        type: "divider",
        color: props.color ?? "#444",
        thickness: props.thickness ?? 1,
        margin: props.margin ?? 12,
        height: props.height,
        visible: props.visible ?? true
    };
}
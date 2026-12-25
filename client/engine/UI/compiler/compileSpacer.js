
export function compileSpacer(component) {
    const { id, props = {} } = component;

    const flexValue =
    typeof props.flex === "number" ||
    (typeof props.flex === "string" && props.flex.trim() !== "")
        ? Number(props.flex)
        : 0;

const flex =
    Number.isFinite(flexValue) && flexValue > 0
        ? flexValue
        : 0;

    return {
        id,
        type: "spacer",
        width: props.width,
        height: props.height,
        flex,
        visible: props.visible ?? true
    };
}

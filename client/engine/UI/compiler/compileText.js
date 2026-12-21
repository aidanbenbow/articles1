export function compileText(component) {
    const { id, props } = component;

    return {
        id,
        type: "text",

        ...props
    };
}
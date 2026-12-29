export function compileText(component, context = {}) {
    const { id, props = {} } = component;

    return {
        id,
        type: "text",

        // Content
        value: props.value ?? "",

        // Typography
        typography: props.typography ?? "body",

        // Appearance
        color: props.color,

        // Dimensions
        width: props.width,
        height: props.height,
        maxReadableWidth: props.maxReadableWidth,

        // Spacing
        padding: props.padding,
        lineHeight: props.lineHeight,
        paragraphGap: props.paragraphGap,

        // Position
        x: props.x,
       worldY: props.y ?? props.worldY,

        // Metadata
        owner: props.owner,
        kind: props.kind,
        sectionType: props.sectionType,
        visible: props.visible ?? true
    };
}
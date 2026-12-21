export function compileButton(component) {
    const { id, props } = component;
    const result = {
    id,
    type: "button",
    text: props.text,
    action: props.action,
    width: props.width
};

console.log("COMPILED BUTTON:", result);

return result;

    // return {
    //     id,
    //     type: "button",

    //     text: props.text,
    //     action: props.action,

    //     width: props.width,
    //     height: props.height,
    //     typography: props.typography,
    //     disabled: props.disabled,
    //     kind: props.kind,
    //     owner: props.owner,

    //     visible: props.visible
    // };
}
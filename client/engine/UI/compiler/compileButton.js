export function compileButton(component) {
    const { id, props={} } = component;
   const result = {
        id,
        type: "button",
        text: props.text,
        action: props.action,
        width: props.width,
        height: props.height,
        typography: props.typography,
        disabled: props.disabled,
        kind: props.kind,
        owner: props.owner,
        visible: props.visible ?? true,
        completed: props.completed,
        x: props.x,
        worldY: props.y ?? props.worldY,
        metadata: props.metadata,
        // articleId: props.articleId,
        // articleData: props.articleData,
        // sectionId: props.sectionId,
        // itemIndex: props.itemIndex,
        // direction: props.direction,
        // category: props.category
    };

   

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

    //     visible: props.visible,

    //     completed: props.completed,
    //     x: props.x,
    //     articleId: props.articleId,
    //     articleData: props.articleData,
    //     sectionId: props.sectionId,
    //     itemIndex: props.itemIndex,
    //     direction: props.direction,
    //     category: props.category
    // };
}
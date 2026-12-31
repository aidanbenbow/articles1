
import { getScreenPosition } from "../modules/renderUtils.js";

export function renderKeyboard(ctx, node, viewport) {
    const rect = getScreenPosition(node, viewport);

    ctx.save();

    ctx.fillStyle = "#d5d9e0";
    ctx.fillRect(rect.x, rect.y, node.width, node.height);

    ctx.restore();
}

export function renderKeyboardKey(ctx, node, viewport) {
    const rect = getScreenPosition(node, viewport);

    ctx.save();

    ctx.fillStyle =
        node.keyAction === "done" ? "#3978d5" :
        node.keyAction === "backspace" ||
        node.keyAction === "shift" ||
        node.keyAction === "mode" ? "#aeb7c5" :
        "#ffffff";

    ctx.strokeStyle = "#a0a8b4";
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.roundRect(rect.x, rect.y, node.width, node.height, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle =
        node.keyAction === "done" ? "#ffffff" : "#202833";

    ctx.font = "16px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText(
        node.text,
        rect.x + node.width / 2,
        rect.y + node.height / 2
    );

    ctx.restore();
}

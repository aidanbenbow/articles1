
import { createBaseNode } from "../nodeFactories/baseNode.js";
import { resolveValue } from "./resolveValue.js";

export function buildKeyboardNode(config, context) {
    const interaction = context.engine.context
    .getInteractionManager()
    .getInteractionState();

if (!interaction?.keyboardVisible) {
    return null;
}
    const width =
        resolveValue(config.width, context) ??
        context.contentWidth;

    const height =
        resolveValue(config.height, context) ?? 190;

    const x = context.contentX ?? context.metrics.padding;
    const worldY =
    context.engine.context.getScroll() +
    context.metrics.screenHeight -
    height;

const gap = config.gap ?? 4;
const keyHeight = config.keySize ?? 28;

    const rows = [
        ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
        ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
        [
            { label: "⇧", action: "shift", units: 1.5 },
            ..."zxcvbnm",
            { label: "⌫", action: "backspace", units: 1.5 }
        ],
        [
            { label: "123", action: "mode", units: 1.5 },
            { label: "@", value: "@", units: 1 },
            { label: "Space", action: "space", units: 4 },
            { label: ".", value: ".", units: 1 },
            { label: "Done", action: "done", units: 1.5 }
        ]
    ];

    const node = createBaseNode({
        id: config.id,
        owner: config.owner ?? context.owner,
        type: "keyboard",
        kind: "keyboard",
        x,
        worldY,
        width,
        height,
        interactive: false,
        layout: config.layout ?? "text",
        keys: [],
        children: []
    });

    const unitWidth = (width - gap * 9) / 10;

    rows.forEach((row, rowIndex) => {
        const units = row.reduce(
            (total, key) =>
                total + (typeof key === "string" ? 1 : key.units ?? 1),
            0
        );

        const rowWidth = units * unitWidth + (row.length - 1) * gap;
        let cursorX = x + (width - rowWidth) / 2;

        row.forEach((item, keyIndex) => {
            const key = typeof item === "string"
                ? { label: item, value: item }
                : item;

            const keyWidth = unitWidth * (key.units ?? 1);

            const keyNode = createBaseNode({
                id: `${config.id}-key-${rowIndex}-${keyIndex}`,
                type: "keyboardKey",
                kind: "keyboardKey",
                x: cursorX,
                worldY: worldY + gap + rowIndex * (keyHeight + gap),
                width: keyWidth,
                height: keyHeight,
                interactive: true,
                text: key.label,
                value: key.value ?? null,
                keyAction: key.action ?? "character"
            });

            node.keys.push(keyNode);
            node.children.push(keyNode);

            cursorX += keyWidth + gap;
        });
    });

    return {
        node,
       currentY: context.currentY
    };
}

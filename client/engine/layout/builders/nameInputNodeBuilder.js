

import { createNameInputNode } from "../nodeFactories/inputNode.js";
import { resolveValue } from "./resolveValue.js";

export function buildNameInputNode(config, context) {
    const {  
        metrics,
        owner,
        currentY,
        contentX,
        contentWidth
    } = context;

    const resolve = (value, fallback = null) =>
        resolveValue(value, context) ?? fallback;
const type = config.type ?? "nameInput";
    const interaction =
    context.engine.context
        .getInteractionManager()
        .getInteractionState();

    const stateKeys = {
        nameInput: "playerName",
        emailInput: "email",
        passwordInput: "password",
        confirmationCodeInput: "confirmationCode"
    };

    const stateKey = config.stateKey ?? stateKeys[type];
const value = stateKey
    ? interaction?.[stateKey] ?? config.value ?? ""
    : resolve(config.value, "");

    const defaultPlaceholders = {
        nameInput: "Enter your name...",
        emailInput: "Enter your email...",
        passwordInput: "Enter your password...",
        confirmationCodeInput: "Enter verification code...",
        input: "Enter text..."
    };

    const placeholder = resolve(
        config.placeholder,
        defaultPlaceholders[type] ?? "Enter text..."
    );
const inputLayout = metrics.nameInput;
const width = resolve( config.width, Math.min(inputLayout.width, contentWidth ?? metrics.contentWidth));
    const height = resolve(config.height, inputLayout.height);
    const x = resolve(config.x, contentX ?? metrics.padding);
    const worldY = resolve(config.worldY, currentY);
    const node = createNameInputNode({
        id: config.id,
        owner: config.owner ?? owner,

        surveyId: resolve(config.surveyId),
        sectionId: resolve(config.sectionId),
        x,
        worldY,
        width,
        height,
        color: resolve(config.color, "#ffffff"),

        inputType: config.inputType ?? "text",
stateKey,
keyboardMode: config.keyboardMode ?? "native",
        text: type === "passwordInput"
            ? "•".repeat(value.length)
            : value || placeholder,
        value,
        placeholder,

       padding: resolve(config.padding, inputLayout.padding),

        action: config.action ?? "focusInput",
type,
        kind: type,
        disabled: resolve(config.disabled, false)
    });


    return {
        node,
        currentY: node.worldY + node.height + metrics.padding
    };
}

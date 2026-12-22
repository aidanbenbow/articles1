import { calculateTextLayout } from "../../draw/textLayout.js"

export function resolveTextHeight(config, context) {
    if (config.height != null) {
        return config.height;
    }

    return calculateTextLayout(
        config,
        context,
        config.width
    ).height;
}

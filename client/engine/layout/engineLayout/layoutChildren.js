

import { buildHorizontalLayout } from "./buildHorizontalLayout.js";
import { buildVerticalLayout } from "./buildVerticalLayout.js";
import { buildGridLayout } from "./buildGridLayout.js";

export function layoutChildren({
    children = [],
    layout = {},
    context,
    parent
}) {
    const type =
        typeof layout === "string"
            ? layout
            : layout.type ?? "vertical";

    const options = {
        children,
        layout: typeof layout === "string" ? {} : layout,
        context,
        parent
    };

    switch (type) {
        case "horizontal":
            return buildHorizontalLayout(options);

        case "grid":
            return buildGridLayout(options);

        case "vertical":
        default:
            return buildVerticalLayout(options);
    }
}

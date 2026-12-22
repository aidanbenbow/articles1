import { layoutChildren } from "../engineLayout/layoutChildren.js";

export function buildLayoutGroup(config, context) {
  return layoutChildren({
    children: config.children ?? [],
    layout: config.layout ?? "vertical",
    context,
    parent: context.parent
  });
}

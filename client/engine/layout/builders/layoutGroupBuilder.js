import { layoutChildren } from "../engineLayout/layoutChildren.js";
import { resolveValue } from "./resolveValue.js";

export function buildLayoutGroup(config, context) {
  const width =
    resolveValue(config.width, context) ??
    context.contentWidth;

  return layoutChildren({
    children: config.children ?? [],
    layout: config.layout ?? "vertical",
    context: {
      ...context,
      contentWidth: width
    },
    parent: context.parent
  });
}
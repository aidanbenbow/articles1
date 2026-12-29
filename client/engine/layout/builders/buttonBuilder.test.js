import test from "node:test";
import assert from "node:assert/strict";

import { buildButtonNode } from "./buttonBuilder.js";

function runButton(config, overrides = {}) {
    return buildButtonNode(config, {
        currentY: 0,
        contentX: 0,
        contentWidth: 200,
        owner: null,
        index: 3,
        direction: "vertical",
        section: { id: "section-default" },
        metrics: {
            padding: 0,
            button: {
                width: 120,
                height: 40
            },
            buttonStyles: {
                default: { background: "#cccccc" },
                disabled: { background: "#999999" },
                completed: { background: "#00aa00" }
            }
        },
        ...overrides
    });
}

test("button builder maps metadata to button node properties", () => {
    const result = runButton({
        id: "article-button",
        text: "Open article",
        action: "openArticle",
        metadata: {
            articleId: "article-1",
            articleData: { title: "Example" },
            sectionId: "section-2",
            itemIndex: 7,
            direction: "horizontal",
            category: "news"
        }
    });

    const node = result.node;

    assert.equal(node.articleId, "article-1");
    assert.deepEqual(node.articleData, { title: "Example" });
    assert.equal(node.sectionId, "section-2");
    assert.equal(node.itemIndex, 7);
    assert.equal(node.direction, "horizontal");
    assert.equal(node.category, "news");
});

test("button builder retains context defaults when metadata omits fields", () => {
    const result = runButton({
        id: "default-button",
        text: "Continue",
        metadata: {}
    });

    assert.equal(result.node.sectionId, "section-default");
    assert.equal(result.node.itemIndex, 3);
    assert.equal(result.node.direction, "vertical");
});

test("button builder still accepts legacy top-level fields", () => {
    const result = runButton({
        id: "legacy-button",
        articleId: "legacy-article",
        sectionId: "legacy-section",
        itemIndex: 5,
        direction: "horizontal",
        category: "feature"
    });

    assert.equal(result.node.articleId, "legacy-article");
    assert.equal(result.node.sectionId, "legacy-section");
    assert.equal(result.node.itemIndex, 5);
    assert.equal(result.node.direction, "horizontal");
    assert.equal(result.node.category, "feature");
});
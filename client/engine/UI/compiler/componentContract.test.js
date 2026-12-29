
import test from "node:test";
import assert from "node:assert/strict";

import { UI } from "../UI.js";
import { compileComponent } from "./compileComponent.js";

test("UI components preserve their public component structure", () => {
    const component = UI.text({
        id: "welcome",
        value: "Welcome",
        color: "#ffffff"
    });

    assert.deepEqual(component, {
        __uiComponent: true,
        type: "text",
        id: "welcome",
        props: {
            value: "Welcome",
            color: "#ffffff"
        },
        children: []
    });
});

test("container components preserve nested children", () => {
    const child = UI.text({ value: "Child" });

    const parent = UI.column({
        id: "parent",
        children: [child]
    });

    assert.equal(parent.children.length, 1);
    assert.equal(parent.children[0], child);
});

test("compiled components preserve their id", () => {
    const result = compileComponent(
        UI.text({
            id: "identified",
            value: "Hello"
        })
    );

    assert.equal(result.id, "identified");
});

test("compiled components default visible to true", () => {
    const components = [
        UI.card(),
        UI.row(),
        UI.column(),
        UI.grid(),
        UI.text({ value: "Hello" }),
        UI.button({ text: "Continue" }),
        UI.spacer(),
        UI.divider()
    ];

    for (const component of components) {
        const result = compileComponent(component);

        assert.equal(
            result.visible,
            true,
            `${component.type} should default to visible`
        );
    }
});

test("compiled components preserve explicit visibility", () => {
    const result = compileComponent(
        UI.text({
            value: "Hidden",
            visible: false
        })
    );

    assert.equal(result.visible, false);
});

test("public y is translated to internal worldY", () => {
    const result = compileComponent(
        UI.card({
            y: 120
        })
    );

    assert.equal(result.worldY, 120);
    assert.equal(result.y, undefined);
});

test("public x is preserved as the internal x position", () => {
    const result = compileComponent(
        UI.card({
            x: 40
        })
    );

    assert.equal(result.x, 40);
});

test("component metadata is preserved without flattening", () => {
    const metadata = {
        articleId: "article-1",
        sectionId: "section-2",
        itemIndex: 3
    };

    const result = compileComponent(
        UI.button({
            text: "Open article",
            action: "openArticle",
            metadata
        })
    );

    assert.deepEqual(result.metadata, metadata);

    assert.equal(result.articleId, undefined);
    assert.equal(result.sectionId, undefined);
    assert.equal(result.itemIndex, undefined);
});

test("nested UI components are recursively compiled", () => {
    const result = compileComponent(
        UI.column({
            children: [
                UI.text({ value: "First" }),
                UI.row({
                    children: [
                        UI.button({ text: "Continue" })
                    ]
                })
            ]
        })
    );

    assert.equal(result.children[0].type, "text");
    assert.equal(result.children[1].type, "layoutGroup");
    assert.equal(
        result.children[1].children[0].type,
        "button"
    );

    assert.equal(result.children[0].__uiComponent, undefined);
});
test("public y maps to worldY for positioned components", () => {
    const components = [
        UI.card({ y: 120 }),
        UI.text({ y: 120 }),
        UI.button({ y: 120 })
    ];

    for (const component of components) {
        const result = compileComponent(component);

        assert.equal(result.worldY, 120);
        assert.equal(result.y, undefined);
    }
});
test("legacy worldY remains accepted during the transition", () => {
    const result = compileComponent(
        UI.card({ worldY: 80 })
    );

    assert.equal(result.worldY, 80);
});
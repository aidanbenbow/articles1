import test from "node:test";
import assert from "node:assert/strict";

import { UI } from "../UI.js";
import { compileComponent } from "./compileComponent.js";

test("row compiles to a horizontal layout group", () => {
    const result = compileComponent(
        UI.row({
            gap: 8,
            rowGap: 12,
            columnGap: 16,
            wrap: true
        })
    );

    assert.equal(result.type, "layoutGroup");
    assert.deepEqual(result.layout, {
        type: "horizontal",
        gap: 8,
        rowGap: 12,
        columnGap: 16,
        columns: undefined,
        wrap: true
    });
});

test("column compiles to a vertical layout group", () => {
    const result = compileComponent(
        UI.column({
            gap: 10
        })
    );

    assert.equal(result.type, "layoutGroup");
    assert.equal(result.layout.type, "vertical");
    assert.equal(result.layout.gap, 10);
});

test("layout groups preserve their children", () => {
    const child = UI.text({ value: "Hello" });

    const result = compileComponent(
        UI.row({
            children: [child]
        })
    );

    assert.equal(result.children.length, 1);
    assert.equal(result.children[0].type, "text");
});

test("layout groups default to visible", () => {
    const result = compileComponent(UI.column());

    assert.equal(result.visible, true);
});

test("layout groups preserve explicit visibility", () => {
    const result = compileComponent(
        UI.row({ visible: false })
    );

    assert.equal(result.visible, false);
});
import { test } from "node:test";
import assert from "node:assert/strict";
import { UI } from "../UI.js";
import { compileComponent } from "./compileComponent.js";

test("compiles a horizontal scroll with its children", () => {
    const component = UI.horizontalScroll({
        id: "topics",
        height: 220,
        gap: 12,
        children: [
            {
                id: "topic-one",
                type: "card",
                width: 260
            }
        ]
    });

    const result = compileComponent(component);

    assert.equal(result.type, "horizontalScroll");
    assert.equal(result.id, "topics");
    assert.equal(result.height, 220);
    assert.equal(result.gap, 12);
    assert.equal(result.children.length, 1);
});
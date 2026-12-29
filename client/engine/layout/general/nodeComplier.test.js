import test from "node:test";
import assert from "node:assert/strict";

import { compileNode } from "./nodeComplier.js";

test("compileNode builds an image node", () => {
    const result = compileNode(
        {
            id: "hero",
            type: "image",
            src: "/images/hero.jpg",
            width: 200,
            height: 120,
            radius: 12
        },
        {
            currentY: 100,
            contentX: 20,
            contentWidth: 320,
            owner: "test-owner"
        }
    );

    assert.equal(result.nodes.length, 1);
    assert.equal(result.nodes[0].type, "image");
    assert.equal(result.nodes[0].src, "/images/hero.jpg");
    assert.equal(result.nodes[0].width, 200);
    assert.equal(result.nodes[0].height, 120);
    assert.equal(result.nodes[0].radius, 12);
    assert.equal(result.currentY, 220);
});
test("compileNode skips an invisible layout group", () => {
    const result = compileNode(
        {
            id: "hidden-group",
            type: "layoutGroup",
            visible: false,
            layout: { type: "vertical", gap: 0 },
            children: [
                { type: "spacer", width: 50, height: 20 }
            ]
        },
        {
            currentY: 0,
            contentX: 0,
            contentWidth: 200,
            metrics: { gap: 0 },
            parent: null
        }
    );

    assert.equal(result, null);
});
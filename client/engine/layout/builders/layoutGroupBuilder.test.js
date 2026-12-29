import test from "node:test";
import assert from "node:assert/strict";

import { buildLayoutGroup } from "./layoutGroupBuilder.js";

test("layout group constrains horizontal children to its configured width", () => {
    const result = buildLayoutGroup(
        {
            width: 120,
            layout: { type: "horizontal", gap: 0, wrap: true },
            children: [
                { type: "spacer", id: "first", width: 80, height: 10 },
                { type: "spacer", id: "second", width: 80, height: 10 }
            ]
        },
        {
            contentX: 10,
            contentWidth: 200,
            currentY: 0,
            metrics: { gap: 0 },
            parent: null
        }
    );

    assert.equal(result.nodes[0].x, 10);
assert.equal(result.nodes[1].x, 10);
assert.equal(result.nodes[0].worldY, 0);
assert.equal(result.nodes[1].worldY, 10);
});
test("layout group inherits parent width when width is omitted", () => {
    const result = buildLayoutGroup(
        {
            layout: { type: "horizontal", gap: 0, wrap: true },
            children: [
                { type: "spacer", id: "first", width: 80, height: 10 },
                { type: "spacer", id: "second", width: 80, height: 10 }
            ]
        },
        {
            contentX: 10,
            contentWidth: 200,
            currentY: 0,
            metrics: { gap: 0 },
            parent: null
        }
    );

    assert.equal(result.nodes.length, 2);
    assert.equal(result.nodes[0].worldY, 0);
    assert.equal(result.nodes[1].worldY, 0);
});
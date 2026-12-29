import test from "node:test";
import assert from "node:assert/strict";
import { buildHorizontalLayout } from "../engineLayout/buildHorizontalLayout.js";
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
test("flexBasis controls a layout group's preferred width in a row", () => {
    const result = buildHorizontalLayout({
        children: [
            {
                type: "layoutGroup",
                flexBasis: 80,
                layout: { type: "vertical", gap: 0 },
                children: []
            },
            {
                type: "spacer",
                width: 40,
                height: 10
            }
        ],
        layout: { gap: 0 },
        context: {
            contentX: 10,
            contentWidth: 200,
            currentY: 0,
            metrics: { gap: 0 },
            parent: null
        },
        parent: null
    });

    assert.equal(result.nodes.length, 1);
    assert.equal(result.nodes[0].x, 90);
});
test("explicit width takes precedence over flexBasis in a row", () => {
    const result = buildHorizontalLayout({
        children: [
            {
                type: "layoutGroup",
                width: 120,
                flexBasis: 80,
                layout: { type: "vertical", gap: 0 },
                children: []
            },
            {
                type: "spacer",
                width: 40,
                height: 10
            }
        ],
        layout: { gap: 0 },
        context: {
            contentX: 10,
            contentWidth: 200,
            currentY: 0,
            metrics: { gap: 0 },
            parent: null
        },
        parent: null
    });

    assert.equal(result.nodes.length, 1);
    assert.equal(result.nodes[0].x, 130);
});
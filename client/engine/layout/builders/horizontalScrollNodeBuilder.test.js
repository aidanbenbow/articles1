
import test from "node:test";
import assert from "node:assert/strict";
import { buildHorizontalScrollNode } from "./horizontalScrollNodeBuilder.js";

const context = {
    contentX: 10,
    contentWidth: 300,
    currentY: 20,
    owner: null,
    metrics: {
        padding: 10,
        gap: 12
    },
    parent: null
};

test("horizontal scroll creates a fixed-size viewport", () => {
    const result = buildHorizontalScrollNode(
        {
            width: 200,
            height: 100,
            children: [
                { type: "spacer", id: "first", width: 120, height: 60 },
                { type: "spacer", id: "second", width: 120, height: 60 }
            ]
        },
        context
    );

    assert.equal(result.node.width, 200);
    assert.equal(result.node.height, 100);
    assert.equal(result.node.x, 10);
    assert.equal(result.node.worldY, 20);
});

test("horizontal scroll lays children in one row and records total content width", () => {
    const result = buildHorizontalScrollNode(
        {
            width: 200,
            height: 100,
            gap: 10,
            children: [
                { type: "spacer", id: "first", width: 120, height: 60 },
                { type: "spacer", id: "second", width: 120, height: 60 }
            ]
        },
        context
    );

    const [first, second] = result.node.children;

    assert.equal(first.x, 10);
    assert.equal(second.x, 140);
    assert.equal(first.worldY, 20);
    assert.equal(second.worldY, 20);
    assert.equal(result.node.contentWidth, 250);
});

test("horizontal scroll uses flexBasis when child width is omitted", () => {
    const result = buildHorizontalScrollNode(
        {
            width: 200,
            height: 100,
            children: [
                { type: "spacer", id: "first", flexBasis: 150, height: 60 }
            ]
        },
        context
    );

    assert.equal(result.node.children[0].width, 150);
});

test("horizontal scroll requires a positive height", () => {
    assert.throws(
        () => buildHorizontalScrollNode(
            { width: 200, children: [] },
            context
        ),
        /requires a positive height/
    );
});

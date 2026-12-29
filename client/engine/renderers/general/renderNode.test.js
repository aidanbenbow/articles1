
import test from "node:test";
import assert from "node:assert/strict";

import { renderNode } from "./renderNode.js";
import { nodeRenderers } from "./nodeRenderers.js";

function createMockContext() {
    const calls = [];
    let saveDepth = 0;

    return {
        calls,

        save() {
            saveDepth++;
            calls.push({ type: "save" });
        },

        restore() {
            saveDepth--;
            calls.push({ type: "restore" });
        },

        beginPath() {
            calls.push({ type: "beginPath" });
        },

        roundRect(x, y, width, height, radius) {
            calls.push({
                type: "roundRect",
                x,
                y,
                width,
                height,
                radius
            });
        },

        clip() {
            calls.push({ type: "clip" });
        },

        get saveDepth() {
            return saveDepth;
        }
    };
}

const viewport = { y: 0 };
const context = {};

test("card clips children to its own boundaries", () => {
    const originalCard = nodeRenderers.card;
    nodeRenderers.card = () => {};

    try {
        const ctx = createMockContext();

        renderNode(ctx, {
            id: "card",
            type: "card",
            x: 20,
            worldY: 30,
            width: 200,
            height: 100,
            children: []
        }, viewport, context);

        const clipRect = ctx.calls.find(
            call => call.type === "roundRect"
        );

        assert.deepEqual(clipRect, {
            type: "roundRect",
            x: 20,
            y: 30,
            width: 200,
            height: 100,
            radius: 12
        });

        assert.equal(
            ctx.calls.filter(call => call.type === "clip").length,
            1
        );

        assert.equal(ctx.saveDepth, 0);
    } finally {
        nodeRenderers.card = originalCard;
    }
});

test("nested cards create independent clipping boundaries", () => {
    const originalCard = nodeRenderers.card;
    nodeRenderers.card = () => {};

    try {
        const ctx = createMockContext();

        const outerCard = {
            type: "card",
            x: 10,
            worldY: 20,
            width: 300,
            height: 200,
            children: [
                {
                    type: "card",
                    x: 30,
                    worldY: 40,
                    width: 400,
                    height: 150,
                    children: []
                }
            ]
        };

        renderNode(ctx, outerCard, viewport, context);

        const clipRects = ctx.calls.filter(
            call => call.type === "roundRect"
        );

        assert.equal(clipRects.length, 2);

        assert.deepEqual(
            clipRects.map(({ x, y, width, height }) => ({
                x, y, width, height
            })),
            [
                { x: 10, y: 20, width: 300, height: 200 },
                { x: 30, y: 40, width: 400, height: 150 }
            ]
        );

        assert.equal(
            ctx.calls.filter(call => call.type === "clip").length,
            2
        );

        assert.equal(ctx.saveDepth, 0);
    } finally {
        nodeRenderers.card = originalCard;
    }
});

test("canvas state is restored when a child renderer throws", () => {
    const originalCard = nodeRenderers.card;
    const originalTestChild = nodeRenderers.testChild;

    nodeRenderers.card = () => {};
    nodeRenderers.testChild = () => {
        throw new Error("Test rendering error");
    };

    try {
        const ctx = createMockContext();

        assert.throws(() => {
            renderNode(ctx, {
                type: "card",
                x: 10,
                worldY: 20,
                width: 200,
                height: 100,
                children: [
                    { type: "testChild" }
                ]
            }, viewport, context);
        }, /Test rendering error/);

        assert.equal(ctx.saveDepth, 0);

        assert.equal(
            ctx.calls.filter(call => call.type === "save").length,
            1
        );

        assert.equal(
            ctx.calls.filter(call => call.type === "restore").length,
            1
        );
    } finally {
        nodeRenderers.card = originalCard;

        if (originalTestChild === undefined) {
            delete nodeRenderers.testChild;
        } else {
            nodeRenderers.testChild = originalTestChild;
        }
    }
});

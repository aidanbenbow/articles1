
import test from "node:test";
import assert from "node:assert/strict";

import { buildVerticalLayout } from "./buildVerticalLayout.js";
import { compileSpacer } from "../../UI/compiler/compileSpacer.js";

function spacer(id, props = {}) {
    return compileSpacer({ id, props });
}

function runLayout(children, options = {}) {
    const {
        availableHeight,
        gap = 0,
        y = 0
    } = options;

    return buildVerticalLayout({
        children,
        layout: { gap },
        context: {
            contentX: 0,
            contentWidth: 200,
            currentY: y,
            availableHeight,
            metrics: {
                padding: 0,
                button: { height: 48 }
            }
        },
        parent: null
    });
}

test("unconstrained vertical layout does not stretch flex spacers", () => {
    const result = runLayout([
        spacer("flex", { flex: 1 })
    ]);

    assert.equal(result.nodes[0].height, 0);
});

test("one flexible spacer fills available height", () => {
    const result = runLayout([
        spacer("flex", { flex: 1 })
    ], {
        availableHeight: 200
    });

    assert.equal(result.nodes[0].height, 200);
});

test("equal flex spacers share available height", () => {
    const result = runLayout([
        spacer("first", { flex: 1 }),
        spacer("second", { flex: 1 })
    ], {
        availableHeight: 200
    });

    assert.deepEqual(
        result.nodes.map(node => node.height),
        [100, 100]
    );
});

test("flex spacers distribute remaining height proportionally", () => {
    const result = runLayout([
        spacer("first", { flex: 1 }),
        spacer("fixed", { height: 20 }),
        spacer("second", { flex: 2 })
    ], {
        availableHeight: 200
    });

    assert.deepEqual(
        result.nodes.map(node => node.height),
        [60, 20, 120]
    );
});

test("fixed-height spacers retain their configured heights", () => {
    const result = runLayout([
        spacer("fixed", { height: 50 }),
        spacer("flex", { flex: 1 })
    ], {
        availableHeight: 200
    });

    assert.deepEqual(
        result.nodes.map(node => node.height),
        [50, 150]
    );
});

test("invisible children do not consume available height", () => {
    const result = runLayout([
        spacer("hidden", { flex: 1, visible: false }),
        spacer("visible", { flex: 1 })
    ], {
        availableHeight: 200
    });

    assert.equal(result.nodes.length, 1);
    assert.equal(result.nodes[0].height, 200);
});

test("flex distribution accounts for vertical gaps", () => {
    const result = runLayout([
        spacer("first", { flex: 1 }),
        spacer("second", { flex: 1 })
    ], {
        availableHeight: 200,
        gap: 20
    });

    assert.deepEqual(
        result.nodes.map(node => node.height),
        [90, 90]
    );

    assert.equal(result.currentY, 200);
});
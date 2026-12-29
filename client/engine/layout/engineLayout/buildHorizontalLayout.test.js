
import test from "node:test";
import assert from "node:assert/strict";

import { buildHorizontalLayout } from "./buildHorizontalLayout.js";
import { compileSpacer } from "../../UI/compiler/compileSpacer.js";

// Create spacers using the actual UI compiler.
function spacer(id, props = {}) {
    return compileSpacer({ id, props });
}

// Run the actual horizontal layout engine.
function runLayout(children, options = {}) {
    const {
        width = 200,
        gap = 8,
        rowGap = 8,
        columnGap,
        wrap = false,
        x = 0,
        y = 0
    } = options;

    return buildHorizontalLayout({
        children,
        layout: { gap, rowGap,columnGap, wrap },
        context: {
            contentX: x,
            contentWidth: width,
            currentY: y,
            metrics: {
                gap,
                padding: 0
            }
        },
        parent: null
    });
}

function closeTo(actual, expected, message) {
    assert.ok(
        Math.abs(actual - expected) < 0.001,
        `${message}: expected ${expected}, received ${actual}`
    );
}

test("fixed-width spacer preserves its width", () => {
    const result = runLayout([
        spacer("fixed", { width: 40 })
    ]);

    assert.equal(result.nodes[0].width, 40);
});

test("single flexible spacer fills remaining space", () => {
    const result = runLayout([
        spacer("left", { width: 40 }),
        spacer("flex", { flex: 1 }),
        spacer("right", { width: 60 })
    ]);

    assert.deepEqual(
        result.nodes.map(node => node.width),
        [40, 84, 60]
    );
});

test("equal flex weights receive equal widths", () => {
    const result = runLayout([
        spacer("first", { flex: 1 }),
        spacer("fixed", { width: 20 }),
        spacer("second", { flex: 1 })
    ]);

    closeTo(result.nodes[0].width, 82, "First spacer");
    closeTo(result.nodes[2].width, 82, "Second spacer");
});

test("flex weights distribute space proportionally", () => {
    const result = runLayout([
        spacer("first", { flex: 1 }),
        spacer("fixed", { width: 20 }),
        spacer("second", { flex: 2 })
    ]);

    closeTo(result.nodes[0].width, 164 / 3, "Flex 1");
    closeTo(result.nodes[2].width, 328 / 3, "Flex 2");
});

test("fixed and flexible spacers coexist", () => {
    const result = runLayout([
        spacer("fixed", { width: 40 }),
        spacer("flex", { flex: 1 })
    ]);

    assert.equal(result.nodes[0].width, 40);
    assert.equal(result.nodes[1].width, 152);
});

test("flex spacers distribute independently across wrapped rows", () => {
    const result = runLayout([
        spacer("flex", { flex: 1 }),
        spacer("fixed-one", { width: 60 }),
        spacer("fixed-two", { width: 60 })
    ], {
        width: 100,
        gap: 8,
        rowGap: 8,
        wrap: true
    });
    test("zero-height spacer rows return the fallback row height", () => {
    const result = runLayout([
        spacer("first", { flex: 1 }),
        spacer("second", { flex: 1 })
    ], {
        width: 200,
        wrap: false
    });

    assert.equal(result.currentY, 24);
});

    assert.equal(result.nodes.length, 3);

    assert.equal(result.nodes[0].width, 32);
    assert.equal(result.nodes[1].width, 60);
    assert.equal(result.nodes[2].width, 60);

    assert.equal(result.nodes[0].worldY, 0);
    assert.equal(result.nodes[1].worldY, 0);
    assert.equal(result.nodes[2].worldY, 32);
});
test("columnGap overrides gap between horizontal children", () => {
    const result = runLayout([
        spacer("first", { width: 40 }),
        spacer("second", { width: 40 })
    ], {
        width: 200,
        gap: 8,
        columnGap: 20
    });

    assert.equal(result.nodes[1].x, 60);
});

test("rowGap controls spacing between wrapped rows", () => {
    const result = runLayout([
        spacer("first", { width: 60 }),
        spacer("second", { width: 60 })
    ], {
        width: 100,
        gap: 8,
        rowGap: 20,
        wrap: true
    });

    assert.equal(result.nodes[1].worldY, 44);
});
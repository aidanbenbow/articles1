import test from "node:test";
import assert from "node:assert/strict";

import { buildGridLayout } from "./buildGridLayout.js";

function runLayout(children, options = {}) {
    const {
        width = 200,
        gap = 8,
        rowGap,
        columnGap,
        columns = 2,
        y = 0
    } = options;

    return buildGridLayout({
        children,
        layout: {
            gap,
            rowGap,
            columnGap,
            columns
        },
        context: {
            contentX: 0,
            contentWidth: width,
            currentY: y,
            metrics: { gap }
        },
        parent: null
    });
}



test("grid columnGap overrides gap", () => {
    const result = runLayout([
        { type: "spacer", width: 80, height: 40 },
        { type: "spacer", width: 80, height: 40 }
    ], {
        columns: 2,
        gap: 8,
        columnGap: 20,
        width: 200
    });

    assert.equal(result.nodes[1].x, 110);
});

test("grid rowGap overrides gap", () => {
    const result = runLayout([
        { type: "spacer", width: 80, height: 40 },
        { type: "spacer", width: 80, height: 40 },
        { type: "spacer", width: 80, height: 40 }
    ], {
        columns: 2,
        gap: 8,
        rowGap: 20,
        width: 200
    });

    assert.equal(result.nodes[2].worldY, 60);
});

test("grid gap is the fallback for both directions", () => {
    const result = runLayout([
        { type: "spacer", width: 80, height: 40 },
        { type: "spacer", width: 80, height: 40 },
        { type: "spacer", width: 80, height: 40 }
    ], {
        columns: 2,
        gap: 12,
        width: 200
    });

    assert.equal(result.nodes[1].x, 106);
    assert.equal(result.nodes[2].worldY, 52);
});
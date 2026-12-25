
import test from "node:test";
import assert from "node:assert/strict";

import { compileSpacer } from "./compileSpacer.js";

test("compileSpacer normalizes flex values", () => {
    const cases = [
        [1, 1],
        [2, 2],
        [0, 0],
        [-1, 0],
        ["3", 3],
        ["invalid", 0],
        [NaN, 0],
        [Infinity, 0],
        [undefined, 0],
        [null, 0]
    ];

    for (const [input, expected] of cases) {
        const result = compileSpacer({
            id: "test",
            props: { flex: input }
        });

        assert.equal(
            result.flex,
            expected,
            `Expected flex ${String(input)} to normalize to ${expected}`
        );
    }
});

test("compileSpacer preserves fixed dimensions", () => {
    const result = compileSpacer({
        id: "fixed",
        props: {
            width: 40,
            height: 20,
            flex: 0
        }
    });

    assert.equal(result.width, 40);
    assert.equal(result.height, 20);
    assert.equal(result.flex, 0);
});

test("compileSpacer preserves visibility", () => {
    const result = compileSpacer({
        id: "hidden",
        props: {
            flex: 1,
            visible: false
        }
    });

    assert.equal(result.visible, false);
    assert.equal(result.flex, 1);
});

test("compileSpacer defaults visibility to true", () => {
    const result = compileSpacer({
        id: "visible",
        props: {}
    });

    assert.equal(result.visible, true);
});

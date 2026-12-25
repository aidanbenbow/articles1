import test from "node:test";
import assert from "node:assert/strict";

import { compileSpacer } from "./compileSpacer.js";
test("compileSpacer rejects boolean flex values", () => {
    const result = compileSpacer({
        id: "boolean",
        props: { flex: true }
    });

    assert.equal(result.flex, 0);
});

test("compileSpacer rejects empty flex strings", () => {
    const result = compileSpacer({
        id: "empty",
        props: { flex: "" }
    });

    assert.equal(result.flex, 0);
});

test("compileSpacer accepts whitespace-padded numeric strings", () => {
    const result = compileSpacer({
        id: "numeric-string",
        props: { flex: " 2 " }
    });

    assert.equal(result.flex, 2);
});

test("compileSpacer handles missing props", () => {
    const result = compileSpacer({
        id: "missing"
    });

    assert.equal(result.flex, 0);
    assert.equal(result.visible, true);
});

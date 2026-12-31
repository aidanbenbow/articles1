
import test from "node:test";
import assert from "node:assert/strict";
import {
    getScreenRect,
    getScreenPosition
} from "./renderUtils.js";

test("horizontal viewport offset shifts node screen coordinates", () => {
    const node = {
        x: 150,
        worldY: 80,
        width: 100,
        height: 50
    };

    assert.deepEqual(
        getScreenPosition(node, { x: 40, y: 20 }),
        { x: 110, y: 60 }
    );

    const rect = getScreenRect(node, { x: 40, y: 20 });

    assert.deepEqual(rect, {
    x: 110,
    y: 60,
    width: 100,
    height: 50
});
});

test("vertical-only viewport keeps horizontal coordinates unchanged", () => {
    const node = {
        x: 150,
        worldY: 80,
        width: 100,
        height: 50
    };

    assert.equal(getScreenPosition(node, { y: 20 }).x, 150);
});

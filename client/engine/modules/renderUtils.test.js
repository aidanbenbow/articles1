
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
const rect = getScreenRect(node, { x: 40, y: 20 });
  assert.equal(rect.x, 110);
assert.equal(rect.y, 60);
assert.equal(rect.width, 100);
assert.equal(rect.height, 50);

    

    assert.equal(rect.x, 110);
    assert.equal(rect.y, 60);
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

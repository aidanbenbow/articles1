
import test from "node:test";
import assert from "node:assert/strict";

import { buildImageNode } from "./imageBuilder.js";

const context = {
    currentY: 120,
    contentX: 24,
    contentWidth: 320,
    owner: "test-owner"
};

test("image builder creates an image node", () => {
    const result = buildImageNode({
        id: "hero",
        src: "/images/hero.jpg",
        width: 200,
        height: 120,
        radius: 12
    }, context);

    assert.equal(result.node.type, "image");
    assert.equal(result.node.src, "/images/hero.jpg");
    assert.equal(result.node.width, 200);
    assert.equal(result.node.height, 120);
    assert.equal(result.node.radius, 12);
});

test("image builder uses the available content width by default", () => {
    const result = buildImageNode({
        src: "/images/hero.jpg",
        height: 120
    }, context);

    assert.equal(result.node.width, 320);
});

test("image builder uses the current layout position", () => {
    const result = buildImageNode({
        src: "/images/hero.jpg",
        width: 200,
        height: 120
    }, context);

    assert.equal(result.node.x, 24);
    assert.equal(result.node.worldY, 120);
});

test("image builder advances layout by the image height", () => {
    const result = buildImageNode({
        src: "/images/hero.jpg",
        width: 200,
        height: 120
    }, context);

    assert.equal(result.currentY, 240);
});

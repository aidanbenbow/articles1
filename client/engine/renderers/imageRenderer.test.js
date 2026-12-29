import test from "node:test";
import assert from "node:assert/strict";

import { renderImage } from "./imageRenderer.js";

function createContext() {
    const calls = [];

    return {
        calls,
        save() {
            calls.push("save");
        },
        restore() {
            calls.push("restore");
        },
        beginPath() {
            calls.push("beginPath");
        },
        roundRect(...args) {
            calls.push(["roundRect", ...args]);
        },
        clip() {
            calls.push("clip");
        },
        drawImage(...args) {
            calls.push(["drawImage", ...args]);
        }
    };
}

const image = {
    complete: true,
    naturalWidth: 400,
    naturalHeight: 200
};

test("renders an image using its asset and screen position", () => {
    const ctx = createContext();
    const loadedUrls = [];

    const context = {
        assetManager: {
            loadImage(url) {
                loadedUrls.push(url);
                return image;
            }
        }
    };

    renderImage(
        ctx,
        {
            type: "image",
            src: "/images/hero.jpg",
            x: 20,
            worldY: 150,
            width: 200,
            height: 100,
            radius: 12
        },
        { y: 30 },
        context
    );

    assert.deepEqual(loadedUrls, ["/images/hero.jpg"]);

    assert.deepEqual(
        ctx.calls.find(call => Array.isArray(call) && call[0] === "roundRect"),
        ["roundRect", 20, 120, 200, 100, 12]
    );

    assert.ok(
        ctx.calls.some(call =>
            Array.isArray(call) && call[0] === "drawImage"
        )
    );
});

test("does not load an image when the node is invisible", () => {
    const ctx = createContext();
    let loadCount = 0;

    renderImage(
        ctx,
        {
            visible: false,
            src: "/images/hero.jpg"
        },
        { y: 0 },
        {
            assetManager: {
                loadImage() {
                    loadCount++;
                    return image;
                }
            }
        }
    );

    assert.equal(loadCount, 0);
    assert.equal(ctx.calls.length, 0);
});

test("does not load an image when the source is missing", () => {
    const ctx = createContext();
    let loadCount = 0;

    renderImage(
        ctx,
        { type: "image" },
        { y: 0 },
        {
            assetManager: {
                loadImage() {
                    loadCount++;
                    return image;
                }
            }
        }
    );

    assert.equal(loadCount, 0);
    assert.equal(ctx.calls.length, 0);
});

test("does nothing when no asset manager is available", () => {
    const ctx = createContext();

    renderImage(
        ctx,
        {
            src: "/images/hero.jpg",
            x: 0,
            worldY: 0,
            width: 100,
            height: 100
        },
        { y: 0 },
        {}
    );

    assert.equal(ctx.calls.length, 0);
});
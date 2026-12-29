import test from "node:test";
import assert from "node:assert/strict";

import { UI } from "../UI.js";
import { compileComponent } from "./compileComponent.js";

test("UI image compiles its source and dimensions", () => {
    const result = compileComponent(
        UI.image({
            src: "/images/example.jpg",
            width: 200,
            height: 120,
            radius: 12
        })
    );

    assert.equal(result.type, "image");
    assert.equal(result.src, "/images/example.jpg");
    assert.equal(result.width, 200);
    assert.equal(result.height, 120);
    assert.equal(result.radius, 12);
});

test("UI image preserves its id", () => {
    const result = compileComponent(
        UI.image({
            id: "hero-image",
            src: "/images/hero.jpg"
        })
    );

    assert.equal(result.id, "hero-image");
});

test("UI image defaults to visible", () => {
    const result = compileComponent(
        UI.image({ src: "/images/example.jpg" })
    );

    assert.equal(result.visible, true);
});

test("UI image preserves explicit visibility", () => {
    const result = compileComponent(
        UI.image({
            src: "/images/example.jpg",
            visible: false
        })
    );

    assert.equal(result.visible, false);
});

test("UI image permits automatic dimensions", () => {
    const result = compileComponent(
        UI.image({
            src: "/images/example.jpg"
        })
    );

    assert.equal(result.width, undefined);
    assert.equal(result.height, undefined);
});
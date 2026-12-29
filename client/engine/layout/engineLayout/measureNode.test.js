import test from "node:test";
import assert from "node:assert/strict";

import { measureNode } from "./measureNode.js";
import { calculateTextLayout } from "./calculateTextLayout.js";

const context = {
    currentY: 100,
    contentX: 20,
    contentWidth: 300,
    direction: "vertical",

    metrics: {
        padding: 20,
        contentWidth: 300,

        button: {
            height: 48,
            width: 200
        },

        reading: {
            maxReadableWidth: 300,
            paragraphGap: 3
        },
         survey: {
    optionHeight: 48,
    optionGap: 12
},
dragDrop: {
    wordHeight: 30,
    wordGap: 10
}
    }
};

test("measureNode ignores invisible nodes", () => {
    const result = measureNode(
        {
            type: "spacer",
            height: 50,
            visible: false
        },
        context
    );

    assert.equal(result, null);
});

test("measureNode measures fixed-height spacers", () => {
    const result = measureNode(
        {
            type: "spacer",
            height: 60
        },
        context
    );

   assert.deepEqual(result, {
    layoutAdvance: 60,
    flex: 0
});
});

test("measureNode treats missing spacer height as zero", () => {
    const result = measureNode(
        {
            type: "spacer"
        },
        context
    );

    assert.deepEqual(result, {
    layoutAdvance: 0,
    flex: 0
});
});

test("measureNode uses configured button height", () => {
    const result = measureNode(
        {
            type: "button",
            height: 65
        },
        context
    );

    assert.deepEqual(result, {
        layoutAdvance: 65
    });
});

test("measureNode uses default button height", () => {
    const result = measureNode(
        {
            type: "button"
        },
        context
    );

    assert.deepEqual(result, {
        layoutAdvance: 48
    });
});

test("measureNode includes divider margins and thickness", () => {
    const result = measureNode(
        {
            type: "divider",
            thickness: 2,
            margin: 10
        },
        context
    );

    assert.deepEqual(result, {
        layoutAdvance: 22
    });
});
test("measureNode measures text using the text layout function", () => {
    const restoreCanvas = mockCanvas();

    try {
        const config = {
            type: "text",
            text: "This is a test paragraph.",
            typography: "body"
        };

        const textLayout = calculateTextLayout(
            config,
            context,
            context.contentWidth
        );

        const result = measureNode(config, context);

        assert.equal(
            result.layoutAdvance,
            textLayout.height + 4
        );
    } finally {
        restoreCanvas();
    }
});

export function mockCanvas() {
    const originalDocument = globalThis.document;

    globalThis.document = {
        createElement() {
            return {
                getContext() {
                    return {
                        font: "",
                        measureText(text) {
                            return {
                                width: String(text).length * 7
                            };
                        }
                    };
                }
            };
        }
    };

    return () => {
        if (originalDocument === undefined) {
            delete globalThis.document;
        } else {
            globalThis.document = originalDocument;
        }
    };
}

test("measureNode measures flexible spacer weights", () => {
    const result = measureNode(
        {
            type: "spacer",
            height: 0,
            flex: 2
        },
        context
    );

    assert.deepEqual(result, {
        layoutAdvance: 0,
        flex: 2
    });
});

test("measureNode ignores invalid spacer flex weights", () => {
    const result = measureNode(
        {
            type: "spacer",
            height: 10,
            flex: -2
        },
        context
    );

    assert.deepEqual(result, {
        layoutAdvance: 10,
        flex: 0
    });
});


test("measureNode uses default progress height and padding", () => {
    const result = measureNode(
        {
            type: "progress"
        },
        context
    );

    assert.deepEqual(result, {
        layoutAdvance: 32
    });
});

test("measureNode uses configured progress height and padding", () => {
    const result = measureNode(
        {
            type: "progress",
            height: 30
        },
        context
    );

    assert.deepEqual(result, {
        layoutAdvance: 50
    });
});

test("measureNode uses default survey option height and gap", () => {
    const result = measureNode(
        {
            type: "surveyOption"
        },
        context
    );

    assert.deepEqual(result, {
        layoutAdvance: 60
    });
});

test("measureNode uses configured survey option height", () => {
    const result = measureNode(
        {
            type: "surveyOption",
            height: 70
        },
        context
    );

    assert.deepEqual(result, {
        layoutAdvance: 82
    });
});

test("measures dragDropWord using default height and gap", () => {
    const result = measureNode(
        {
            type: "dragDropWord"
        },
        context
    );

    assert.equal(result.layoutAdvance, 40);
});

test("measures dragDropWord using configured height", () => {
    const result = measureNode(
        {
            type: "dragDropWord",
            height: 60
        },
        context
    );

    assert.equal(result.layoutAdvance, 70);
});
test("measureNode measures images using their configured height", () => {
    const result = measureNode(
        {
            type: "image",
            height: 120
        },
        context
    );

    assert.deepEqual(result, {
        layoutAdvance: 120
    });
});

test("measureNode treats missing image height as zero", () => {
    const result = measureNode(
        {
            type: "image"
        },
        context
    );

    assert.deepEqual(result, {
        layoutAdvance: 0
    });
});
test("measureNode derives image height from its natural aspect ratio", () => {
    const image = {
        complete: true,
        naturalWidth: 400,
        naturalHeight: 200
    };

    const imageContext = {
        ...context,
        engine: {
            context: {
                getAssetManager: () => ({
                    loadImage: () => image
                })
            }
        }
    };

    const result = measureNode(
        {
            type: "image",
            src: "/images/hero.jpg",
            width: 320
        },
        imageContext
    );

    assert.deepEqual(result, {
        layoutAdvance: 160
    });
});
test("measureNode uses rowGap for vertical layout groups", () => {
    const result = measureNode(
        {
            type: "layoutGroup",
            layout: {
                type: "vertical",
                gap: 8,
                rowGap: 20
            },
            children: [
                { type: "button", height: 40 },
                { type: "button", height: 40 }
            ]
        },
        context
    );

    assert.deepEqual(result, {
        layoutAdvance: 100
    });
});
test("measureNode uses rowGap when measuring auto-height cards", () => {
    const result = measureNode(
        {
            type: "card",
            padding: 20,
            layout: {
                type: "vertical",
                gap: 8,
                rowGap: 20
            },
            children: [
                { type: "button", height: 40 },
                { type: "button", height: 40 }
            ]
        },
        context
    );

    assert.deepEqual(result, {
        layoutAdvance: 140,
        flex: 0
    });
});
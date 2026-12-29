
import test from "node:test";
import assert from "node:assert/strict";

import { buildVerticalLayout } from "./buildVerticalLayout.js";
import { compileSpacer } from "../../UI/compiler/compileSpacer.js";
import { mockCanvas } from "./measureNode.test.js";

function spacer(id, props = {}) {
    return compileSpacer({ id, props });
}

function runLayout(children, options = {}) {
    const {
        availableHeight,
        gap = 0,
        rowGap,
        y = 0
    } = options;

    return buildVerticalLayout({
        children,
        layout: { gap, rowGap },
        context: {
            section: {
    id: "test-section"
},
            contentX: 0,
            contentWidth: 200,
            currentY: y,
            availableHeight,
            metrics: {
                padding: 0,
                button: { height: 48 },
                colors: {
        border: "#ccc",
        primary: "#000"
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
        },
        parent: null
    });
}

test("unconstrained vertical layout does not stretch flex spacers", () => {
    const result = runLayout([
        spacer("flex", { flex: 1 })
    ]);

    assert.equal(result.nodes[0].height, 0);
});

test("one flexible spacer fills available height", () => {
    const result = runLayout([
        spacer("flex", { flex: 1 })
    ], {
        availableHeight: 200
    });

    assert.equal(result.nodes[0].height, 200);
});

test("equal flex spacers share available height", () => {
    const result = runLayout([
        spacer("first", { flex: 1 }),
        spacer("second", { flex: 1 })
    ], {
        availableHeight: 200
    });

    assert.deepEqual(
        result.nodes.map(node => node.height),
        [100, 100]
    );
});

test("flex spacers distribute remaining height proportionally", () => {
    const result = runLayout([
        spacer("first", { flex: 1 }),
        spacer("fixed", { height: 20 }),
        spacer("second", { flex: 2 })
    ], {
        availableHeight: 200
    });

    assert.deepEqual(
        result.nodes.map(node => node.height),
        [60, 20, 120]
    );
});

test("fixed-height spacers retain their configured heights", () => {
    const result = runLayout([
        spacer("fixed", { height: 50 }),
        spacer("flex", { flex: 1 })
    ], {
        availableHeight: 200
    });

    assert.deepEqual(
        result.nodes.map(node => node.height),
        [50, 150]
    );
});

test("invisible children do not consume available height", () => {
    const result = runLayout([
        spacer("hidden", { flex: 1, visible: false }),
        spacer("visible", { flex: 1 })
    ], {
        availableHeight: 200
    });

    assert.equal(result.nodes.length, 1);
    assert.equal(result.nodes[0].height, 200);
});

test("flex distribution accounts for vertical gaps", () => {
    const result = runLayout([
        spacer("first", { flex: 1 }),
        spacer("second", { flex: 1 })
    ], {
        availableHeight: 200,
        gap: 20
    });

    assert.deepEqual(
        result.nodes.map(node => node.height),
        [90, 90]
    );

    assert.equal(result.currentY, 200);
});
test("flex spacer distributes space alongside a nested layout group", () => {
    const result = runLayout(
        [
            {
                type: "layoutGroup",
                id: "group",
                children: [
                    {
                        type: "spacer",
                        id: "inside",
                        height: 30
                    }
                ]
            },
            spacer("flex", { flex: 1 })
        ],
        { availableHeight: 200 }
    );

    assert.equal(result.nodes.length, 2);
    assert.equal(result.nodes[0].height, 30);
    assert.equal(result.nodes[1].height, 170);
    assert.equal(result.currentY, 200);
});
test("flex spacer distributes space alongside an auto-height nested card", () => {
    const result = runLayout(
        [
            {
                type: "card",
                id: "nested-card",
                padding: 10,
                card: {
    cardPadding: 10
},
                children: [
                    {
                        type: "spacer",
                        id: "card-content",
                        height: 30
                    }
                ]
            },
            spacer("flex", { flex: 1 })
        ],
        { availableHeight: 200 }
    );

    assert.equal(result.nodes.length, 2);
    assert.equal(result.nodes[0].height, 50);
    assert.equal(result.nodes[1].height, 150);
    assert.equal(result.currentY, 200);
});

test("flex spacer distributes remaining space alongside a fixed-height nested card", () => {
    const result = runLayout(
        [
            {
                type: "card",
                id: "nested-card",
                height: 80,
                padding: 10,
                children: [
                    {
                        type: "spacer",
                        id: "card-content",
                        height: 30
                    }
                ]
            },
            spacer("flex", { flex: 1 })
        ],
        { availableHeight: 200 }
    );

    assert.equal(result.nodes.length, 2);
    assert.equal(result.nodes[0].height, 80);
    assert.equal(result.nodes[1].height, 120);
    assert.equal(result.currentY, 200);
});
test("flex spacer distributes remaining space alongside progress", () => {
    const result = runLayout(
        [
            {
                type: "progress",
                id: "progress",
                height: 12
            },
            spacer("flex", { flex: 1 })
        ],
        { availableHeight: 200 }
    );

    assert.equal(result.nodes.length, 2);
    assert.equal(result.nodes[0].height, 12);
    assert.equal(result.nodes[1].height, 188);
    assert.equal(result.currentY, 200);
});
test("flex spacer distributes remaining space alongside survey option", () => {
    const result = runLayout(
        [
            {
                type: "surveyOption",
                id: "survey-option",
                height: 48
            },
            spacer("flex", { flex: 1 })
        ],
        { availableHeight: 200 }
    );

    assert.equal(result.nodes.length, 2);
    assert.equal(result.nodes[0].height, 48);
    assert.equal(result.nodes[1].height, 140);
    assert.equal(result.currentY, 200);
});
test("flex spacer distributes remaining space alongside dragDropWord", () => {
    const restoreCanvas = mockCanvas();

    try {
        const result = runLayout(
            [
                {
                    type: "dragDropWord",
                    id: "drag-word",
                    text: "example",
                    height: 30
                },
                spacer("flex", { flex: 1 })
            ],
            { availableHeight: 200 }
        );

        assert.equal(result.nodes.length, 2);
        assert.equal(result.nodes[0].height, 30);
        assert.equal(result.nodes[1].height, 160);
        assert.equal(result.currentY, 200);
    } finally {
        restoreCanvas();
    }
});

test("three flex spacers distribute available height by weight", () => {
    const result = runLayout([
        spacer("first", { flex: 1 }),
        spacer("second", { flex: 2 }),
        spacer("third", { flex: 3 })
    ], {
        availableHeight: 240
    });

    assert.deepEqual(
        result.nodes.map(node => node.height),
        [40, 80, 120]
    );

    assert.equal(result.currentY, 240);
});
test("rowGap overrides gap between vertical children", () => {
    const result = runLayout([
        spacer("first", { height: 30 }),
        spacer("second", { height: 30 })
    ], {
        gap: 8,
        rowGap: 20
    });

    assert.equal(result.nodes[0].worldY, 0);
    assert.equal(result.nodes[1].worldY, 50);
});
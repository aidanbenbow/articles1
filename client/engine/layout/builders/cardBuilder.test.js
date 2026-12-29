
import test from "node:test";
import assert from "node:assert/strict";

import { buildCardNode } from "./cardBuilder.js";

function runCard(config) {
    return buildCardNode(config, {
        currentY: 0,
        contentX: 0,
        contentWidth: 200,
        owner: null,
        metrics: {
            padding: 0,
            contentWidth: 200,
            card: {
                cardPadding: 10,
                cardSpacingY: 12
            }
        }
    });
}

test("fixed-height card distributes space between flexible spacers", () => {
    const result = runCard({
        id: "fixed-card",
        height: 200,
        padding: 10,
        children: [
            { type: "spacer", id: "first", flex: 1 },
            { type: "spacer", id: "second", flex: 1 }
        ]
    });

    assert.deepEqual(
        result.node.children.map(child => child.height),
        [90, 90]
    );

    assert.equal(result.node.height, 200);
});

test("auto-height card does not stretch flexible spacers", () => {
    const result = runCard({
        id: "auto-card",
        padding: 10,
        children: [
            { type: "spacer", id: "flex", flex: 1 }
        ]
    });

    assert.equal(result.node.children[0].height, 0);
    assert.equal(result.node.height, 20);
});
test("fixed-height card allows children to overflow its bounds", () => {
    const result = runCard({
        id: "overflow-card",
        height: 100,
        padding: 10,
        children: [
            {
                type: "spacer",
                id: "oversized-child",
                height: 150
            }
        ]
    });

    const card = result.node;
    const child = card.children[0];

    assert.equal(card.height, 100);
    assert.equal(child.height, 150);
    assert.equal(child.worldY, 10);

    // The child extends below the card's bottom edge.
    assert.ok(
        child.worldY + child.height >
        card.worldY + card.height
    );
});
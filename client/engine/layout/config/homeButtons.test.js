import test from "node:test";
import assert from "node:assert/strict";

import { HOME_LAYOUT } from "./homeButtons.js";

test("home layout renders the weekly leaderboard players", () => {
    const nodes = HOME_LAYOUT.nodes({
        appState: { user: null },
        weeklyLeaderboard: {
            weekKey: "2026-W52",
            players: [
                {
                    userId: "player-1",
                    rank: 1,
                    displayName: "Alex",
                    weeklyScore: 120
                },
                {
                    userId: "player-2",
                    rank: 2,
                    displayName: "Sam",
                    weeklyScore: 95
                }
            ]
        }
    });

    const leaderboard = nodes.find(
    node => node.id === "weekly-leaderboard"
);

    assert.ok(leaderboard);

    const column = leaderboard.children[0];

    assert.equal(column.children[1].props.value, "Week 2026-W52");
    assert.equal(column.children[2].props.value, "1. Alex — 120 points");
    assert.equal(column.children[3].props.value, "2. Sam — 95 points");
});
test("home layout shows an empty message when there are no leaderboard players", () => {
    const nodes = HOME_LAYOUT.nodes({
        appState: { user: null },
        weeklyLeaderboard: {
            weekKey: "2026-W52",
            players: []
        }
    });

    const leaderboard = nodes.find(
        node => node.id === "weekly-leaderboard"
    );

    const column = leaderboard.children[0];

    assert.equal(
        column.children[2].props.value,
        "No weekly rankings yet. Complete a lesson to appear here!"
    );
});
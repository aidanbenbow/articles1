
import { getSuggestedCategories } from "./categoryHelpers.js";
import { test } from "node:test";
import assert from "node:assert/strict";

const categories = [
    {
        category: "Cheese",
        completedLessons: 2,
        completed: false
    },
    {
        category: "Bread",
        completedLessons: 0,
        completed: false
    },
    {
        category: "Pastry",
        completedLessons: 4,
        completed: true
    },
    {
        category: "Meat",
        completedLessons: 1,
        completed: false
    },
    {
        category: "Vegetables",
        completedLessons: 0,
        completed: false
    }
];

test("suggests in-progress topics before new topics", () => {
    const result = getSuggestedCategories(categories);

    assert.deepEqual(
        result.map(category => category.category),
        ["Cheese", "Meat", "Bread"]
    );
});

test("excludes completed topics", () => {
    const result = getSuggestedCategories(categories);

    assert.ok(
        result.every(category => !category.completed)
    );
});

test("respects the requested suggestion limit", () => {
    const result = getSuggestedCategories(categories, 2);

    assert.equal(result.length, 2);
});

test("returns an empty array when there are no categories", () => {
    assert.deepEqual(getSuggestedCategories([]), []);
});

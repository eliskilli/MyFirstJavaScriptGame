import assert from "node:assert/strict";
import { test } from "node:test";
import { updateMovement } from "../src/movement.ts";

test("Die Bewegung berücksichtigt die verstrichene Zeit und die Richtung", () => {
    const obj = { x: 100, y: 200, vx: 150, vy: -100, size: 60 };
    updateMovement(obj, 0.5, 800, 600);
    assert.deepEqual(obj, { x: 175, y: 150, vx: 150, vy: -100, size: 60 });
});

test("Ohne Zeitfortschritt bleibt das Objekt stehen", () => {
    const obj = { x: 100, y: 200, vx: 150, vy: -100, size: 60 };
    const before = { ...obj };
    updateMovement(obj, 0, 800, 600);
    assert.deepEqual(obj, before);
});

for (const { edge, start, expected } of [
    { edge: "links", start: [10, 100, -20, 30], expected: [0, 130, 20, 30] },
    { edge: "rechts", start: [720, 100, 20, 30], expected: [740, 130, -20, 30] },
    { edge: "oben", start: [100, 30, 20, -30], expected: [120, 0, 20, 30] },
    { edge: "unten", start: [100, 530, 20, 30], expected: [120, 540, 20, -30] },
    { edge: "unten rechts", start: [730, 530, 20, 30], expected: [740, 540, -20, -30] },
]) {
    test(`Das Objekt prallt ${edge} ab und bleibt im Spielfeld`, () => {
        const [x, y, vx, vy] = start;
        const obj = { x, y, vx, vy, size: 60 };
        updateMovement(obj, 1, 800, 600);
        assert.deepEqual([obj.x, obj.y, obj.vx, obj.vy], expected);
    });
}

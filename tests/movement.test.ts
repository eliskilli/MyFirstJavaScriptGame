import assert from "node:assert/strict";
import { test } from "node:test";
import { updateMovement } from "../src/movement.ts";

// x und y sind die Position der linken oberen Ecke in Pixeln.
// vx und vy geben an, wie viele Pixel sich das Objekt pro Sekunde bewegt.
// Positiv bedeutet rechts oder unten, negativ bedeutet links oder oben.
// size ist die Seitenlänge des Objekts in Pixeln.

test("Das Objekt bewegt sich in einer Sekunde 10 Pixel nach rechts", () => {
    // 1. Das Objekt startet bei x = 100.
    const obj = { x: 100, y: 100, vx: 10, vy: 0, size: 60 };

    // 2. Eine Sekunde vergeht. Das Spielfeld ist 800 Pixel breit und 600 Pixel hoch.
    updateMovement(obj, 1, 800, 600);

    // 3. assert.equal vergleicht den tatsächlichen Wert mit dem erwarteten Wert.
    assert.equal(obj.x, 110); // 100 + 10 = 110
    assert.equal(obj.y, 100); // Die y-Position bleibt gleich.
});

test("In einer halben Sekunde bewegt sich das Objekt nur halb so weit", () => {
    const obj = { x: 100, y: 100, vx: 10, vy: -20, size: 60 };

    updateMovement(obj, 0.5, 800, 600);

    assert.equal(obj.x, 105); // 5 Pixel nach rechts
    assert.equal(obj.y, 90); // 10 Pixel nach oben
    assert.equal(obj.vx, 10);
    assert.equal(obj.vy, -20);
});

test("Wenn keine Zeit vergeht, bleibt die Position gleich", () => {
    const obj = { x: 100, y: 200, vx: 10, vy: 20, size: 60 };

    updateMovement(obj, 0, 800, 600);

    assert.equal(obj.x, 100);
    assert.equal(obj.y, 200);
});

test("Am linken Rand dreht das Objekt nach rechts um", () => {
    const obj = { x: 5, y: 100, vx: -10, vy: 0, size: 60 };

    updateMovement(obj, 1, 800, 600);

    assert.equal(obj.x, 0); // Das Objekt darf nicht aus dem Spielfeld fliegen.
    assert.equal(obj.vx, 10); // Aus -10 wird +10.
});

test("Am rechten Rand dreht das Objekt nach links um", () => {
    const obj = { x: 730, y: 100, vx: 10, vy: 0, size: 60 };

    updateMovement(obj, 1, 800, 600);

    assert.equal(obj.x, 740); // 800 Pixel Spielfeldbreite minus 60 Pixel Objektbreite
    assert.equal(obj.vx, -10);
});

test("Am oberen Rand dreht das Objekt nach unten um", () => {
    const obj = { x: 100, y: 10, vx: 0, vy: -10, size: 60 };

    updateMovement(obj, 1, 800, 600);

    assert.equal(obj.y, 0);
    assert.equal(obj.vy, 10);
});

test("Am unteren Rand dreht das Objekt nach oben um", () => {
    const obj = { x: 100, y: 535, vx: 0, vy: 10, size: 60 };

    updateMovement(obj, 1, 800, 600);

    assert.equal(obj.y, 540); // 600 Pixel Spielfeldhöhe minus 60 Pixel Objekthöhe
    assert.equal(obj.vy, -10);
});

test("Beim Abprallen links bewegt sich das Objekt weiter nach unten", () => {
    const obj = { x: 5, y: 100, vx: -10, vy: 20, size: 60 };

    updateMovement(obj, 1, 800, 600);

    assert.equal(obj.vx, 10); // Nur die Richtung nach links ändert sich.
    assert.equal(obj.vy, 20);
    assert.equal(obj.y, 120);
});

test("In der rechten unteren Ecke kehren sich beide Richtungen um", () => {
    const obj = { x: 735, y: 535, vx: 10, vy: 10, size: 60 };

    updateMovement(obj, 1, 800, 600);

    assert.equal(obj.x, 740);
    assert.equal(obj.y, 540);
    assert.equal(obj.vx, -10);
    assert.equal(obj.vy, -10);
});

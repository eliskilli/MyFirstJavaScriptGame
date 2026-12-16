interface MovingObject {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
}

export function updateMovement(
    obj: MovingObject,
    deltaTime: number,
    width: number,
    height: number,
): void {
    obj.x += obj.vx * deltaTime;
    obj.y += obj.vy * deltaTime;

    if (obj.x <= 0) {
        obj.x = 0;
        obj.vx = Math.abs(obj.vx);
    } else if (obj.x + obj.size >= width) {
        obj.x = width - obj.size;
        obj.vx = -Math.abs(obj.vx);
    }

    if (obj.y <= 0) {
        obj.y = 0;
        obj.vy = Math.abs(obj.vy);
    } else if (obj.y + obj.size >= height) {
        obj.y = height - obj.size;
        obj.vy = -Math.abs(obj.vy);
    }
}

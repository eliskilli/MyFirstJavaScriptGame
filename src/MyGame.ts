import { Game, GameFramework } from "./index.js";
import { updateMovement } from "./movement.js";

const WIDTH = 800;
const HEIGHT = 600;
const SPEED = 150;
const SIZE = 60;

function randomDirection(): number {
    return Math.random() < 0.5 ? -1 : 1;
}

class FlyingObject {
    x: number;
    y: number;
    vx = SPEED * randomDirection();
    vy = SPEED * randomDirection();
    size = SIZE;
    private img = new Image();
    private loaded = false;

    constructor(x: number, y: number, imgSrc: string) {
        this.x = x;
        this.y = y;
        this.img.onload = () => (this.loaded = true);
        this.img.src = imgSrc;
    }

    update(deltaTime: number): void {
        updateMovement(this, deltaTime, WIDTH, HEIGHT);
    }

    render(ctx: CanvasRenderingContext2D): void {
        if (this.loaded) {
            ctx.drawImage(this.img, this.x, this.y, this.size, this.size);
        }
    }
}

class Maier extends FlyingObject {
    constructor(x: number, y: number) {
        super(x, y, "assets/Maier.png");
    }
}

class Mathis extends FlyingObject {
    constructor(x: number, y: number) {
        super(x, y, "assets/mathis.png");
    }
}

class Hallinger extends FlyingObject {
    constructor(x: number, y: number) {
        super(x, y, "assets/Hallinger-Eduard.jpg");
    }
}

function randomX(): number {
    return Math.random() * (WIDTH - SIZE);
}

function randomY(): number {
    return Math.random() * (HEIGHT - SIZE);
}

class MyGame extends Game {
    private objects: FlyingObject[] = [];

    init(): void {
        this.objects.push(new Maier(randomX(), randomY()));
        this.objects.push(new Mathis(randomX(), randomY()));
        this.objects.push(new Hallinger(randomX(), randomY()));
    }

    update(deltaTime: number): void {
        for (const obj of this.objects) {
            obj.update(deltaTime);
        }
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.clearRect(0, 0, WIDTH, HEIGHT);
        for (const obj of this.objects) {
            obj.render(ctx);
        }
    }

    onMouseClick(x: number, y: number): void {
        this.objects.push(new Mathis(x - SIZE / 2, y - SIZE / 2));
    }
}

const game = new MyGame();
const framework = new GameFramework(game, WIDTH, HEIGHT, "canvas");
framework.start();

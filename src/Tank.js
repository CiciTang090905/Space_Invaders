import MovingObject from "./MovingObject.js";
import Missile from "./missile.js";

class Tank extends MovingObject {
    constructor(x, y, imgSRC, ctx, width = 50, height = 50) {
        super(x, y, imgSRC, ctx, width, height, 0, 0);
        this.displacement = 10;
        document.addEventListener("keydown", this.keyDownHandler.bind(this));
        document.addEventListener("keyup", this.keyUpHandler.bind(this));
    }

    getMissile() {
        return new Missile(this.x + this.width / 2 - 12.5, this.y, "./assets/missile.png", this.ctx, 25, 25);
    }

    keyDownHandler(e) {
        if (e.key === "ArrowRight") {
            this.dx = this.displacement;
        } else if (e.key === "ArrowLeft") {
            this.dx = -this.displacement;
        }
    }

    keyUpHandler(e) {
        if (e.key === "ArrowRight") {
            this.dx = 0;
        } else if (e.key === "ArrowLeft") {
            this.dx = 0;
        }
    }

    move(canvasWidth) {
        super.move();
        if (this.x < 0) {
            this.x = 0;
        } else if (this.x + this.width > canvasWidth) {
            this.x = canvasWidth - this.width;
        }
    }
}

export default Tank;
import MovingObject from "./MovingObject.js";
import Missile from "./missile.js";
import Tank from "./Tank.js";

class Invader extends MovingObject {
    constructor(x = 0, y = 0, imgSRC, ctx, width = 50, height = 50, canvasWidth = 480) {
        super(x, y, imgSRC, ctx, width, height, 0, 1);
        this.x = Math.random() * (canvasWidth - this.width);
        this.exist = true;
        this.reachEnd = false;
    }

    collideWith(other) {
        if (this.exist && this.intersects(other) && other instanceof Missile) {
            this.exist = false;
            other.exist = false;
            return true;
        } else if (this.exist && this.intersects(other) && other instanceof Tank) {
            this.reachEnd = true;
        }
        return false;
    }

    move() {
        super.move();
        if (this.y + this.height > this.ctx.canvas.height) {
            this.reachEnd = true;
        }
    }
}

export default Invader;

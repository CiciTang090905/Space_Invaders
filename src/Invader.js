import MovingObject from "./MovingObject.js";
import Missile from "./missile.js";
import Tank from "./Tank.js";

class Invader extends MovingObject {
    constructor(x = 0, y = 0, imgSRC, ctx, width = 50, height = 50, canvasWidth = 480) {
        super(x, y, imgSRC, ctx, width, height, 0, (Math.random() + 0.5));
        this.x = Math.random() * (canvasWidth - this.width);
        this.baseX = this.x;
        this.jiggleAmplitude = 3;
        this.jiggleFrequency = 0.1;
        this.jigglePhase = Math.random() * Math.PI * 2;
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
        const horizontalOffset = Math.sin(this.y * this.jiggleFrequency + this.jigglePhase) * this.jiggleAmplitude;
        const minX = 0;
        const maxX = this.ctx.canvas.width - this.width;
        this.x = Math.max(minX, Math.min(maxX, this.baseX + horizontalOffset));

        if (this.y + this.height > this.ctx.canvas.height) {
            this.reachEnd = true;
        }
    }
}

export default Invader;

import GameObject from "./GameObject.js";

class MovingObject extends GameObject {
    constructor(x, y, imgSRC, ctx, dx, dy) {
        super(x, y, imgSRC, ctx);
        this.dx = dx;
        this.dy = dy;
    }

    move() {
        this.x += this.dx;
        this.y += this.dy;
    }

}

export default MovingObject;
import GameObject from "./GameObject.js";

class MovingObject extends GameObject {
    constructor(x, y, imgSRC, ctx, width, height, dx = 0, dy = 0) {
        super(x, y, imgSRC, ctx, width, height);
        this.dx = dx;
        this.dy = dy;
    }

    move() {
        this.x += this.dx;
        this.y += this.dy;
    }

}

export default MovingObject;
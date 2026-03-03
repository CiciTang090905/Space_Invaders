import MovingObject from "./MovingObject.js";

class Missile extends MovingObject {
    constructor(x, y, imgSRC, ctx, width = 50, height = 50) {
        super(x, y, imgSRC, ctx, width, height, 0, -8);
        this.exist = true;
    }

    collideWith(invader) {
        if (invader.exist && this.intersects(invader)) {
            this.exist = false;
            invader.exist = false;
            return true;
        }
        return false;
    }
}

export default Missile;
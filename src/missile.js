import MovingObject from "./MovingObject.js";

class Missile extends MovingObject {
    constructor(x, y, imgSRC, ctx, width = 50, height = 50) {
        super(x, y, imgSRC, ctx, width, height, 0, -5);
    }

}

export default Missile;
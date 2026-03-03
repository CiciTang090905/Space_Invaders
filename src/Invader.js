import MovingObject from "./MovingObject.js";

class Invader extends MovingObject {
    constructor(x = 0, y = 0, imgSRC, ctx, width = 50, height = 50, canvasWidth = 480) {
        super(x, y, imgSRC, ctx, width, height, 0, 1);
        this.x = Math.random() * (canvasWidth - this.width);
    }

}

export default Invader;

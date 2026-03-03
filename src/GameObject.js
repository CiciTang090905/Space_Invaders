class GameObject {
    constructor(x, y, imgSRC, ctx) {
        this.x = x;
        this.y = y;
        this.img = new Image(50, 50);
        this.img.src = imgSRC;
        this.ctx = ctx;
    }

    draw() {
        this.ctx.drawImage(this.img, this.x, this.y, 50, 50);
    }
}

export default GameObject;
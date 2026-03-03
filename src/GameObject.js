class GameObject {
    constructor(x, y, imgSRC, ctx, width = 50, height = 50) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.img = new Image(width, height);
        this.img.src = imgSRC;
        this.ctx = ctx;
    }

    draw() {
        this.ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
    }
}

export default GameObject;
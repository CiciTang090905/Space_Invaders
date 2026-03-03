import Tank from "./Tank.js";

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

const tank = new Tank(canvas.width / 2 - 25, canvas.height - 60, "./assets/tank.png", ctx);

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  tank.move(canvas.width);
  tank.draw();
  requestAnimationFrame(draw);
}

draw();

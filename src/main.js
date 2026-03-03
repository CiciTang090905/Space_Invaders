import "./style.css";
import Tank from "./Tank.js";

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

const tank = new Tank(canvas.width / 2 - 25, canvas.height - 60, "./assets/tank.png", ctx, 50, 50);

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  tank.draw();
  tank.move(canvas.width);
  requestAnimationFrame(draw);
}

draw();

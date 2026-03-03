import "./style.css";
import Tank from "./Tank.js";
import Invader from "./Invader.js";

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

const tank = new Tank(canvas.width / 2 - 25, canvas.height - 60, "./assets/tank.png", ctx, 50, 50);
const invader = new Invader(0, 0, "./assets/invader.png", ctx, 50, 50, canvas.width);
let missile;
document.addEventListener("keydown", spaceHandler);

function spaceHandler(e) {
  if (e.key === " ") {
    missile = tank.getMissile();
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  invader.draw();
  invader.move(canvas.width);
  if (missile) {
    missile.draw();
    missile.move();
  }
  tank.draw();
  tank.move(canvas.width);

  requestAnimationFrame(draw);
}

draw();

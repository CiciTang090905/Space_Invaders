import "./style.css";
import Tank from "./Tank.js";
import Invader from "./Invader.js";

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

const tank = new Tank(canvas.width / 2 - 25, canvas.height - 60, "./assets/tank.png", ctx, 50, 50);
let missile;
document.addEventListener("keydown", spaceHandler);

const invaders = [];

function addInvader(randomTime) {
  setTimeout(() => {
    invaders.push(new Invader(0, 0, "./assets/invader.png", ctx, 50, 50, canvas.width));
    addInvader(Math.random() * 2000);
  }, randomTime);
}
addInvader(Math.random() * 2000);

function spaceHandler(e) {
  if (e.key === " ") {
    missile = tank.getMissile();
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  invaders.forEach(invader => {
    invader.draw();
    invader.move(canvas.width);
  });
  if (missile) {
    missile.draw();
    missile.move();
  }
  tank.draw();
  tank.move(canvas.width);

  requestAnimationFrame(draw);
}

draw();

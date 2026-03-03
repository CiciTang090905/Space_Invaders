import "./style.css";
import Tank from "./Tank.js";
import Invader from "./Invader.js";

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");
let gameOver = false;
let gameStarted = false;

let tank = new Tank(canvas.width / 2 - 25, canvas.height - 60, "./assets/tank.png", ctx, 50, 50);
document.addEventListener("keydown", spaceHandler);
document.addEventListener("keydown", startGameHandler);

const invaders = [];
const missiles = [];
let count = 0;
let numMissiles = 10;

function addInvader(randomTime) {
  setTimeout(() => {
    if (!gameOver && gameStarted) {
      invaders.push(new Invader(0, 0, "./assets/invader.png", ctx, 50, 50, canvas.width));
    }
    if (gameStarted) {
      addInvader(Math.random() * 3000);
    }
  }, randomTime);
}

setInterval(() => {
  if (gameStarted && !gameOver) {
    numMissiles++;
  }
}, 3000);

function startGameHandler(e) {
  if (!gameStarted && (e.key === " " || e.key === "ArrowLeft" || e.key === "ArrowRight")) {
    gameStarted = true;
    addInvader(0);
  }
}


function spaceHandler(e) {
  if (numMissiles === 0 || !gameStarted) {
    return;
  }
  if (e.key === " " && !gameOver) {
    missiles.push(tank.getMissile());
    numMissiles--;
  }
  if (e.key === " " && gameOver) {
    gameOver = false;
    gameStarted = false;
    count = 0;
    numMissiles = 10;
    invaders.length = 0;
    missiles.length = 0;
    tank = new Tank(canvas.width / 2 - 25, canvas.height - 60, "./assets/tank.png", ctx, 50, 50);
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.font = "16px Arial";
  ctx.fillStyle = "#0095DD";
  ctx.fillText("Invaders shot down: " + count, 8, 20);

  if (!gameStarted) {
    ctx.fillText("Missiles remaining: " + numMissiles, 8, 40);
    tank.draw();
  } else if (gameOver) {
    ctx.fillText("Game Over! Press Space to restart", 8, 40);
  } else {
    ctx.fillText("Missiles remaining: " + numMissiles, 8, 40);

    invaders.forEach(invader => {
      if (invader.reachEnd) {
        gameOver = true;
      }
      invader.collideWith(tank);
      missiles.forEach(missile => {
        invader.collideWith(missile);
      });
    });
    count += invaders.filter(inv => !inv.exist).length;
    invaders.splice(0, invaders.length, ...invaders.filter(inv => inv.exist));
    missiles.splice(0, missiles.length, ...missiles.filter(m => m.exist && m.y + m.height > 0));

    invaders.forEach(invader => {
      invader.draw();
      invader.move(canvas.width);
    });

    tank.draw();
    tank.move(canvas.width);

    missiles.forEach(missile => {
      missile.draw();
      missile.move();
    });
  }

  requestAnimationFrame(draw);
}

draw();

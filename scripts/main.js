const hero = document.querySelector(".hero");
const gameField = document.querySelector(".game-rect");
const gameOverWindow = document.querySelector(".game-over");
const restartButton = document.querySelector(".restart-button");

const jumpHeight = 105;
const jumpDuration = 600;

let isJumping = false;
let isGameOver = false;
let obstacleTimeout;
let collisionTimer;

// Прыжок динозавра
function jump() {
    if (isJumping || isGameOver) return;

    isJumping = true;

    let startTime = null;

    function animate(timestamp) {
        if (isGameOver) return;

        if (!startTime) startTime = timestamp;

        const progress = Math.min((timestamp - startTime) / jumpDuration, 1);

        const height = Math.sin(progress * Math.PI) * jumpHeight;

        hero.style.transform = `translateY(-${height}px)`;

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            hero.style.transform = "translateY(0)";
            isJumping = false;
        }
    }

    requestAnimationFrame(animate);
}

// Управление прыжком с клавиатуры
document.addEventListener("keydown", (event) => {
    if (event.code === "Space") {
        event.preventDefault();
        jump();
    }
});

// Остановка игры и показ окна Game Over
function endGame() {
    if (isGameOver) return;

    isGameOver = true;
    gameField.classList.add("stopped");
    gameOverWindow.hidden = false;
    clearTimeout(obstacleTimeout);
    clearInterval(collisionTimer);
}

// Проверка столкновений динозавра с препятствиями
function checkCollisions() {
    if (isGameOver) return;

    const heroRect = hero.getBoundingClientRect();
    const obstacles = document.querySelectorAll(".obstacle");

    for (const obstacle of obstacles) {
        const obstacleRect = obstacle.getBoundingClientRect();
        const collided = heroRect.left < obstacleRect.right &&
            heroRect.right > obstacleRect.left &&
            heroRect.top < obstacleRect.bottom &&
            heroRect.bottom > obstacleRect.top;

        if (collided) {
            endGame();
            return;
        }
    }
}

// Запуск регулярной проверки столкновений
function startCollisionCheck() {
    collisionTimer = setInterval(checkCollisions, 20);
}

// Препятствия
function createObstacle() {
    if (isGameOver) return;

    const obstacle = document.createElement("div");

    const types = ["cactus", "rock", "bird", "bush", "spikes", "crate", "mushroom"];
    const randomType = types[Math.floor(Math.random() * types.length)];

    obstacle.classList.add("obstacle", randomType);

    gameField.appendChild(obstacle);

    obstacle.addEventListener("animationend", () => {
        obstacle.remove();
    });

    const randomTime = Math.random() * 1500 + 1000;
    obstacleTimeout = setTimeout(createObstacle, randomTime);
}

createObstacle();
startCollisionCheck();

// Перезапуск игры по кнопке
restartButton.addEventListener("click", () => {
    clearTimeout(obstacleTimeout);
    clearInterval(collisionTimer);
    gameField.querySelectorAll(".obstacle").forEach((obstacle) => obstacle.remove());

    hero.style.transform = "translateY(0)";
    isJumping = false;
    isGameOver = false;
    gameField.classList.remove("stopped");
    gameOverWindow.hidden = true;

    startCollisionCheck();
    createObstacle();
});


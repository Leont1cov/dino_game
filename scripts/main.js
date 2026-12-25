const hero = document.querySelector(".hero");
const gameField = document.querySelector(".game-rect");

const jumpHeight = 105;
const jumpDuration = 600;

let isJumping = false;

// Прыжок динозавра
function jump() {
    if (isJumping) return;

    isJumping = true;

    let startTime = null;

    function animate(timestamp) {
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

// Препятствия
function createObstacle() {
    const obstacle = document.createElement("div");

    const types = ["cactus", "rock", "bird", "bush", "spikes", "log", "box"];
    const randomType = types[Math.floor(Math.random() * types.length)];

    obstacle.classList.add("obstacle", randomType);

    gameField.appendChild(obstacle);

    obstacle.addEventListener("animationend", () => {
        obstacle.remove();
    });

    const randomTime = Math.random() * 1500 + 1000;
    setTimeout(createObstacle, randomTime);
}

createObstacle();


const hero = document.querySelector(".hero");

const jumpHeight = 105;
const jumpDuration = 600;

let isJumping = false;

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

document.addEventListener("keydown", (event) => {
    if (event.code === "Space") {
        event.preventDefault();
        jump();
    }
});

//препятствия
function createObstacle() {
    const obstacle = document.createElement("div");

    const types = ["cactus", "rock"];
    const randomType = types[Math.floor(Math.random() * types.length)];

    obstacle.classList.add("obstacle", randomType);

    document.querySelector(".game-rect").appendChild(obstacle);

    obstacle.addEventListener("animationend", () => {
        obstacle.remove();
    });

    const randomTime = Math.random() * 1500 + 1000;

    setTimeout(createObstacle, randomTime);
}

createObstacle();


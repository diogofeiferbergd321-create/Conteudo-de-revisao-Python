const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 20; // tamanho de cada quadrado
let snake = [{ x: 9 * box, y: 9 * box }];
let direction = "";
let food = {
    x: Math.floor(Math.random() * 19) * box,
    y: Math.floor(Math.random() * 19) * box
};

// controles
document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
    if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
});

function draw() {
    // fundo
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, 400, 400);

    // desenhar comida
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    // desenhar cobrinha
    ctx.fillStyle = "lime";
    snake.forEach((segment) =>
        ctx.fillRect(segment.x, segment.y, box, box)
    );

    // posição da cabeça
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    // movimento
    if (direction === "LEFT") snakeX -= box;
    if (direction === "UP") snakeY -= box;
    if (direction === "RIGHT") snakeX += box;
    if (direction === "DOWN") snakeY += box;

    // comer comida
    if (snakeX === food.x && snakeY === food.y) {
        food = {
            x: Math.floor(Math.random() * 19) * box,
            y: Math.floor(Math.random() * 19) * box
        };
    } else {
        snake.pop(); // remove a cauda
    }

    // nova cabeça
    const newHead = { x: snakeX, y: snakeY };

    // colisões
    if (
        snakeX < 0 || snakeX >= 400 ||
        snakeY < 0 || snakeY >= 400 ||
        collision(newHead, snake)
    ) {
        alert("Game Over!");
        document.location.reload();
    }

    snake.unshift(newHead);
}

function collision(head, array) {
    return array.some(segment => segment.x === head.x && segment.y === head.y);
}

setInterval(draw, 120);

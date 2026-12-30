
const canvas = document.getElementById("flowerCanvas");
const ctx = canvas.getContext("2d");

const W = 300;
const H = 300;

canvas.width = W;
canvas.height = H;

ctx.imageSmoothingEnabled = false;

// Pixel drawing helper
function pixel(x, y, color, size = 3) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, size, size);
}

// Draw pixel tulip
function tulip(x, y, scale = 1) {

    const p = 5 * scale;

    // Stem
    for (let i = 0; i < 15; i++) {
        pixel(x, y + 20 + i * p, "#527b48", p);
    }

    // Leaves
    pixel(x - 5*p, y + 40*p/5, "#477d4b", p*3);
    pixel(x + p, y + 12*p, "#659454", p*3);

    // Tulip petals
    const pink = [
        [-2, 0], [-1, -1], [0, -2],
        [1, -1], [2, 0],
        [-2, 1], [-1, 1], [0, 1],
        [1, 1], [2, 1],
        [-1, 2], [0, 2], [1, 2]
    ];

    pink.forEach(([px, py]) => {
        pixel(x + px*p, y + py*p, "#ed789f", p);
    });

    pixel(x, y, "#ffd0dc", p);
}

// Draw little white flowers
function tinyFlower(x, y) {
    const p = 3;

    pixel(x, y - p, "#fff0e8", p);
    pixel(x - p, y, "#fff0e8", p);
    pixel(x + p, y, "#fff0e8", p);
    pixel(x, y + p, "#fff0e8", p);

    pixel(x, y, "#e9bb55", p);
}

// Bouquet
tulip(145, 95, 1);
tulip(100, 120, 1);
tulip(190, 125, 1);
tulip(125, 55, 1);
tulip(175, 65, 1);

// White flowers
tinyFlower(75, 90);
tinyFlower(215, 95);
tinyFlower(85, 160);
tinyFlower(205, 170);
tinyFlower(155, 180);
tinyFlower(110, 75);
tinyFlower(195, 55);

console.log("Pixel bouquet created!");


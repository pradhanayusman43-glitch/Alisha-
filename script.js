
const video = document.getElementById("source");
const canvas = document.getElementById("ascii");
const ctx = canvas.getContext("2d");

const temp = document.createElement("canvas");
const tctx = temp.getContext("2d", {
    willReadFrequently: true
});

const chars = " .'`^\",:;Il!i~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";

const WIDTH = 150;
const HEIGHT = 85;

canvas.width = WIDTH * 7;
canvas.height = HEIGHT * 10;

temp.width = WIDTH;
temp.height = HEIGHT;

ctx.font = "10px monospace";
ctx.textBaseline = "top";

function render() {

    if (video.readyState >= 2) {

        tctx.drawImage(
            video,
            0, 0,
            WIDTH,
            HEIGHT
        );

        const image = tctx.getImageData(
            0, 0,
            WIDTH,
            HEIGHT
        );

        const pixels = image.data;

        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        for (let y = 0; y < HEIGHT; y++) {

            for (let x = 0; x < WIDTH; x++) {

                const index = (y * WIDTH + x) * 4;

                const r = pixels[index];
                const g = pixels[index + 1];
                const b = pixels[index + 2];

                const brightness =
                    0.299 * r +
                    0.587 * g +
                    0.114 * b;

                const charIndex = Math.floor(
                    (brightness / 255) * (chars.length - 1)
                );

                const character = chars[charIndex];

                const luminance = brightness / 255;

                ctx.fillStyle =
                    `rgb(${Math.floor(120 + luminance * 135)},
                         ${Math.floor(120 + luminance * 135)},
                         ${Math.floor(120 + luminance * 135)})`;

                ctx.fillText(
                    character,
                    x * 7,
                    y * 10
                );
            }
        }
    }

    requestAnimationFrame(render);
}

video.addEventListener("loadeddata", () => {
    video.play().catch(() => {});
});

video.addEventListener("error", () => {
    console.error("Could not load video.mp4");
});

render();

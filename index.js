
const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");

let w, h;
let particles = [];
let stars = [];

function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth;
    h = innerHeight;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createRose();
    createStars();
}

function createStars() {
    stars = Array.from({length: 180}, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 1.8,
        alpha: Math.random()
    }));
}

function createRose() {
    particles = [];

    // Rose-shaped particle layers
    for (let layer = 0; layer < 5; layer++) {
        const count = 600;
        const radius = 12 + layer * 12;

        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.sqrt(Math.random()) * radius;

            const petalShape =
                Math.sin(angle * 5 + layer * .8) * 8;

            particles.push({
                x: Math.cos(angle) * (distance + petalShape),
                y: Math.sin(angle) * (distance + petalShape) * .8,
                size: Math.random() * 1.8 + .5,
                alpha: Math.random() * .8 + .2,
                color: Math.random() > .5
                    ? "#ff4d9b"
                    : "#ffb6d9"
            });
        }
    }
}

function drawBackground(time) {
    ctx.fillStyle = "#080310";
    ctx.fillRect(0, 0, w, h);

    for (const s of stars) {
        const twinkle = .3 + Math.abs(Math.sin(time + s.alpha)) * .7;

        ctx.fillStyle = `rgba(255,220,255,${twinkle})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
    }

    const gradient = ctx.createRadialGradient(
        w / 2, h / 2, 10,
        w / 2, h / 2, w * .6
    );

    gradient.addColorStop(0, "rgba(140,30,100,.18)");
    gradient.addColorStop(1, "transparent");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
}

function drawStem(cx, cy, time) {
    ctx.save();
    ctx.translate(cx, cy);

    ctx.strokeStyle = "#48c98b";
    ctx.lineWidth = 3;
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#39ff9b";

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(15, 100, 0, 220);
    ctx.stroke();

    for (let i = 0; i < 2; i++) {
        const side = i === 0 ? -1 : 1;
        const y = 85 + i * 65;

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.quadraticCurveTo(side * 45, y - 40, side * 75, y);
        ctx.quadraticCurveTo(side * 35, y + 20, 0, y);
        ctx.fillStyle = "#32a875";
        ctx.fill();
    }

    ctx.restore();
}

function drawRose(cx, cy, time) {
    ctx.save();
    ctx.translate(cx, cy);

    const scale = Math.min(1, w / 500);
    ctx.scale(scale, scale);

    const bloom = Math.min(1, time / 4);

    for (const p of particles) {
        const pulse = Math.sin(time * 2 + p.x * .03) * 1.5;

        const x = p.x * bloom + pulse;
        const y = p.y * bloom;

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#ff278b";
        ctx.fill();
    }

    ctx.globalAlpha = 1;
    ctx.restore();
}

const words = [
    "I love you", "Mahal kita", "Je t'aime",
    "Te amo", "愛してる", "사랑해",
    "Ti amo", "Eu te amo", "Ich liebe dich",
    "Seni seviyorum", "我爱你", "Nakupenda",
    "Я тебя люблю", "Ik hou van jou"
];

function drawWords(time) {
    const cx = w / 2;
    const cy = h / 2;

    words.forEach((word, i) => {
        const angle = i * Math.PI * 2 / words.length + time * .3;
        const radius = 120 + (i % 3) * 65;

        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;

        ctx.save();
        ctx.translate(x, y);
        ctx.fillStyle = "#ffb6d9";
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#ff278b";
        ctx.font = "17px Georgia";
        ctx.fillText(word, 0, 0);
        ctx.restore();
    });
}

function animate(time) {
    const t = time / 1000;

    drawBackground(t);

    const cx = w / 2;
    const cy = h * .48;

    drawStem(cx, cy + 20, t);

    if (t < 18 || t > 28) {
        drawRose(cx, cy, t);
    }

    if (t > 18 && t < 28) {
        drawWords(t - 18);
    }

    requestAnimationFrame(animate);
}

addEventListener("resize", resize);

resize();
requestAnimationFrame(animate);

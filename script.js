const countdownEl = document.getElementById("countdown");
const yearOld = document.getElementById("yearOld");
const yearNew = document.getElementById("yearNew");
const message = document.getElementById("message");

const steps = [3, 2, 1];
let i = 0;

/* Countdown */
const countdownTimer = setInterval(() => {
    countdownEl.textContent = steps[i];
    countdownEl.style.opacity = 1;

    i++;
    if (i === steps.length) {
        clearInterval(countdownTimer);
        setTimeout(showYears, 1000);
    }
}, 1000);

function showYears() {
    countdownEl.style.display = "none";

    yearOld.classList.add("show");

    setTimeout(() => {
        yearNew.classList.add("show");
        message.classList.add("show");
        startFireworks();
    }, 1500);
}

/* Fireworks */
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

let particles = [];

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.radius = Math.random() * 2 + 1;
        this.color = `hsl(${Math.random() * 360}, 90%, 60%)`;
        this.vx = (Math.random() - 0.5) * 5;
        this.vy = (Math.random() - 0.5) * 5;
        this.life = 80;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life--;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

function firework(x, y) {
    for (let i = 0; i < 40; i++) {
        particles.push(new Particle(x, y));
    }
}

function startFireworks() {
    setInterval(() => {
        firework(Math.random() * canvas.width, Math.random() * canvas.height * 0.5);
    }, 1200);
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
        p.update();
        p.draw();
        if (p.life <= 0) particles.splice(i, 1);
    });
    requestAnimationFrame(animate);
}
animate();

window.addEventListener("resize", () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
});

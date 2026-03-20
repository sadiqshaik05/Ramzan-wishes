// LOADER
window.addEventListener("load", () => {
    document.getElementById("loader").style.display = "none";
});

// AOS
AOS.init();

// PARTICLES
const container = document.getElementById("particles");

for (let i = 0; i < 60; i++) {
    let dot = document.createElement("div");
    dot.classList.add("dot");

    dot.style.left = Math.random() * 100 + "vw";
    dot.style.animationDuration = (Math.random() * 5 + 5) + "s";

    container.appendChild(dot);
}

// COUNTDOWN (Next Eid Approx)
const targetDate = new Date("Mar 21, 2026 00:00:00").getTime();

setInterval(() => {
    let now = new Date().getTime();
    let gap = targetDate - now;

    let days = Math.floor(gap / (1000 * 60 * 60 * 24));
    let hrs = Math.floor((gap / (1000 * 60 * 60)) % 24);
    let min = Math.floor((gap / (1000 * 60)) % 60);

    document.getElementById("countdown").innerHTML =
        `${days}d ${hrs}h ${min}m until Eid`;
}, 1000);


const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");

let isPlaying = false;

btn.addEventListener("click", () => {
    if (!isPlaying) {
        music.play();
        btn.innerText = "🔇 Pause";
    } else {
        music.pause();
        btn.innerText = "🔊 Play";
    }
    isPlaying = !isPlaying;
});
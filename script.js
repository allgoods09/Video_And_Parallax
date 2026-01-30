const video = document.getElementById("video");
const statusText = document.getElementById("status");
const volumeText = document.getElementById("volume");
const logBox = document.getElementById("logBox");
const sidebar = document.getElementById("sidebar");

function logEvent(message) {
    logBox.innerHTML += message + "<br>";
    logBox.scrollTop = logBox.scrollHeight;
}

/* ====== VIDEO EVENTS ====== */
video.addEventListener("play", () => {
    statusText.textContent = "Status: Playing";
    logEvent("PLAY event fired");
});

video.addEventListener("pause", () => {
    statusText.textContent = "Status: Paused";
    logEvent("PAUSE event fired");
});

video.addEventListener("ended", () => {
    statusText.textContent = "Status: Ended";
    logEvent("ENDED event fired");
});

video.addEventListener("volumechange", () => {
    const vol = Math.round(video.volume * 100);
    volumeText.textContent = `Volume: ${vol}%`;
    logEvent(`VOLUME CHANGE event fired: ${vol}%`);
});

/* ====== SIDEBAR TOGGLE ====== */
function toggleSidebar() {
    sidebar.classList.toggle("open");
}

const parallaxBg = document.querySelector(".parallax-bg");

window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    parallaxBg.style.transform = `translateY(${scrollY * 0.4}px)`;
});

function playVideo(src) {
    video.src = src;
    video.play();
    logEvent(`SIDEBAR video selected`);
}
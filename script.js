let text = "Happy Birthday Biya💕";
let i = 0;


const typing = document.getElementById("typing");
const continueText = document.getElementById("continueText");

const intro = document.getElementById("intro");
const mainScreen = document.getElementById("mainScreen");

const videoSection = document.getElementById("videoSection");
const video = document.getElementById("myVideo");

const playBtn = document.getElementById("playBtn");
const toSlideBtn = document.getElementById("toSlideBtn");

const slideshowSection = document.getElementById("slideshowSection");
const slideImg = document.getElementById("slideImg");

const reviewScreen = document.getElementById("reviewScreen");
const reviewResponse = document.getElementById("reviewResponse");
const toEndBtn = document.getElementById("toEndBtn");

/* 🔥 FIX: duplicate IDs ko "querySelectorAll" se handle kiya */
const yesButtons = document.querySelectorAll("#yesBtn");
const noButtons = document.querySelectorAll("#noBtn");

/* TYPE EFFECT */
function type() {
    if (i < text.length) {
        typing.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, 100);
    } else {
        continueText.classList.remove("hidden");
    }
}
type();

/* INTRO → MAIN */
intro.addEventListener("click", () => {
    intro.classList.add("hidden");
    mainScreen.classList.remove("hidden");
});

/* YES BUTTON (MAIN SCREEN ONLY FIRST ONE) */
yesButtons[0].addEventListener("click", () => {
    const response = document.getElementById("response");

    response.classList.remove("hidden");
    response.innerHTML = "❤️ Mujhe pata tha!";

    setTimeout(() => {
        mainScreen.classList.add("hidden");
        videoSection.classList.remove("hidden");
    }, 1000);
});

/* NO BUTTON (MAIN SCREEN) */
noButtons[0].addEventListener("click", () => {
    alert("Lagta Galat button dab gaya 🙂");
});

/* PLAY VIDEO */
playBtn.addEventListener("click", () => {
    video.muted = false;
    video.volume = 1;
    video.play();

    playBtn.style.display = "none";
    toSlideBtn.classList.remove("hidden");
});

/* VIDEO → SLIDESHOW */
toSlideBtn.addEventListener("click", () => {
    videoSection.classList.add("hidden");
    slideshowSection.classList.remove("hidden");
});

/* SLIDESHOW */
let images = ["img1.jpeg", "img2.jpeg", "img3.jpeg", "img4.jpeg"];
let index = 0;

document.getElementById("nextSlideBtn").onclick = () => {
    index = (index + 1) % images.length;
    slideImg.src = images[index];
};

document.getElementById("prevBtn").onclick = () => {
    index = (index - 1 + images.length) % images.length;
    slideImg.src = images[index];
};

/* SLIDESHOW → REVIEW */
toEndBtn.addEventListener("click", () => {
    slideshowSection.classList.add("hidden");
    reviewScreen.classList.remove("hidden");
});

/* REVIEW SCREEN BUTTONS */
yesButtons[1].addEventListener("click", () => {
    reviewResponse.classList.remove("hidden");
    reviewResponse.innerText = "💖 Thank you so much! 😊";
});

noButtons[1].addEventListener("click", () => {
    reviewResponse.classList.remove("hidden");
    reviewResponse.innerText = "😅 Koi baat nahi... next time better banaunga!";
});
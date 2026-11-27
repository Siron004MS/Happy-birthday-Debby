
// GET HTML ELEMENTS

const startButton = document.getElementById("startButton");

const welcomeScreen = document.getElementById("welcomeScreen");
const gameScreen = document.getElementById("gameScreen");

const hearts = document.querySelectorAll(".heart");

const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

const heartMessage = document.getElementById("heartMessage");
const gameComplete = document.getElementById("gameComplete");

const continueButton = document.getElementById("continueButton");
const cakeScreen = document.getElementById("cakeScreen");

const candles = document.querySelectorAll(".candle");

const candleProgress = document.getElementById("candleProgress");

const cakeComplete = document.getElementById("cakeComplete");

const letterButton = document.getElementById("letterButton");   
const letterScreen = document.getElementById("letterScreen");
const envelopeButton = document.getElementById("envelopeButton");
const letterPaper = document.getElementById("letterPaper");
const envelopeHint = document.getElementById("envelopeHint");
// HEART MESSAGES

const messages = [
    "You deserve all the beautiful things life has to offer. ❤️",

    "May your smile always find a reason to shine. 🌸",

    "The world is a little brighter with people like you in it. ✨",

    "Never forget how much your presence can mean to someone. 💗",

    "Today, tomorrow and always, you deserve to feel celebrated. 🥹"
];


// GAME VARIABLES

let collectedHearts = 0;


// SCREEN TRANSITION

startButton.addEventListener("click", () => {

    welcomeScreen.classList.remove("active");

    gameScreen.classList.add("active");

});


// HEART COLLECTION

hearts.forEach((heart, index) => {

    heart.addEventListener("click", () => {

        // Prevent collecting the same heart twice

        if (heart.classList.contains("collected")) {
            return;
        }

        // Trigger heart burst animation

heart.classList.add("burst");

// Create burst particles

createHeartBurst(heart);

        collectedHearts++;

        // Update progress

        progressText.textContent =
            `Hearts collected: ${collectedHearts} / 5`;

        progressBar.style.width =
            `${(collectedHearts / 5) * 100}%`;

        // Display the corresponding message

        heartMessage.textContent = messages[index];

        // Check whether all hearts are collected

        if (collectedHearts === 5) {

            setTimeout(() => {

                gameComplete.classList.remove("hidden");

                gameComplete.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest"
                });

            }, 700);

        }

    });

});


// TRANSITION TO BIRTHDAY CAKE
continueButton.addEventListener("click", () => {

    console.log("Continue button clicked");

    console.log("Game screen:", gameScreen);
    console.log("Cake screen:", cakeScreen);

    if (!gameScreen || !cakeScreen) {
        console.error("One or both screens are missing!");
        return;
    }

    gameScreen.classList.remove("active");
    cakeScreen.classList.add("active");

    console.log("Cake screen activated!");

});

// BIRTHDAY CANDLE INTERACTION

let blownCandles = 0;

candles.forEach((candle) => {

    candle.addEventListener("click", () => {

        // Prevent blowing out the same candle twice

        if (candle.classList.contains("blown")) {
            return;
        }

        // Extinguish candle

        candle.classList.add("blown");

        blownCandles++;

        // Update progress

        candleProgress.textContent =
            `Candles blown out: ${blownCandles} / 5`;

        // Check if all candles are extinguished

        if (blownCandles === 5) {

            setTimeout(() => {

                cakeComplete.classList.remove("hidden");

                launchConfetti();

                cakeComplete.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest"
                });

            }, 600);

        }

    });

});


// CONFETTI CELEBRATION

function launchConfetti() {

    const symbols = ["💗", "✨", "🎉", "💕", "🌸", "♡"];

    for (let i = 0; i < 70; i++) {

        const confetti = document.createElement("span");

        confetti.className = "confetti";

        confetti.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.fontSize =
            (12 + Math.random() * 18) + "px";

        confetti.style.setProperty(
            "--duration",
            (2 + Math.random() * 3) + "s"
        );

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5500);

    }

}


// TEMPORARY LETTER BUTTON

// Move from birthday cake to the letter screen
letterButton.addEventListener("click", () => {
    cakeScreen.classList.remove("active");
    letterScreen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Open the envelope
envelopeButton.addEventListener("click", () => {

    if (envelopeButton.classList.contains("open")) return;

    envelopeButton.classList.add("open");

    envelopeHint.textContent = "A message from the heart... ❤️";

    setTimeout(() => {
        letterPaper.classList.add("open");
        envelopeHint.textContent = "A little something I wanted you to know. ❤️";

        letterPaper.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 900);

});
// HEART BURST EFFECT

function createHeartBurst(heart) {

    const arena = document.getElementById("heartArena");

    const heartRect = heart.getBoundingClientRect();
    const arenaRect = arena.getBoundingClientRect();

    // Find the heart's center inside the arena

    const centerX =
        heartRect.left - arenaRect.left + heartRect.width / 2;

    const centerY =
        heartRect.top - arenaRect.top + heartRect.height / 2;

    // Particle symbols

    const particles = ["💗", "💕", "✨", "♡", "💖", "✦"];

    // Generate 12 particles

    for (let i = 0; i < 12; i++) {

        const particle = document.createElement("span");

        particle.className = "burst-particle";

        particle.textContent =
            particles[Math.floor(Math.random() * particles.length)];

        // Position particles at the heart's center

        particle.style.left = `${centerX}px`;
        particle.style.top = `${centerY}px`;

        // Random burst direction

        const angle = (Math.PI * 2 * i) / 12;

        const distance = 45 + Math.random() * 35;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        particle.style.setProperty("--x", `${x}px`);
        particle.style.setProperty("--y", `${y}px`);

        arena.appendChild(particle);

        // Remove particle after animation

        setTimeout(() => {
            particle.remove();
        }, 800);

    }

}
// BIRTHDAY BACKGROUND MUSIC

const birthdayMusic = document.getElementById("birthdayMusic");
const musicToggle = document.getElementById("musicToggle");

let musicPlaying = false;

// Start music when the surprise is opened
startButton.addEventListener("click", async () => {
    try {
        await birthdayMusic.play();
        musicPlaying = true;
        musicToggle.textContent = "🎵 Music On";
    } catch (error) {
        console.log("Music playback could not start:", error);
    }
});

musicToggle.addEventListener("click", async () => {
    if (musicPlaying) {
        birthdayMusic.pause();
        musicPlaying = false;
        musicToggle.textContent = "🔇 Music Off";
    } else {
        try {
            await birthdayMusic.play();
            musicPlaying = true;
            musicToggle.textContent = "🎵 Music On";
        } catch (error) {
            console.log("Music playback failed:", error);
        }
    }
});
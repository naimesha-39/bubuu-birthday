
/* =====================================
   BUBUU'S BIRTHDAY SURPRISE
===================================== */

const $ = (id) => document.getElementById(id);


/* =====================================
   SCENE MANAGEMENT
===================================== */

const scenes = [
    "welcomeScene",
    "cakeScene",
    "giftScene",
    "photoScene",
    "letterInviteScene",
    "letterScene",
    "goodbyeScene"
];

function showScene(sceneId) {
    scenes.forEach((id) => {
        $(id).classList.remove("active");
    });

    $(sceneId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =====================================
   FLOATING BACKGROUND HEARTS
===================================== */

const heartContainer = $("backgroundHearts");

function createBackgroundHeart() {
    const heart = document.createElement("div");

    heart.className = "float-heart";

    const symbols = ["♡", "♥", "ღ", "✧", "💕"];

    heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (14 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (7 + Math.random() * 8) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 16000);
}

setInterval(createBackgroundHeart, 500);


/* =====================================
   IGNORE BUTTON POPUP SYSTEM
===================================== */

const welcomeMessages = [
    "Excuse meee?! You can't ignore me! 😭",
    "Bubuuuu, I travelled all this way for you! 🥺",
    "Oii birthday boy, press Listen! 😤",
    "I'll keep staring until you click! 👀",
    "One little Listen button won't hurt! 🤭",
    "You are not allowed to escape my love! 😈",
    "Bubuuuu, pleaseeeee! 🎀",
    "I even wore my cutest frock for you! 😭💕",
    "Last warningggg... Listen! 😤",
    "Naimu is watching youuu! 😎"
];

const letterMessages = [
    "You won't read my letter?! 😭",
    "I wrote all that for youuu! 🥺",
    "Bubuuuu, don't be so cruel! 💔",
    "Just one little letter, pleaseee! 💌",
    "I know you're curious! Hehe! 😈",
    "Don't make me begggg! 😭",
    "Read it, you little rascal! 🤨",
    "Your Bubu has feelings too! 🥹"
];

function createIgnoreSystem(buttonId, popupAreaId, messages) {

    const button = $(buttonId);
    const area = $(popupAreaId);

    let clicks = 0;
    let popupTimer = null;
    let delay = 950;

    function showPopup() {

        const message =
            messages[Math.floor(Math.random() * messages.length)];

        const popup = document.createElement("div");

        popup.className = "tease-popup";
        popup.textContent = message;

        const maxX = Math.max(0, area.clientWidth - 220);
        const maxY = Math.max(0, area.clientHeight - 65);

        popup.style.left = Math.random() * maxX + "px";
        popup.style.top = Math.random() * maxY + "px";

        area.appendChild(popup);

        setTimeout(() => {
            popup.remove();
        }, 3300);
    }

    button.addEventListener("click", () => {

        clicks++;

        showPopup();

        // More clicks = faster teasing!
        delay = Math.max(180, 950 - clicks * 100);

        clearTimeout(popupTimer);

        function repeatPopup() {
            showPopup();
            popupTimer = setTimeout(repeatPopup, delay);
        }

        popupTimer = setTimeout(repeatPopup, delay);
    });
}

createIgnoreSystem(
    "welcomeIgnore",
    "welcomePopups",
    welcomeMessages
);

createIgnoreSystem(
    "letterIgnore",
    "letterPopups",
    letterMessages
);


/* =====================================
   BIRTHDAY CONFETTI
===================================== */

function startCelebration() {

    const container = $("celebration");

    container.innerHTML = "";

    const colors = [
        "#ff70a6",
        "#ffd166",
        "#ffffff",
        "#c77dff",
        "#ff9fba"
    ];

    for (let i = 0; i < 65; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        piece.style.animationDelay =
            Math.random() * 2 + "s";

        container.appendChild(piece);
    }
}


/* =====================================
   BIRTHDAY AUDIO
===================================== */

const birthdayAudio = $("birthdayAudio");

let birthdayStarted = false;

function finishBirthday() {

    if (!birthdayStarted) return;

    birthdayStarted = false;

    birthdayAudio.pause();
    birthdayAudio.currentTime = 0;

    showScene("giftScene");
}

$("listenBtn").addEventListener("click", async () => {

    if (birthdayStarted) return;

    birthdayStarted = true;

    showScene("cakeScene");

    startCelebration();

    birthdayAudio.currentTime = 0;

    try {
        await birthdayAudio.play();
    } catch (error) {

        console.error("Birthday audio could not play:", error);

        finishBirthday();
    }
});

// Move to the gift scene when the birthday audio ends.
birthdayAudio.addEventListener("ended", finishBirthday);


/* =====================================
   GIFT BOX
===================================== */

$("openGiftBtn").addEventListener("click", () => {

    const giftBox = $("giftBox");

    giftBox.classList.add("gift-open");

    setTimeout(() => {
        showScene("photoScene");
    }, 650);
});


/* =====================================
   PHOTO REVEAL
===================================== */

$("continueLetterBtn").addEventListener("click", () => {

    showScene("letterInviteScene");

});


/* =====================================
   ORIGINAL LETTER TEXT
===================================== */

const letterText = `bubuuu......♥️🎀🫂

Entha bujjiga ochechaveee na lyp loki......😘🥹

bubuuuu...nuvvu ante nak chala istameeeee....chala chala chalaa istam...endhku enti ani nak thelidhe...
kani nee prema kavaleee naku...🥺🥹antha easy ga odhlestan anukokeee bubuuuuuu....😈😈

kani nuv elpothanu ante apanu eh bubuu...nuv yeppy ga untavu ante side aypothaneee achala forch chynu disturb chynu🥺
kani that will be my strongest heartbreak..😣💔

yeppy boday ye bubuuuuu🤭🤭entha bujjiga puttichav eroju awwwwwwwwwwww
entha bujji bujjiga unnave chinnapudu rabbit pallu echkoni atu oka kg itu oka kg buggalu echkoni😭😭😭😭😭😘😘😘🤌🤌🤌🤌

bubuuuu yeppy ga undeeeeee eppudu bujjiga navvuthuuuu chadena neen unna lekapoynaaa alage undali nuvuuuu🦾🦾...malli pudthama eti😝😎

chadeneeee bubu hope you'll like this....enjoy your day ye bubuu...nee prathi phase lo neen untane bubuuu chadena
why fear when naimu is here😎😎

ika selavu

                         itlu,
                              nee bubu😝`;


/* =====================================
   READ LETTER + ROMANTIC MUSIC
===================================== */

const romanticAudio = $("romanticAudio");

const envelope = $("envelope");
const letterPaper = $("letterPaper");
const letterContent = $("letterContent");

let letterTimer = null;
let letterOpened = false;

$("readBtn").addEventListener("click", async () => {

    showScene("letterScene");

    // Reset the letter for a fresh opening.
    clearTimeout(letterTimer);

    letterOpened = false;

    envelope.style.display = "block";
    envelope.classList.remove("opened");

    letterPaper.classList.remove("visible");

    letterPaper.style.opacity = "1";
    letterPaper.style.transform = "translateY(0)";

    letterPaper.scrollTop = 0;

    // Show the complete letter at once.
    letterContent.textContent = letterText;

    // Start romantic music from the user's click.
    romanticAudio.currentTime = 0;
    romanticAudio.loop = true;

    try {
        await romanticAudio.play();
    } catch (error) {
        console.error("Romantic music could not play:", error);
    }

    // Open the envelope.
    setTimeout(() => {

        if (!$("letterScene").classList.contains("active")) return;

        envelope.classList.add("opened");

        setTimeout(() => {

            if (!$("letterScene").classList.contains("active")) return;

            envelope.style.display = "none";

            letterPaper.classList.add("visible");

            letterOpened = true;

            // Automatically close after two minutes.
            letterTimer = setTimeout(() => {
                closeLetter();
            }, 120000);

        }, 750);

    }, 900);
});


/* =====================================
   CLOSE LETTER + STOP MUSIC
===================================== */

function closeLetter() {

    if (!letterOpened) return;

    letterOpened = false;

    clearTimeout(letterTimer);

    // Stop romantic music.
    romanticAudio.pause();
    romanticAudio.currentTime = 0;

    // Fade out the letter.
    letterPaper.style.transition =
        "opacity 1s ease, transform 1s ease";

    letterPaper.style.opacity = "0";

    letterPaper.style.transform =
        "translateY(30px) scale(0.95)";

    setTimeout(() => {

        showScene("goodbyeScene");

    }, 1200);
}


/* =====================================
   CLOSE LETTER BUTTON
===================================== */

$("closeLetterBtn").addEventListener("click", () => {

    closeLetter();

});

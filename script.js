

const music = document.getElementById("bgMusic");

function playMusic(file) {

    music.pause();
    music.currentTime = 0;

    music.src = "music/" + file;
    music.volume = 0.5;
    music.loop = true;

    music.play().catch(err => console.log(err));
}

// ================================
// SETTINGS
// ================================

const PIN = "1506";

const photos = [
    "images/photo1.jpeg",
    "images/photo2.jpeg",
    "images/photo3.jpeg",
    "images/photo4.jpeg",
    "images/photo5.jpeg",
    "images/photo6.jpeg",
    "images/photo7.jpeg",
    "images/photo8.jpeg",
    "images/photo9.jpeg",
    "images/photo10.jpeg",
    "images/photo11.jpeg",
    "images/photo12.jpeg",
    "images/photo13.jpeg",
    "images/photo14.jpeg",
    "images/photo15.jpeg",
    "images/photo16.jpeg",
    "images/photo17.jpeg",
    "images/photo18.jpeg",
    "images/photo19.jpeg",
    "images/photo20.jpeg"
];

let historyStack = [];

// ================================
// PAGE FUNCTIONS
// ================================

function showPage(id) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

function previousPage() {

    if (historyStack.length === 0) return;

    const previous = historyStack.pop();

    showPage(previous);
}

// ================================
// INTRO
// ================================

function goLogin() {

    historyStack.push("introPage");

    playMusic("intro.mpeg");

    showPage("loginPage");
}

// ================================
// LOGIN
// ================================

function checkPin() {

    const value = document.getElementById("pin").value;

    if (value === PIN) {

        confetti({
            particleCount: 250,
            spread: 180,
            origin: { y: 0.6 }
        });

        setTimeout(() => {

            startCountdown();

        }, 1200);

    } else {

        alert("Wrong PIN ❤️");

    }
}

// ================================
// COUNTDOWN
// ================================

function startCountdown() {

    historyStack.push("loginPage");

    playMusic("countdown.mp3");

    showPage("countdownPage");

    let number = 3;

    const txt = document.getElementById("count");

    txt.textContent = number;

    const timer = setInterval(() => {

        number--;

        if (number >= 0) {
            txt.textContent = number;
        }

        if (number < 0) {

            clearInterval(timer);

            setTimeout(() => {

                startGallery();

            }, 500);

        }

    }, 1000);
}

// ================================
// GALLERY
// ================================

function startGallery() {

    historyStack.push("countdownPage");

    playMusic("gallery.mp3");

    showPage("galleryPage");

    const wall = document.getElementById("memoryWall");

    if (wall.children.length === 0) {

        photos.forEach(photo => {

            const image = document.createElement("img");

            image.src = photo;

            wall.appendChild(image);

        });

    }

    const img = document.getElementById("galleryImg");
    const bg = document.querySelector(".galleryBackground");

    let i = 0;

    img.src = photos[0];
    bg.style.backgroundImage = `url(${photos[0]})`;

    const slider = setInterval(() => {

        i++;

        if (i >= photos.length) {

            clearInterval(slider);

            setTimeout(() => {

                startLetter();

            }, 2500);

            return;
        }

        img.style.opacity = "0";

        setTimeout(() => {

            img.src = photos[i];
            bg.style.backgroundImage = `url(${photos[i]})`;

            img.style.opacity = "1";

        }, 300);

    }, 2000);
}

// ================================
// LETTER
// ================================

function startLetter() {

    historyStack.push("galleryPage");

    playMusic("letter.mpeg");

    showPage("letterPage");

    const text = `Dear Jyoshna ❤️
    Every moment I follow you
became a beautiful memory.

Your smile,
your kindness,
and your cuteness
make life brighter.

May this birthday bring
happiness,
success,
my love.

You don't know me,
but I know you,
and I have been following you every day in college.

I think you don't have any love,
I wish to be your lover,
and bring you endless smiles.

Thank you for giving me the chance
to see you and become
a part of my life.

Happy Birthday Jyoshna ❤️`;



    const message = document.getElementById("message");

    message.textContent = "";

    let i = 0;

    const typing = setInterval(() => {

        message.textContent += text.charAt(i);

        i++;

        if (i >= text.length) {

            clearInterval(typing);

            setTimeout(() => {

                startBirthday();

            }, 4000);

        }

    }, 45);
}

// ================================
// BIRTHDAY
// ================================

function startBirthday() {

    historyStack.push("letterPage");

    playMusic("birthday.mp3");

    showPage("birthdayPage");

    const text = "HAPPY BIRTHDAY JYOSHNA ❤️🎂";

    const element = document.getElementById("birthdayText");

    element.textContent = "";

    let i = 0;

    const type = setInterval(() => {

        element.textContent = text.substring(0, i);

        i++;

        if (i > text.length) {

            clearInterval(type);

            confetti({
                particleCount: 400,
                spread: 360
            });

            setTimeout(() => {

                startFinal();

            }, 3000);

        }

    }, 120);
}

// ================================
// FINAL
// ================================

function startFinal() {

    historyStack.push("birthdayPage");

    playMusic("final.mpeg");

    showPage("finalPage");

    confetti({

        particleCount: 500,
        spread: 360,
        origin: { y: 0.5 }

    });
}

// ================================
// FLOATING HEARTS
// ================================

setInterval(() => {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-40px";
    heart.style.fontSize = (20 + Math.random() * 20) + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "9999";

    document.body.appendChild(heart);

    let y = -40;

    const move = setInterval(() => {

        y += 3;

        heart.style.bottom = y + "px";
        heart.style.transform =
            `translateX(${Math.sin(y / 30) * 20}px)`;

        if (y > window.innerHeight + 100) {

            clearInterval(move);

            heart.remove();

        }

    }, 25);

}, 800);

// ================================
// ENTER KEY
// ================================

document.addEventListener("DOMContentLoaded", () => {

    const pin = document.getElementById("pin");

    pin.addEventListener("keypress", e => {

        if (e.key === "Enter") {

            checkPin();

        }

    });

});

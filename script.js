/* =========================================================
   PRELOADER
========================================================= */

window.addEventListener("load", () => {

    const preloader =
        document.getElementById("preloader");

    setTimeout(() => {

        preloader.classList.add("hide");

    }, 700);

});


/* =========================================================
   COUNTDOWN
========================================================= */

/*
    Wedding date:
    14 September 2026
    9:30 AM
    Sri Lanka timezone = UTC +05:30

    ISO format:
    2026-09-14T09:30:00+05:30
*/

const weddingDate =
    new Date("2026-09-14T09:30:00+05:30").getTime();


const daysElement =
    document.getElementById("days");

const hoursElement =
    document.getElementById("hours");

const minutesElement =
    document.getElementById("minutes");

const secondsElement =
    document.getElementById("seconds");

const countdownMessage =
    document.getElementById("countdownMessage");


function updateCountdown() {

    const now =
        new Date().getTime();

    const distance =
        weddingDate - now;


    if (distance <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        countdownMessage.textContent =
            "Today is the day! ❤️";

        return;
    }


    const days =
        Math.floor(
            distance /
            (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (distance %
                (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );


    const minutes =
        Math.floor(
            (distance %
                (1000 * 60 * 60)) /
            (1000 * 60)
        );


    const seconds =
        Math.floor(
            (distance %
                (1000 * 60)) /
            1000
        );


    daysElement.textContent =
        String(days).padStart(2, "0");

    hoursElement.textContent =
        String(hours).padStart(2, "0");

    minutesElement.textContent =
        String(minutes).padStart(2, "0");

    secondsElement.textContent =
        String(seconds).padStart(2, "0");


    countdownMessage.textContent =
        "Every second brings us closer...";
}


updateCountdown();


setInterval(
    updateCountdown,
    1000
);


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(
                        entry.target
                    );
                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    observer.observe(element);

});


/* =========================================================
   BACK TO TOP
========================================================= */

const backToTop =
    document.getElementById("backToTop");


window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }
);


backToTop.addEventListener(
    "click",
    () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);


/* =========================================================
   BACKGROUND MUSIC
========================================================= */

const music =
    document.getElementById("weddingMusic");

const musicToggle =
    document.getElementById("musicToggle");


let musicPlaying = false;


musicToggle.addEventListener(
    "click",
    async () => {

        if (!musicPlaying) {

            try {

                await music.play();

                musicPlaying = true;

                musicToggle.innerHTML =
                    '<i class="fa-solid fa-volume-high"></i>';

            } catch (error) {

                console.log(
                    "Music could not be played automatically."
                );

            }

        } else {

            music.pause();

            musicPlaying = false;

            musicToggle.innerHTML =
                '<i class="fa-solid fa-volume-xmark"></i>';

        }

    }
);


/* =========================================================
   IMAGE ERROR FALLBACK
========================================================= */

const images =
    document.querySelectorAll("img");


images.forEach(img => {

    img.addEventListener(
        "error",
        () => {

            img.style.background =
                "linear-gradient(135deg, #e7f0e5, #ffffff)";

            img.style.objectFit =
                "cover";

            img.removeAttribute("src");

        }
    );

});


/* =========================================================
   GENTLE HERO PARALLAX
========================================================= */

const hero =
    document.querySelector(".hero");


window.addEventListener(
    "scroll",
    () => {

        if (window.innerWidth > 700) {

            const scroll =
                window.scrollY;

            hero.style.backgroundPosition =
                `center ${scroll * 0.15}px`;

        }

    }
);


/* =========================================================
   PREVENT EMPTY MUSIC FILE ERROR
========================================================= */

music.addEventListener(
    "error",
    () => {

        musicToggle.style.display =
            "none";

    }
);
// ============================================================
// CONFIGURACIÓN
// ============================================================

const heartsContainer =
    document.getElementById("hearts-container");

const noButton =
    document.getElementById("noButton");

const heartSymbols = [
    "❤️",
    "💕",
    "💗",
    "💖",
    "💘"
];


// ============================================================
// CAMBIAR DE PANTALLA
// ============================================================

function nextScreen(number) {

    const screens =
        document.querySelectorAll(".screen");

    screens.forEach(screen => {

        screen.classList.remove("active");

    });

    const next =
        document.getElementById(
            "screen" + number
        );

    if (next) {

        next.classList.add("active");

    }
}


// ============================================================
// CORAZONES FLOTANTES
// ============================================================

function createHeart() {

    const heart =
        document.createElement("div");

    heart.classList.add("heart");

    heart.textContent =
        heartSymbols[
            Math.floor(
                Math.random() *
                heartSymbols.length
            )
        ];

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        (12 + Math.random() * 15) + "px";

    heart.style.animationDuration =
        (6 + Math.random() * 6) + "s";

    heartsContainer.appendChild(
        heart
    );

    setTimeout(() => {

        heart.remove();

    }, 13000);
}


// Crear corazones continuamente

setInterval(
    createHeart,
    700
);


// ============================================================
// BOTÓN "NO"
// ============================================================

// Posiciones posibles para que el botón escape

const noPositions = [

    {
        left: "5%",
        top: "10%"
    },

    {
        left: "55%",
        top: "5%"
    },

    {
        left: "30%",
        top: "60%"
    },

    {
        left: "65%",
        top: "65%"
    },

    {
        left: "10%",
        top: "55%"
    },

    {
        left: "45%",
        top: "35%"
    },

    {
        left: "70%",
        top: "25%"
    }

];


let lastPosition = -1;


// ============================================================
// MOVER BOTÓN NO
// ============================================================

function moveNoButton() {

    let randomPosition;

    do {

        randomPosition =
            Math.floor(
                Math.random() *
                noPositions.length
            );

    } while (
        randomPosition === lastPosition
    );

    lastPosition =
        randomPosition;

    const position =
        noPositions[randomPosition];

    noButton.style.left =
        position.left;

    noButton.style.top =
        position.top;

    // Pequeña animación

    noButton.style.transform =
        "scale(0.85) rotate(-5deg)";

    setTimeout(() => {

        noButton.style.transform =
            "scale(1) rotate(0deg)";

    }, 180);

}


// ============================================================
// PC — CUANDO EL MOUSE SE ACERCA
// ============================================================

noButton.addEventListener(
    "mouseenter",
    moveNoButton
);


// ============================================================
// TELÉFONO — CUANDO INTENTA TOCARLO
// ============================================================

noButton.addEventListener(
    "touchstart",
    function(event) {

        event.preventDefault();

        moveNoButton();

    },
    {
        passive: false
    }
);


// ============================================================
// SI LOGRA HACER CLICK
// ============================================================

noButton.addEventListener(
    "click",
    function(event) {

        event.preventDefault();

        moveNoButton();

    }
);


// ============================================================
// ACEPTAR
// ============================================================

function acceptProposal() {

    createCelebration();

    // Esperamos un momento para disfrutar
    // la lluvia de corazones

    setTimeout(() => {

        nextScreen(5);

    }, 1200);

}


// ============================================================
// GRAN CELEBRACIÓN
// ============================================================

function createCelebration() {

    const amount = 80;

    for (
        let i = 0;
        i < amount;
        i++
    ) {

        setTimeout(
            createCelebrationHeart,
            i * 20
        );

    }

}


// ============================================================
// CORAZÓN DE CELEBRACIÓN
// ============================================================

function createCelebrationHeart() {

    const heart =
        document.createElement("div");

    heart.classList.add(
        "heart"
    );

    heart.textContent =
        heartSymbols[
            Math.floor(
                Math.random() *
                heartSymbols.length
            )
        ];

    heart.style.position =
        "fixed";

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.bottom =
        "-30px";

    heart.style.fontSize =
        (18 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (2 + Math.random() * 3) + "s";

    heart.style.zIndex =
        "20";

    heartsContainer.appendChild(
        heart
    );

    setTimeout(() => {

        heart.remove();

    }, 6000);

}


// ============================================================
// PANTALLA FINAL
// ============================================================

function finalScreen() {

    createCelebration();

    nextScreen(6);

}
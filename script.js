

const pages = [
    { type: "letter" },
    { type: "year" },
    { type: "days" },
    { type: "kisses" },
    { type: "song" },
    { type: "moments" },

    {
        type: "memory",
        photo: "./img/ft3.jpeg",
        caption: "Salida al cine"
    },
    {
        type: "memory",
        photo: "./img/ft6.jpeg",
        caption: "Tu cumpleaños"
    },
    {
        type: "memory",
        photo: "./img/ft7.jpeg",
        caption: "Primera salida"
    },

    // NUEVAS PANTALLAS
    { type: "month" },
    { type: "inseparable" },
    { type: "awards" },
    { type: "wishes" },

    // LAS TRES PÁGINAS DE TU CARTA
    { type: "letterPage", number: 1 },
    { type: "letterPage", number: 2 },
    { type: "letterPage", number: 3 }
];

const SPOTIFY_LINK =
    "https://open.spotify.com/intl-es/track/6WnMFDIiDJR0Yg9JaBwVQx?si=0b61679b3d624ef3";

let index = 0;
let duration = 8;
let elapsed = 0;
let playing = false;
let last = performance.now();
let counterAnimation = null;

const $ = id => document.getElementById(id);

// MÚSICA DE FONDO: coloca el MP3 junto a index.html
const musica = new Audio("./LNGSHOT - Never Let Go (Sub Español).mp3");
musica.loop = true;
musica.volume = 0.35;

function actualizarBotonMusica() {
    const button = $("musicBtn");
    if (!button) return;

    button.textContent = musica.paused
        ? "♫ Activar música"
        : "♫ Pausar música";
    button.setAttribute("aria-pressed", String(!musica.paused));
}

function iniciarMusica() {
    musica.play()
        .then(actualizarBotonMusica)
        .catch(error => {
            console.warn("El navegador no permitió iniciar la música:", error);
            actualizarBotonMusica();
        });
}

const backgrounds = [
    ["#f5b4c9", "#542d49"],
    ["#f5a0bd", "#542d49"],
    ["#f4c1d2", "#542d49"],
    ["#f6d4df", "#542d49"],
    ["#c4a6e8", "#352248"],
    ["#f5a0bd", "#542d49"],
    ["#f6c4d4", "#542d49"],
    ["#c4a6e8", "#352248"],
    ["#f6c4d4", "#542d49"],
    ["#f5b4c9", "#542d49"],
    ["#e4d5f3", "#542d49"],
    ["#f5c5d5", "#542d49"],
    ["#e4d5f3", "#542d49"],
    ["#f5e5ed", "#75445d"],
    ["#f5e5ed", "#75445d"],
    ["#f5e5ed", "#75445d"]
];

// CREAR ELEMENTOS
function add(className, text, tag = "div") {
    const element = document.createElement(tag);
    element.className = className;

    if (text !== undefined && text !== null) {
        element.textContent = text;
    }

    $("content").appendChild(element);
    return element;
}

// CREAR PANTALLAS
function render() {
    const page = pages[index];
    const card = $("card");
    const content = $("content");

    content.innerHTML = "";

    card.style.background = backgrounds[index][0];
    card.style.color = backgrounds[index][1];

    content.style.animation = "none";
    void content.offsetWidth;
    content.style.animation = "";

    // PANTALLA 1: PORTADA
    if (page.type === "letter") {
        add("eyebrow", "Karen, Josué te ha preparado algo");

        const envelope = add("letter-icon");

        envelope.innerHTML = `
            <div class="envelope"></div>
            <div class="envelope-flap"></div>
            <div class="heart-seal">♥</div>
        `;

        envelope.setAttribute("role", "button");
        envelope.setAttribute("tabindex", "0");
        envelope.setAttribute("aria-label", "Tocar para abrir la carta");

        add("hand", "Para ti");
        add("letter-hint", "TOCA PARA ABRIR LA CARTA");

        envelope.addEventListener("click", next);

        envelope.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                next();
            }
        });
    }

    // PANTALLA 2: MI AÑO CONTIGO
    if (page.type === "year") {
        add("eyebrow", "UN AÑO LLENO DE RECUERDOS");
        add("hand", "Mi año contigo");

        const photo = document.createElement("img");
        photo.className = "year-photo";
        photo.src = "./img/ft2.jpeg";
        photo.alt = "Nuestro recuerdo de 2026";

        photo.onerror = () => {
            photo.alt = "No se encontró ft2.jpeg";
        };

        content.appendChild(photo);
        add("year", "2026");
    }

    // PANTALLA 3: DÍAS
    if (page.type === "days") {
        add("eyebrow", "CADA DÍA CONTIGO");
        add("hand", "hemos pasado");

        const heart = add("heart-counter", "♥");
        const number = add("counter-number", "0");

        add("days", "días");
        add("small-copy", "son 20.40 horas aguantándome");

        animateDays(number, heart);
    }

    // PANTALLA 4: BESOS
    if (page.type === "kisses") {
        add("hand", "Primero...");
        add("rule", "");

        const layout = add("number-layout");

        const number = document.createElement("div");
        number.className = "big-number";
        number.textContent = "1,280";

        const small = document.createElement("div");
        small.className = "small-number";
        small.textContent = "besos (aprox.)";

        layout.append(number, small);
    }

    // PANTALLA 5: CANCIÓN
    if (page.type === "song") {
        add("eyebrow", "NUESTRO PEQUEÑO RINCÓN");
        add("hand", "Nuestra canción");

        const vinyl = add("vinyl");

        const center = document.createElement("div");
        center.className = "vinyl-center";
        center.textContent = "♥";
        vinyl.appendChild(center);

        const link = add(
            "spotify-button",
            "▶ ESCUCHAR EN SPOTIFY",
            "a"
        );

        link.href = SPOTIFY_LINK;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        add("song-name", "Lullaby Remix");
    }

    // PANTALLA 6: MOMENTOS
    if (page.type === "moments") {
        add("moments-title", "Nuestros 3");
        add("moments-subtitle", "momentos");

        const list = add("moment-list");

        const moments = [
            ["3", "Salida al cine"],
            ["2", "Tu cumpleaños"],
            ["1", "Primera salida"]
        ];

        moments.forEach(([number, text]) => {
            const item = document.createElement("div");
            item.className = "moment-item";

            const num = document.createElement("span");
            num.textContent = number;

            const name = document.createElement("div");
            name.textContent = text;

            item.append(num, name);
            list.appendChild(item);
        });
    }

    // PANTALLAS 7, 8 Y 9: FOTOGRAFÍAS
    if (page.type === "memory") {
        add("moments-title", "Nuestros 3");
        add("moments-subtitle", "momentos");

        const photo = document.createElement("img");
        photo.className = "memory-photo";
        photo.src = page.photo;
        photo.alt = page.caption;

        photo.onerror = () => {
            photo.alt = `No se encontró ${page.photo}`;
        };

        content.appendChild(photo);
        add("memory-caption", page.caption);
    }

    // PANTALLA 10: NUESTRO MES
    if (page.type === "month") {
        add("eyebrow", "nuestro mes");
        add("hand", "noviembre");

        add(
            "month-copy",
            "por que todo lo bueno es contigo y solo contigo"
        );
    }

    // PANTALLA 11: LOS INSEPARABLES
    if (page.type === "inseparable") {
        add("eyebrow", "somos...");
        add("hand", "Los inseparables");

        const hearts = add("inseparable-hearts");
        hearts.innerHTML = `
            <span class="heart-big">♥</span>
            <span class="heart-small">♥</span>
        `;

        add(
            "month-copy",
            "si no estais juntos estan mandando audios"
        );
    }

    // PANTALLA 12: PREMIOS DEL AÑO
    if (page.type === "awards") {
        add("hand", "premios del año");

        const list = add("awards-list");

        const awards = [
            {
                title: 'Premio a quien dice "lo que tú quieras y no sea cierto"',
                result: "Josue"
            },
            {
                title: "Premio a quien se enfada con hambre",
                result: "Josué "
            },
            {
                title: "Premio a quien dice perdón primero",
                result: "Los dos"
            }
        ];

        awards.forEach((award, i) => {
            const item = document.createElement("div");
            item.className = "award-item";

            const number = document.createElement("span");
            number.className = "award-number";
            number.textContent = `0${i + 1}`;

            const details = document.createElement("div");
            details.className = "award-details";

            const title = document.createElement("div");
            title.className = "award-title";
            title.textContent = award.title;

            const result = document.createElement("div");
            result.className = "award-result";
            result.textContent = award.result;

            details.append(title, result);
            item.append(number, details);
            list.appendChild(item);
        });
    }

    // PANTALLA 13: PARA 2027
    if (page.type === "wishes") {
        add("eyebrow", "para 2027");
        add("hand", "quiero...");

        const list = add("wishes-list");

        const wishes = [
            "Un viaje los dos",
            "Poder llevarte a comer",
            "Tener un 2028 y una vida feliz contigo"
        ];

        wishes.forEach(text => {
            const item = document.createElement("div");
            item.className = "wish-item";

            const heart = document.createElement("span");
            heart.textContent = "♥";

            const wish = document.createElement("p");
            wish.textContent = text;

            item.append(heart, wish);
            list.appendChild(item);
        });
    }

    // PANTALLAS 14, 15 Y 16: CARTA PARA KAREN
    if (page.type === "letterPage") {
        add("eyebrow", "Una carta para ti");

        const letterParts = {
            1: `No sé si alguna vez voy a encontrar las palabras suficientes para explicarte cuánto te amo, porque sinceramente siento que cualquier cosa que te diga se queda corta comparada con todo lo que llevo dentro. Te amo muchísimo, más de lo que a veces puedo expresar, más de lo que mis palabras pueden explicar y muchísimo más de lo que quizá imaginas.

Te amo por quien eres, por tu forma de ser, por tu manera de hablar, por tus ocurrencias, por tus enojos, por tus sonrisas y hasta por esos pequeños detalles que quizá tú no notas, pero que para mí te hacen ser alguien tan especial. Amo cada parte de ti, incluso aquellas que a veces te cuesta aceptar. No necesito que seas perfecta, porque para mí lo bonito de ti está precisamente en que eres tú.`,
            2: `Quiero que sepas que no eres una persona más en mi vida. Eres alguien a quien quiero en mis días, en mis planes, en mis momentos buenos y también en los difíciles. Eres esa persona con la que quisiera compartir mis logros, mis problemas, mis tonterías y hasta los momentos más simples. Porque no se trata solamente de estar contigo cuando todo está bien, sino de querer seguir eligiéndote incluso cuando las cosas se complican.

No tienes idea de cuánto significas para mí. Si pudiera pedir algo, sería tener la oportunidad de seguir conociéndote, seguir enamorándome de ti y seguir encontrando razones para elegirte todos los días. Quisiera hacerte sentir amada, valorada, escuchada y, sobre todo, demostrarte que eres alguien por quien vale la pena esforzarse.`,
            3: `Te amo por lo que eres, por lo que provocas en mí y por todo lo bonito que representa tenerte en mi vida. Y si algo quiero que nunca dudes, es que mis sentimientos por ti son sinceros. No sabes cuánto te quiero, cuánto te extraño y cuánto deseo que seas tú con quien pueda compartir tantas cosas.

Simplemente te amo. Y si pudiera volver a elegir, volvería a elegirte a ti, una y mil veces. ❤️`
        };

        const paper = add("letter-paper");
        const text = document.createElement("div");
        text.className = "letter-editor letter-text";
        text.textContent = letterParts[page.number];
        paper.appendChild(text);

        add("letter-page-number", `Página ${page.number} de 3`);
    }

    $("current").textContent =
        String(index + 1).padStart(2, "0");

    $("total").textContent =
        String(pages.length).padStart(2, "0");

    makeSegments();
    update();
}

// ANIMACIÓN DE LOS DÍAS
function animateDays(number, heart) {
    if (counterAnimation) {
        cancelAnimationFrame(counterAnimation);
    }

    const start = performance.now();
    const animationDuration = 2200;

    function animate(now) {
        const progress = Math.min(
            (now - start) / animationDuration,
            1
        );

        const eased = 1 - Math.pow(1 - progress, 3);
        number.textContent = Math.floor(eased * 85);

        const scale = 0.7 + eased * 0.65;
        heart.style.transform = `scale(${scale})`;

        if (progress < 1) {
            counterAnimation = requestAnimationFrame(animate);
        } else {
            number.textContent = "85";
            heart.style.transform = "scale(1.35)";
        }
    }

    counterAnimation = requestAnimationFrame(animate);
}

// BARRA DE PROGRESO
function makeSegments() {
    const container = $("segments");
    container.innerHTML = "";

    pages.slice(1).forEach((page, i) => {
        const button = document.createElement("button");
        button.className = "segment";
        button.title = `Pantalla ${i + 2}`;

        const fill = document.createElement("div");
        fill.className = "fill";

        button.appendChild(fill);

        button.addEventListener("click", () => {
            go(i + 1);
        });

        container.appendChild(button);
    });
}

// ACTUALIZAR CONTROLES
function update() {
    const timedPage = index > 0;
    const isLetter = pages[index].type === "letterPage";

    if (!timedPage) {
        $("timer").textContent = "TOCA LA CARTA";
    } else if (isLetter) {
        $("timer").textContent = "TU CARTA · SIN TEMPORIZADOR";
    } else if (!playing) {
        $("timer").textContent = "PAUSADO";
    } else {
        const remaining = Math.max(0, duration - elapsed);

        $("timer").textContent =
            `SIGUIENTE EN ${remaining.toFixed(1)} s`;
    }

    [...$("segments").children].forEach((button, i) => {
        const fill = button.querySelector(".fill");

        if (i < index - 1) {
            fill.style.width = "100%";
        } else if (i === index - 1 && index > 0) {
            fill.style.width =
                `${Math.min(elapsed / duration, 1) * 100}%`;
        } else {
            fill.style.width = "0%";
        }
    });

    $("play").disabled = index === 0 || isLetter;
}

// CAMBIAR DE PANTALLA
function go(newIndex) {
    const targetIndex = Math.max(0, Math.min(newIndex, pages.length - 1));

    // La primera interacción que abre la carta inicia la música.
    if (index === 0 && targetIndex > 0 && musica.paused) {
        iniciarMusica();
    }

    index = targetIndex;
    elapsed = 0;

    const isLetter = pages[index].type === "letterPage";

    playing = index !== 0 && !isLetter;

    $("play").textContent = playing
        ? "Ⅱ Pausar"
        : "▶ Continuar";

    render();
    last = performance.now();
}

// SIGUIENTE Y ANTERIOR
function next() {
    if (index < pages.length - 1) {
        go(index + 1);
    } else {
        go(0);
    }
}

function prev() {
    if (index > 0) {
        go(index - 1);
    }
}

// TEMPORIZADOR
function frame(now) {
    const delta = Math.min((now - last) / 1000, 0.1);
    last = now;

    if (playing && index > 0) {
        elapsed += delta;

        if (elapsed >= duration) {
            next();
        } else {
            update();
        }
    }

    requestAnimationFrame(frame);
}

// BOTONES DE NAVEGACIÓN
$("nextBtn").addEventListener("click", next);
$("prevBtn").addEventListener("click", prev);

// REINICIAR
$("restart").addEventListener("click", () => {
    go(0);
});

// PAUSAR Y REANUDAR
$("play").addEventListener("click", () => {
    if (index === 0 || pages[index].type === "letterPage") return;

    playing = !playing;

    $("play").textContent = playing
        ? "Ⅱ Pausar"
        : "▶ Continuar";

    last = performance.now();
    update();
});

// CAMBIAR DURACIÓN
$("speed").addEventListener("click", () => {
    duration = duration === 8
        ? 12
        : duration === 12
            ? 5
            : 8;

    elapsed = 0;
    $("speed").textContent = `◷ ${duration} s`;

    update();
});

// CONTROL DE MÚSICA
$("musicBtn").addEventListener("click", event => {
    event.stopPropagation();

    if (musica.paused) {
        iniciarMusica();
    } else {
        musica.pause();
        actualizarBotonMusica();
    }
});

// Mantener el texto del botón sincronizado si el audio termina o falla.
musica.addEventListener("play", actualizarBotonMusica);
musica.addEventListener("pause", actualizarBotonMusica);
musica.addEventListener("ended", actualizarBotonMusica);

// TECLADO
document.addEventListener("keydown", event => {
    if (
        event.target.tagName === "A" ||
        event.target.tagName === "BUTTON" ||
        event.target.isContentEditable
    ) {
        return;
    }

    if (event.key === "ArrowRight") next();
    if (event.key === "ArrowLeft") prev();

    if (event.code === "Space") {
        event.preventDefault();

        if (index === 0) {
            next();
        } else if (pages[index].type !== "letterPage") {
            $("play").click();
        }
    }
});

// DESLIZAR EN CELULAR
let touchStartX = 0;

$("viewer").addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

$("viewer").addEventListener("touchend", event => {
    const touchEndX = event.changedTouches[0].clientX;
    const difference = touchEndX - touchStartX;

    if (Math.abs(difference) > 50) {
        if (difference < 0) {
            next();
        } else {
            prev();
        }
    }
}, { passive: true });

// INICIAR
go(0);
requestAnimationFrame(frame);

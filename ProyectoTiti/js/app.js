/* ===================================
   LOADER
=================================== */

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    setTimeout(() => {

        loader.classList.add("hide");

    }, 2000);

});


/* ===================================
   BOTÓN COMENZAR
=================================== */

const startButton = document.getElementById("startButton");

if(startButton){

    startButton.addEventListener("click", () => {

        document
        .querySelector(".gallery")
        .scrollIntoView({
            behavior:"smooth"
        });

    });

}


/* ===================================
   CARRUSEL
=================================== */

const slides = document.querySelector(".slides");

const images = document.querySelectorAll(".slides img");

const captionText = document.getElementById("captionText");

let currentSlide = 0;

const captions = [

    "Mi lugar favorito siempre ha sido contigo.",

    "Cada aventura contigo merece otra más.",

    "Siempre consigues hacer especiales los días normales.",

    "Y todavía nos quedan muchísimos caminos por recorrer.",

    "Las mejores vistas siempre son contigo.",

    "Gracias por todos los recuerdos.",

    "Y por todos los que están por llegar."
];

function changeSlide(){

    currentSlide++;

    if(currentSlide >= images.length){

        currentSlide = 0;

    }

    slides.style.transform =
        `translateX(-${currentSlide * 100}%)`;

    if(captionText){

        captionText.textContent =
            captions[currentSlide];

    }

}

setInterval(changeSlide, 5000);


/* ===================================
   REVEAL ON SCROLL
=================================== */

const revealElements =
document.querySelectorAll(".reveal");

const observer =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},{
    threshold:0.15
});

revealElements.forEach(element => {

    observer.observe(element);

});


/* ===================================
   TERMINAL DESTINO
=================================== */

const discoverButton =
document.getElementById("discoverButton");

const terminal =
document.querySelector(".terminal");

const terminalText =
document.getElementById("terminalText");

const mapSection =
document.getElementById("mapSection");

if(discoverButton){

discoverButton.addEventListener("click", () => {

    discoverButton.style.display = "none";

    terminal.classList.remove("hidden");

    const lines = [

        "Inicializando sistema...",
        "Conectando satélites...",
        "Buscando destino ideal...",
        "Gata leyendo cosas raras...",
        "Analizando nivel de felicidad...",
        "Nivel de felicidad rozando el 100%",
        "Preparando maletas...",
        "No me cabe todo en una sola maleta...",
        "Calculando recuerdos futuros...",
        "",
        "DESTINO ENCONTRADO",
        "",
        "",
        "No es Andalucía...",
        "Pero tiene playa y SOL también...",
        "Costa da Caparica 🇵🇹, volviendo al origen"
    ];

    let line = 0;

    function typeLine(){

        if(line >= lines.length){

            setTimeout(() => {

                mapSection.classList.remove("hidden");

                mapSection.scrollIntoView({
                    behavior:"smooth"
                });

            },1000);

            return;

        }

        terminalText.textContent +=
            lines[line] + "\n";

        line++;

        setTimeout(typeLine, 900);

    }

    typeLine();

});

}


/* ===================================
   CUENTA ATRÁS
=================================== */


/*
CAMBIA ESTA FECHA
POR LA FECHA DEL VIAJE
*/

const tripDate =
new Date("2026-08-21T08:00:00").getTime();


function updateCountdown(){

    const now = new Date().getTime();

    const distance =
    tripDate - now;

    const days =
    Math.floor(distance /
    (1000*60*60*24));

    const hours =
    Math.floor(
    (distance %
    (1000*60*60*24))
    /
    (1000*60*60));

    const minutes =
    Math.floor(
    (distance %
    (1000*60*60))
    /
    (1000*60));

    const seconds =
    Math.floor(
    (distance %
    (1000*60))
    /
    1000);

    document.getElementById("days").textContent =
        days.toString().padStart(2,"0");

    document.getElementById("hours").textContent =
        hours.toString().padStart(2,"0");

    document.getElementById("minutes").textContent =
        minutes.toString().padStart(2,"0");

    document.getElementById("seconds").textContent =
        seconds.toString().padStart(2,"0");

}

updateCountdown();

setInterval(updateCountdown,1000);


/* ===================================
   MENSAJE OCULTO CONSOLA
=================================== */

console.log(
"%c❤️ Si estás leyendo esto...",
"font-size:24px;font-weight:bold;color:#d63384;"
);

console.log(
"%c...es porque eres la mejor casualidad de mi vida.",
"font-size:18px;"
);

console.log(
"%cDestino desbloqueado: Costa da Caparica 🇵🇹",
"font-size:18px;"
);


/* ===================================
   KONAMI CODE
=================================== */

let konami = [];

const code = [

"ArrowUp",
"ArrowUp",
"ArrowDown",
"ArrowDown",
"ArrowLeft",
"ArrowRight",
"ArrowLeft",
"ArrowRight",
"b",
"a"

];

window.addEventListener("keydown",(e)=>{

    konami.push(e.key);

    konami =
    konami.slice(-code.length);

    if(
        JSON.stringify(konami) ===
        JSON.stringify(code)
    ){

        alert(
`❤️ Developer Mode Enabled

const girlfriend = "La mejor";
const destination = "Caparica";
const happiness = Infinity;
`
        );

    }

});
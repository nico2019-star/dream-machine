const spinBtn = document.getElementById("spinBtn");

const slot1 = document.getElementById("slot1");
const slot2 = document.getElementById("slot2");
const slot3 = document.getElementById("slot3");

const resultText = document.getElementById("resultText");

const emojis = [
    "💖",
    "🌙",
    "✨",
    "🌸",
    "🧸",
    "💫",
    "🎀",
    "☁️",
    "🌌",
    "💌"
];

const results = [

    "🌸 Destino detectado: una noche viendo estrellas juntos ✨",

    "💖 Resultado: abrazo infinito desbloqueado 🥺",

    "🌙 La máquina predice muchos besitos y risas 💕",

    "☁️ Universo compatible encontrado 💫",

    "🧸 Energía romántica al máximo 💗",

    "✨ Ella acaba de desbloquear el final feliz 💖",

    "🌌 Conexión emocional detectada 💞"

];

/* GIRAR */

spinBtn.addEventListener("click", ()=>{

    spinSlots();

});

/* SLOTS */

function spinSlots(){

    let count = 0;

    const spin = setInterval(()=>{

        slot1.innerHTML =
        emojis[Math.floor(Math.random()*emojis.length)];

        slot2.innerHTML =
        emojis[Math.floor(Math.random()*emojis.length)];

        slot3.innerHTML =
        emojis[Math.floor(Math.random()*emojis.length)];

        animateSlots();

        count++;

        if(count > 20){

            clearInterval(spin);

            showResult();

            createParticles();

        }

    },100);

}

/* ANIMACION */

function animateSlots(){

    const slots = document.querySelectorAll(".slot");

    slots.forEach((slot)=>{

        slot.animate([
            {transform:"scale(1) rotate(0deg)"},
            {transform:"scale(1.08) rotate(5deg)"},
            {transform:"scale(1) rotate(0deg)"}
        ],{
            duration:150
        });

    });

}

/* RESULTADO */

function showResult(){

    const random =
    results[Math.floor(Math.random()*results.length)];

    resultText.innerText = random;

}

/* PARTICULAS */

function createParticles(){

    for(let i=0;i<35;i++){

        const particle = document.createElement("div");

        particle.innerHTML =
        emojis[Math.floor(Math.random()*emojis.length)];

        particle.style.position = "absolute";

        particle.style.left =
        Math.random()*window.innerWidth+"px";

        particle.style.top =
        Math.random()*window.innerHeight+"px";

        particle.style.fontSize =
        Math.random()*25+15+"px";

        particle.style.pointerEvents = "none";

        document.body.appendChild(particle);

        particle.animate([
            {
                transform:"translateY(0px) scale(1)",
                opacity:1
            },
            {
                transform:"translateY(-150px) scale(1.8)",
                opacity:0
            }
        ],{
            duration:1800
        });

        setTimeout(()=>{
            particle.remove();
        },1800);

    }

}
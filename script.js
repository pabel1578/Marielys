const typingElement = document.getElementById("typing");
const nextBtn = document.getElementById("nextBtn");
const choicesDiv = document.getElementById("choices");
const finalSurprise = document.getElementById("finalSurprise");
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Pasos interactivos
let currentStep = 0;
const steps = [
  { text: "Hola Marielys 😘\nHoy quiero hacerte un pequeño juego especial 💕" },
  { text: "Primera pregunta:\n¿Qué crees que admiro más de ti?",
    choices: [
      { text: "Tu sonrisa hermosa 😍", correct: true },
      { text: "Lo trabajadora que eres 💪", correct: true },
      { text: "Tu fuerza y valentía ✨", correct: true }
    ]
  },
  { text: "¡Exacto! Admiro todo eso en ti 💖" },
  { text: "🐾 Lexy dice: '¿Quién es la humana más increíble de todas?' → Tú, Marielys 💖'" },
  { text: "Última sorpresa...\nPrepárate para algo increíble 🎉" }
];

// Frases motivadoras finales
const finalMessages = [
  "Marielys, tu sonrisa ilumina todo a tu alrededor ✨",
  "Eres fuerte, valiente y admirable 💪",
  "Tu dedicación inspira a todos los que te rodean 💖",
  "Eres única, hermosa y especial 🌹",
  "Confío en ti y sé que puedes lograr todos tus sueños 🌟",
  "Tu bondad y generosidad hacen del mundo un lugar mejor 💕",
  "Nunca olvides que eres increíble y valiosa ✨",
  "Sigue brillando y nunca dejes de sonreír 😍",
  "Marielys, eres inspiración y alegría para todos 🐾"
];

// Función de typing
function typeMessage(text, callback) {
  typingElement.textContent = "";
  let i = 0;
  const interval = setInterval(() => {
    typingElement.textContent += text.charAt(i);
    i++;
    if (i === text.length) {
      clearInterval(interval);
      if (callback) callback();
    }
  }, 40);
}

// Mostrar pasos
function showStep() {
  choicesDiv.innerHTML = "";
  nextBtn.style.display = "inline-block";

  if (currentStep < steps.length) {
    const step = steps[currentStep];

    if (currentStep === 3) {
      typingElement.textContent = "";
      typeMessage(step.text, () => {
        nextBtn.style.display = "inline-block";
      });
      return;
    }

    if (step.choices) {
      typeMessage(step.text, () => {
        step.choices.forEach(choice => {
          const btn = document.createElement("button");
          btn.className = "btn";
          btn.textContent = choice.text;
          btn.onclick = () => {
            currentStep++;
            showStep();
          };
          choicesDiv.appendChild(btn);
        });
        nextBtn.style.display = "none";
      });
    } else {
      typeMessage(step.text);
    }

  } else {
    // Mostrar sorpresa final
    document.querySelector(".container").style.display = "none";
    finalSurprise.classList.remove("hidden");

    const phrasesContainer = document.getElementById("motivationalPhrases");
    phrasesContainer.innerHTML = "";

    finalMessages.forEach((msg, index) => {
      setTimeout(() => {
        const p = document.createElement("p");
        p.className = "phrase";
        p.textContent = msg;
        phrasesContainer.appendChild(p);

        setTimeout(() => {
          p.style.opacity = "1";
          p.style.transform = "translateY(0)";
        }, 50);
      }, index * 2000);
    });

    startConfetti();
    generateHearts();
  }
}

// Botón Next
nextBtn.addEventListener("click", () => {
  currentStep++;
  showStep();
});

// Confeti
const pieces = Array.from({ length: 300 }).map(() => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 6 + 2,
  d: Math.random() * 0.5 + 0.5,
  color: `hsl(${Math.random() * 360}, 100%, 50%)`
}));

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pieces.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, false);
    ctx.fillStyle = p.color;
    ctx.fill();
    p.y += p.d;
    if (p.y > canvas.height) {
      p.y = -10;
      p.x = Math.random() * canvas.width;
    }
  });
}

function startConfetti() {
  setInterval(drawConfetti, 20);
}

// Corazones flotando
function generateHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 20 + "px";
    heart.style.animationDuration = Math.random() * 3 + 3 + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }, 500);
}

// Iniciar primer paso
showStep();

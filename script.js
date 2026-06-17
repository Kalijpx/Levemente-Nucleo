const CONSULTORIO_WHATSAPP = "5562993899641";

const form = document.querySelector("#appointmentForm");
const nav = document.querySelector(".main-nav");
const menuToggle = document.querySelector(".menu-toggle");
const formStatus = document.querySelector("#formStatus");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const data = new FormData(form);
  const patient = {
    name: data.get("name").trim()
  };

  const whatsappMessage = [
    "Olá, tudo bem?",
    `Meu nome é ${patient.name}.`,
    "Gostaria de agendar uma consulta no consultório. Poderiam me informar os horários disponíveis?"
  ].join("\n");

  const url = `https://wa.me/${CONSULTORIO_WHATSAPP}?text=${encodeURIComponent(whatsappMessage)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  setFormStatus("Mensagem pronta. Confirme o envio na janela do WhatsApp.", "success");
});

function setFormStatus(message, type) {
  formStatus.textContent = message;
  formStatus.dataset.status = type;
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const canvas = document.querySelector("#heroCanvas");
const context = canvas.getContext("2d");
const particles = [];
const colors = ["rgba(104, 179, 146, 0.55)", "rgba(223, 141, 146, 0.42)", "rgba(212, 168, 67, 0.34)"];

function resizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = canvas.parentElement.offsetHeight * window.devicePixelRatio;
  context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

function createParticles() {
  particles.length = 0;
  const total = Math.min(44, Math.floor(window.innerWidth / 28));

  for (let index = 0; index < total; index += 1) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * canvas.parentElement.offsetHeight,
      radius: 2 + Math.random() * 5,
      speed: 0.22 + Math.random() * 0.48,
      drift: -0.25 + Math.random() * 0.5,
      color: colors[index % colors.length]
    });
  }
}

function drawParticles() {
  const height = canvas.parentElement.offsetHeight;
  context.clearRect(0, 0, window.innerWidth, height);

  particles.forEach((particle) => {
    particle.y -= particle.speed;
    particle.x += particle.drift;

    if (particle.y < -20) {
      particle.y = height + 20;
      particle.x = Math.random() * window.innerWidth;
    }

    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fillStyle = particle.color;
    context.fill();
  });

  requestAnimationFrame(drawParticles);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  createParticles();
});

resizeCanvas();
createParticles();
drawParticles();


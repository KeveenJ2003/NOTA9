(function () {
  const cfg = window.CARTA_CONFIG || {};

  // Aplicar tema de color elegido en config.js
  const temasValidos = ["rosa", "lavanda", "durazno"];
  const tema = temasValidos.includes(cfg.tema) ? cfg.tema : "rosa";
  document.body.setAttribute("data-tema", tema);

  // Referencias del DOM
  const badgeText = document.getElementById("badgeText");
  const titleText = document.getElementById("titleText");
  const subtitleText = document.getElementById("subtitleText");
  const envelopeTo = document.getElementById("envelopeTo");
  const letterDate = document.getElementById("letterDate");
  const letterTag = document.getElementById("letterTag");
  const letterTo = document.getElementById("letterTo");
  const letterGreeting = document.getElementById("letterGreeting");
  const letterBody = document.getElementById("letterBody");
  const letterFinal = document.getElementById("letterFinal");
  const letterFrom = document.getElementById("letterFrom");
  const surpriseBtnText = document.getElementById("surpriseBtnText");
  const closeBtn = document.getElementById("closeBtn");

  const envelopeStage = document.getElementById("envelopeStage");
  const envelopeButton = document.getElementById("envelopeButton");
  const letterCard = document.getElementById("letterCard");
  const surpriseBtn = document.getElementById("surpriseBtn");
  const surpriseMessage = document.getElementById("surpriseMessage");
  const ambientLayer = document.getElementById("ambientLayer");
  const burstLayer = document.getElementById("burstLayer");

  // Rellenar contenido desde config.js
  if (cfg.etiqueta) {
    badgeText.textContent = cfg.etiqueta;
    letterTag.textContent = cfg.etiqueta;
  }
  if (cfg.tituloInicio) {
    titleText.textContent = cfg.tituloInicio;
    document.title = cfg.tituloInicio;
  }
  if (cfg.subtituloInicio) subtitleText.textContent = cfg.subtituloInicio;
  if (cfg.destinatario) {
    envelopeTo.textContent = cfg.destinatario;
    letterTo.textContent = cfg.destinatario;
  }
  if (cfg.fecha) letterDate.textContent = cfg.fecha;
  if (cfg.saludo) letterGreeting.textContent = cfg.saludo;
  if (cfg.mensajeFinal) letterFinal.textContent = cfg.mensajeFinal;
  if (cfg.remitente) letterFrom.textContent = cfg.remitente;
  if (cfg.textoBotonSorpresa) surpriseBtnText.textContent = cfg.textoBotonSorpresa;
  if (cfg.textoBotonCerrar) closeBtn.textContent = cfg.textoBotonCerrar;

  // Renderizar párrafos de forma segura (textContent)
  const parrafos = Array.isArray(cfg.parrafos) ? cfg.parrafos : [];
  letterBody.innerHTML = "";
  parrafos.forEach(function (texto) {
    const p = document.createElement("p");
    p.textContent = texto;
    letterBody.appendChild(p);
  });

  // Partículas ambientales pastel
  const symbols = ["♥", "♡", "✿", "✦", "·"];
  const rootStyles = getComputedStyle(document.body);
  const colors = [
    rootStyles.getPropertyValue("--particle-1").trim() || "#ff8fb1",
    rootStyles.getPropertyValue("--particle-2").trim() || "#ffc2d4",
    rootStyles.getPropertyValue("--particle-3").trim() || "#e0b3ff",
    rootStyles.getPropertyValue("--particle-4").trim() || "#ffd9a0"
  ];

  function createAmbientParticles() {
    const count = 18;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "ambient-item";
      el.textContent = symbols[i % symbols.length];
      el.style.left = Math.random() * 100 + "%";
      el.style.color = colors[i % colors.length];
      el.style.fontSize = 12 + Math.random() * 16 + "px";
      el.style.setProperty("--dur", 10 + Math.random() * 10 + "s");
      el.style.setProperty("--delay", -Math.random() * 14 + "s");
      el.style.setProperty("--drift", (Math.random() - 0.5) * 80 + "px");
      el.style.setProperty("--rot", (Math.random() - 0.5) * 90 + "deg");
      el.style.setProperty("--max-opacity", (0.35 + Math.random() * 0.35).toFixed(2));
      ambientLayer.appendChild(el);
    }
  }

  function spawnBurst(originEl, count) {
    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "burst-particle";
      el.textContent = symbols[i % symbols.length];
      el.style.left = cx + "px";
      el.style.top = cy + "px";
      el.style.color = colors[i % colors.length];
      el.style.setProperty("--size", 14 + Math.random() * 16 + "px");
      el.style.setProperty("--dur", 0.8 + Math.random() * 0.65 + "s");

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const dist = 70 + Math.random() * 130;
      el.style.setProperty("--tx", Math.cos(angle) * dist + "px");
      el.style.setProperty("--ty", Math.sin(angle) * dist - 40 + "px");
      el.style.setProperty("--rot", (Math.random() - 0.5) * 260 + "deg");

      burstLayer.appendChild(el);
      setTimeout(function () {
        el.remove();
      }, 1500);
    }
  }

  // Abrir el sobre
  let isOpening = false;
  function openEnvelope() {
    if (isOpening || document.body.classList.contains("is-open")) return;
    isOpening = true;
    envelopeStage.classList.add("is-opening");
    spawnBurst(envelopeButton, 22);

    setTimeout(function () {
      document.body.classList.add("is-open");
      envelopeButton.setAttribute("aria-expanded", "true");
      letterCard.setAttribute("aria-hidden", "false");
      window.scrollTo({ top: 0, behavior: "smooth" });
      isOpening = false;
    }, 820);
  }

  // Cerrar el sobre para volver a abrirlo
  function closeEnvelope() {
    document.body.classList.remove("is-open");
    envelopeStage.classList.remove("is-opening");
    envelopeButton.setAttribute("aria-expanded", "false");
    letterCard.setAttribute("aria-hidden", "true");
    surpriseMessage.textContent = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Mensajes extra del botón sorpresa
  const extras = Array.isArray(cfg.mensajesExtra) && cfg.mensajesExtra.length
    ? cfg.mensajesExtra
    : ["Te quiero muchísimo."];
  let extraIndex = 0;

  function showSurprise() {
    surpriseMessage.classList.remove("is-popping");
    void surpriseMessage.offsetWidth;
    surpriseMessage.textContent = extras[extraIndex];
    surpriseMessage.classList.add("is-popping");
    extraIndex = (extraIndex + 1) % extras.length;
    spawnBurst(surpriseBtn, 14);
  }

  envelopeButton.addEventListener("click", openEnvelope);
  closeBtn.addEventListener("click", closeEnvelope);
  surpriseBtn.addEventListener("click", showSurprise);

  createAmbientParticles();
})();

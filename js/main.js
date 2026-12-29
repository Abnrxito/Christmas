const $ = s => document.querySelector(s);
$("[data-nombre]").textContent = CONFIG.nombre;
$("[data-firma]").textContent = CONFIG.firma;
iniciarAventura();
iniciarExtras();

// Campanitas generadas con el navegador (sin archivos de audio)
function campanas() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  const a = new Audio();
  [659, 659, 659, 659, 659, 659, 659, 784, 523, 587, 659].forEach((f, i) => {
    const o = a.createOscillator(), v = a.createGain();
    const t = a.currentTime + i * .28 + (i > 2 ? .2 : 0) + (i > 5 ? .2 : 0);
    o.frequency.value = f;
    v.gain.setValueAtTime(.15, t);
    v.gain.exponentialRampToValueAtTime(.001, t + .5);
    o.connect(v).connect(a.destination);
    o.start(t); o.stop(t + .5);
  });
}

$("#regalo").onclick = function () {
  this.disabled = true;
  this.classList.add("abierto");
  campanas();
  lluviaDeCorazones();
  setTimeout(() => {
    $("#portada").hidden = true;
    $("#contenido").hidden = false;
    scrollTo(0, 0);
  }, 1400);
};

// Árbol con esferas
const arbol = $("#arbol");
const colores = ["#e63946", "#ffb703", "#4cc9f0", "#ff70a6"];
arbol.innerHTML = '<div class="estrella">⭐</div>';
let n = 0;
[1, 2, 2, 3].forEach((cantidad, i) => {
  const fila = document.createElement("div");
  fila.className = "fila";
  fila.style.width = 120 + i * 60 + "px";
  for (let j = 0; j < cantidad && n < CONFIG.razones.length; j++, n++) {
    const b = document.createElement("button");
    const razon = CONFIG.razones[n];
    b.className = "esfera";
    b.style.setProperty("--c", colores[n % colores.length]);
    b.setAttribute("aria-label", "Esfera " + (n + 1));
    b.onclick = () => { b.classList.add("vista"); $("#razon").textContent = razon; };
    fila.append(b);
  }
  arbol.append(fila);
});
arbol.insertAdjacentHTML("beforeend", '<div class="tronco"></div>');

// Carta que se escribe sola al ganar
let escrita = false;
iniciarJuego(() => {
  lluviaDeCorazones();
  $("#carta").hidden = false;
  $("#carta").scrollIntoView({ behavior: "smooth" });
  if (escrita) return;
  escrita = true;
  let i = 0;
  const reloj = setInterval(() => {
    $("#texto").textContent = CONFIG.carta.slice(0, ++i);
    if (i >= CONFIG.carta.length) clearInterval(reloj);
  }, 35);
});
$("#corazones").onclick = () => lluviaDeCorazones(90);

// Serie de luces
for (let i = 0; i < 24; i++) {
  const foco = document.createElement("i");
  foco.style.setProperty("--c", colores[i % colores.length]);
  foco.style.animationDelay = (i % 4) * .3 + "s";
  $("#luces").append(foco);
}

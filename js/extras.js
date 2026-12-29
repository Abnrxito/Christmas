// Reproductor, notitas, memorama 
function iniciarExtras() {
  const $ = id => document.getElementById(id);
  const nota = { C: 262, D: 294, E: 330, F: 349, G: 392, A: 440, B: 494, c: 523, d: 587, e: 659, f: 698, g: 784 };
  // cada nota: letra + duración en tiempos
  const temas = {
    "Jingle Bells": "E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2",
    "Noche de paz": "G1.5 A.5 G1 E3 G1.5 A.5 G1 E3 d2 d1 B3 c2 c1 G3",
    "Feliz Navidad (We Wish You)": "G1 c1 c.5 d.5 c.5 B.5 A1 A1 A1 d1 d.5 e.5 d.5 c.5 B1 G1 G1 e1 e.5 f.5 e.5 d.5 c1 A1 G.5 G.5 A1 d1 B1 c2"
  };
  // Reproductor: villancicos generados + tus canciones
  const lista = [
    ...CONFIG.playlist,
    ...Object.entries(temas).map(([titulo, partitura]) => ({ titulo, artista: "Villancico", partitura }))
  ];
  const mp3 = new Audio();
  let actual = 0, synth, reloj, sonando = false;

  function parar() {
    mp3.pause(); clearInterval(reloj);
    if (synth) { synth.close(); synth = null; }
    sonando = false; $("play").textContent = "▶"; $("disco").classList.remove("gira");
  }
  function marcar() {
    sonando = true; $("play").textContent = "⏸"; $("disco").classList.add("gira");
  }
  function tocar(i) {
    parar();
    actual = (i + lista.length) % lista.length;
    const c = lista[actual];
    $("sonando").textContent = `${c.titulo} · ${c.artista}`;
    $("avance").value = 0;
    [...$("playlist").children].forEach((li, n) => li.classList.toggle("activa", n === actual));
    if (c.archivo) {
      mp3.src = c.archivo;
      mp3.play().then(marcar).catch(() => { $("sonando").textContent = "No encontré el archivo " + c.archivo; });
    } else if (c.partitura) sintetizar(c.partitura);
  }
  function sintetizar(partitura) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    synth = new Ctx();
    const inicio = synth.currentTime;
    let t = inicio;
    for (const n of partitura.split(" ")) {
      const o = synth.createOscillator(), v = synth.createGain();
      const dur = parseFloat(n.slice(1)) * .38;
      o.type = "triangle"; o.frequency.value = nota[n[0]];
      v.gain.setValueAtTime(.2, t);
      v.gain.exponentialRampToValueAtTime(.001, t + dur);
      o.connect(v).connect(synth.destination);
      o.start(t); o.stop(t + dur); t += dur;
    }
    marcar();
    reloj = setInterval(() => {
      $("avance").value = (synth.currentTime - inicio) / (t - inicio);
      if (synth.currentTime >= t) tocar(actual + 1);
    }, 200);
  }
  mp3.ontimeupdate = () => { $("avance").value = mp3.currentTime / mp3.duration || 0; };
  mp3.onended = () => tocar(actual + 1);
    // Tocar la barra para adelantar o regresar
  $("avance").style.cursor = "pointer";
  $("avance").style.height = "20px";
  $("avance").onclick = e => {
    if (synth || !mp3.duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    mp3.currentTime = (e.clientX - r.left) / r.width * mp3.duration;
  };
  function agregar(c) {
    const i = $("playlist").children.length;
    const li = document.createElement("li"), b = document.createElement("button");
    b.textContent = `${c.titulo} · ${c.artista}`;
    b.onclick = () => tocar(i);
    li.append(b); $("playlist").append(li);
  }
  lista.forEach(agregar);


  // Frasco de notitas (no repite hasta sacarlas todas)
  let bolsa = [];
  $("frasco").onclick = () => {
    if (!bolsa.length) bolsa = [...CONFIG.notitas];
    $("notita").textContent = bolsa.splice(Math.floor(Math.random() * bolsa.length), 1)[0];
    $("notita").animate([{ transform: "scale(.3) rotate(-12deg)" }, { transform: "none" }], 400);
  };

  // Memorama
  function memorama() {
    const dibujos = ["🎄", "🎅", "⛄", "🎁", "🦌", "🔔", "🍪", "💞"];
    const cartas = [...dibujos, ...dibujos];
    for (let i = cartas.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cartas[i], cartas[j]] = [cartas[j], cartas[i]];
    }
    let abiertas = [], parejas = 0, intentos = 0;
    $("memorama").innerHTML = "";
    $("intentos").textContent = "Encuentra las 8 parejas";
    cartas.forEach(d => {
      const b = document.createElement("button");
      b.className = "ficha"; b.setAttribute("aria-label", "Carta tapada");
      b.onclick = () => {
        if (abiertas.length === 2 || b.textContent) return;
        b.textContent = d; b.classList.add("vuelta"); b.setAttribute("aria-label", d);
        abiertas.push(b);
        if (abiertas.length < 2) return;
        const [x, y] = abiertas;
        $("intentos").textContent = `Intentos: ${++intentos}`;
        if (x.textContent === y.textContent) {
          abiertas = [];
          if (++parejas === 8) { $("intentos").textContent = `¡Lo lograste en ${intentos} intentos! 💞`; lluviaDeCorazones(); }
        } else setTimeout(() => {
          for (const f of [x, y]) { f.textContent = ""; f.classList.remove("vuelta"); f.setAttribute("aria-label", "Carta tapada"); }
          abiertas = [];
        }, 800);
      };
      $("memorama").append(b);
    });
  }
  $("revolver").onclick = memorama;
  memorama();


}

// Minijuego: atrapa estrellas con el gorro. Las bombas quitan una vida.
function iniciarJuego(alGanar) {
  const c = document.getElementById("juego"), g = c.getContext("2d");
  const marcador = document.getElementById("marcador"), boton = document.getElementById("jugar");
  const META = 15;
  const dpr = Math.min(devicePixelRatio || 1, 3);
  c.width = 360 * dpr; c.height = 480 * dpr; g.scale(dpr, dpr);
  let x = 180, vidas = 3, puntos = 0, cosas = [], activo = false, cuadro = 0, antes = 0;

  const mover = e => {
    const r = c.getBoundingClientRect();
    x = Math.max(30, Math.min(330, (e.clientX - r.left) * 360 / r.width));
  };
  c.addEventListener("pointermove", mover);
  c.addEventListener("pointerdown", mover);
  addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") x = Math.max(30, x - 30);
    if (e.key === "ArrowRight") x = Math.min(330, x + 30);
  });

  function dibujar() {
    g.clearRect(0, 0, 360, 480);
    g.textAlign = "center"; g.textBaseline = "middle";
    g.font = "30px serif";
    for (const o of cosas) g.fillText(o.malo ? "💣" : "⭐", o.x, o.y);
    g.font = "18px serif"; g.fillText("❤️".repeat(vidas), 45, 20);
    // gorro navideño
    g.fillStyle = "#c9184a";
    g.beginPath(); g.moveTo(x - 30, 445); g.quadraticCurveTo(x, 390, x + 36, 425); g.lineTo(x + 30, 445); g.fill();
    g.fillStyle = "#fff";
    g.fillRect(x - 34, 442, 68, 14);
    g.beginPath(); g.arc(x + 36, 427, 8, 0, 7); g.fill();
  }

  function ciclo(t) {
    if (!activo) return;
    // mismo ritmo en pantallas de 60 o 120 Hz
    const paso = Math.min((t - antes) / 16.7, 3) || 1;
    antes = t; cuadro += paso;
    if (cuadro > 34) {
      cuadro = 0;
      cosas.push({ x: 25 + Math.random() * 310, y: -20, v: 2.5 + Math.random() * 2, malo: Math.random() < .22 });
    }
    for (const o of cosas) {
      o.y += o.v * paso;
      if (o.y > 415 && o.y < 460 && Math.abs(o.x - x) < 42) {
        if (o.malo) { vidas = Math.max(0, vidas - 1); navigator.vibrate?.(150); }
        else puntos++;
        o.y = 999;
        marcador.textContent = `${puntos} de ${META}`;
      }
    }
    cosas = cosas.filter(o => o.y < 500);
    dibujar();
    if (puntos >= META) {
      activo = false;
      marcador.textContent = "¡Ganaste! Tu carta está abajo 💌";
      boton.textContent = "Jugar otra vez";
      boton.hidden = false;
      alGanar();
    } else if (vidas <= 0) {
      activo = false;
      marcador.textContent = "💥 Te quedaste sin vidas. ¡Inténtalo otra vez!";
      boton.textContent = "Reintentar";
      boton.hidden = false;
    } else requestAnimationFrame(ciclo);
  }

  boton.onclick = () => {
    vidas = 3; puntos = 0; cosas = []; activo = true; antes = performance.now();
    marcador.textContent = `0 de ${META}`;
    boton.hidden = true;
    requestAnimationFrame(ciclo);
  };
  dibujar();
}

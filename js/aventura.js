// Aventura: corre, salta regalos y junta un corazón por cada mes
function iniciarAventura() {
  const c = document.getElementById("aventura"), g = c.getContext("2d");
  const texto = document.getElementById("mensajeMes"), boton = document.getElementById("correr");
  const SUELO = 185, total = CONFIG.meses.length;
  const dpr = Math.min(devicePixelRatio || 1, 3);
  c.width = 360 * dpr; c.height = 220 * dpr; g.scale(dpr, dpr);
  let vidas, y, vy, saltos, obs, cor, meses, golpe, meta, activo = false, antes;

  function reiniciar() {
    y = SUELO; vy = 0; saltos = 0; meses = 0; golpe = 0; vidas = 3; meta = null;
    obs = { x: 430 }; cor = { x: 600 };
  }
  function saltar() {
    if (!activo || saltos >= 2) return;
    vy = -9; saltos++;
  }
  c.addEventListener("pointerdown", e => { e.preventDefault(); saltar(); });
  addEventListener("keydown", e => {
    if (e.code === "Space" && activo) { e.preventDefault(); saltar(); }
  });

  function emoji(t, x, yy, s = 30) {
    g.font = s + "px serif"; g.textAlign = "center"; g.textBaseline = "bottom"; g.fillText(t, x, yy);
  }
  // personaje que mira hacia la derecha
  function corredor(x, yy) {
    g.save(); g.translate(x, 0); g.scale(-1, 1); emoji("🏃", 0, yy, 36); g.restore();
    emoji("❤️", x, yy - 34, 14);
  }
  function dibujar() {
    g.fillStyle = "#0b1e3f"; g.fillRect(0, 0, 360, 220);
    emoji("🌙", 320, 45);
    emoji("🎄", 60, SUELO, 50); emoji("🎄", 250, SUELO, 38);
    g.fillStyle = "#f5f9ff"; g.fillRect(0, SUELO - 4, 360, 40);
    emoji("🎁", obs.x, SUELO);
    if (!meta) emoji("💗", cor.x, 115);
    else { emoji("👩", meta, SUELO, 36); emoji("💞", meta, SUELO - 40, 20); }
    if (golpe <= 0 || Math.floor(golpe / 5) % 2) corredor(60, y);
    g.fillStyle = "#ffd166"; g.font = "16px serif"; g.textAlign = "left";
    g.fillText(`💗 ${meses}/${total}   ${"❤️".repeat(vidas)}`, 10, 25);
  }
  function ciclo(t) {
    const p = Math.min((t - antes) / 16.7, 3) || 1; antes = t;
    vy += .45 * p; y += vy * p;
    if (y >= SUELO) { y = SUELO; vy = 0; saltos = 0; }
    golpe -= p;
    obs.x -= 3.2 * p;
    if (obs.x < -30) obs.x = meta ? -100 : 400 + Math.random() * 200;
    if (!meta) {
      cor.x -= 2.6 * p;
      if (cor.x < -30) cor.x = 420;
      if (Math.abs(cor.x - 60) < 28 && y - 36 < 115 && y > 85) {
        texto.textContent = CONFIG.meses[meses++];
        cor.x = 560;
        if (meses === total) { meta = 440; obs.x = -100; }
      }
    } else meta -= 2 * p;
    if (golpe <= 0 && Math.abs(obs.x - 60) < 26 && y > SUELO - 24) golpe = 60;
    // chocar quita una vida; el regalo se aleja para que no pegue dos veces
    if (golpe === 60) { obs.x += 120; vidas--; navigator.vibrate?.(150); }
    dibujar();
    if (meta && meta <= 95) {
      activo = false;
      texto.textContent = "¡Llegué contigo! Felices 8 meses 💞";
      boton.textContent = "Recorrerlo otra vez";
      boton.hidden = false;
      lluviaDeCorazones();
    } else if (vidas <= 0) {
      activo = false;
      texto.textContent = "Te quedaste sin vidas 💔 ¡Vuelve a intentarlo!";
      boton.textContent = "Reintentar";
      boton.hidden = false;
    } else requestAnimationFrame(ciclo);
  }
  boton.onclick = () => {
    reiniciar(); activo = true; boton.hidden = true;
    texto.textContent = "¡Salta para alcanzar los corazones!";
    antes = performance.now(); requestAnimationFrame(ciclo);
  };
  reiniciar(); dibujar();
}

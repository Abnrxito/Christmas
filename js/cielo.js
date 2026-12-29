// Nieve y corazones sobre toda la página
const cielo = document.getElementById("cielo"), cx = cielo.getContext("2d");
let copos = [], corazones = [];
function medir() {
  cielo.width = innerWidth; cielo.height = innerHeight;
  copos = Array.from({ length: 110 }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 2.5 + .5, v: Math.random() + .3
  }));
}
function lluviaDeCorazones(n = 60) {
  for (let i = 0; i < n; i++) corazones.push({
    x: Math.random() * innerWidth, y: innerHeight + Math.random() * 300,
    v: Math.random() * 2 + 2, s: Math.random() * 20 + 16
  });
}
function nevar() {
  cx.clearRect(0, 0, cielo.width, cielo.height);
  cx.fillStyle = "#fff";
  for (const c of copos) {
    c.y += c.v; c.x += Math.sin(c.y / 40) * .4;
    if (c.y > cielo.height) c.y = -5;
    cx.beginPath(); cx.arc(c.x, c.y, c.r, 0, 7); cx.fill();
  }
  for (const h of corazones) {
    h.y -= h.v; cx.font = h.s + "px serif"; cx.fillText("💖", h.x, h.y);
  }
  corazones = corazones.filter(h => h.y > -40);
  requestAnimationFrame(nevar);
}
addEventListener("resize", medir);
medir(); nevar();

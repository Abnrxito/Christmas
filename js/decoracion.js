// Chispas navideñas donde toques o hagas clic
addEventListener("pointerdown", e => {
  if (e.target.closest("canvas, .control-juego")) return;
  for (let i = 0; i < 8; i++) {
    const s = document.createElement("span");
    s.className = "chispa";
    s.textContent = ["✨", "❄️", "⭐", "💖"][i % 4];
    s.style.left = e.clientX + "px"; s.style.top = e.clientY + "px";
    document.body.append(s);
    const a = i * Math.PI / 4;
    s.animate([{ opacity: 1 }, { opacity: 0, transform: `translate(${Math.cos(a) * 70}px, ${Math.sin(a) * 70}px)` }], 700)
      .onfinish = () => s.remove();
  }
});

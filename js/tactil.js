// Controles para celular y tablet
(() => {
  const juego = document.getElementById("juego"), aventura = document.getElementById("aventura");

  // Botón grande para saltar
  const saltar = document.createElement("button");
  saltar.className = "boton control-juego";
  saltar.textContent = "⬆ Saltar";
  saltar.addEventListener("pointerdown", e => {
    e.preventDefault();
    aventura.dispatchEvent(new PointerEvent("pointerdown", { cancelable: true }));
  });
  aventura.after(saltar);

  // El gorro sigue al dedo aunque se salga del juego
  juego.addEventListener("pointerdown", e => juego.setPointerCapture(e.pointerId));

  // Al empezar, el juego queda centrado en la pantalla
  for (const [boton, lienzo] of [["jugar", juego], ["correr", aventura]])
    document.getElementById(boton).addEventListener("click", () =>
      lienzo.scrollIntoView({ behavior: "smooth", block: "center" }));

  // Sin menú al mantener presionado
  for (const el of [juego, aventura, saltar])
    el.addEventListener("contextmenu", e => e.preventDefault());
})();

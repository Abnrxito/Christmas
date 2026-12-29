// ✏️ PERSONALIZA AQUÍ (solo cambia lo que está entre comillas)
const CONFIG = {
  meses: [
    "Mes 1: empezó lo más bonito.",
    "Mes 2: ya no quería despedirme.",
    "Mes 3: aprendí a conocer tus gestos.",
    "Mes 4: tú ya eras mi lugar favorito.",
    "Mes 5: nuestras risas tontas.",
    "Mes 6: medio año eligiéndonos.",
    "Mes 7: más equipo que nunca.",
    "Mes 8: y quiero muchos más."
  ],
  // Tus canciones están en la carpeta "musica"
  playlist: Array.from({ length: 5 }, (_, i) =>
    ({ titulo: "Canción " + (i + 1), artista: "Para ti", archivo: `musica/cancion${i + 1}.mp3` })),
  notitas: ["Me encanta cómo dices mi nombre.", "Hoy también te elijo.", "Te debo un beso (o varios).", "Eres mi notificación favorita.", "Contigo quiero muchas Navidades.", "Gracias por estos 8 meses."],
  razones: [
    "Tu sonrisa me arregla el día.",
    "Contigo hasta no hacer nada es un plan.",
    "La forma en que me escuchas.",
    "Tu risa, sobre todo cuando no la puedes parar.",
    "Que crees en mí incluso cuando yo dudo.",
    "Lo bonito que miras las cosas pequeñas.",
    "Tus mensajes, que se sienten como casa.",
    "Que eres tú, y no te cambiaría nada."
  ],
  carta: `Hola, mi amor:

Este detalle llegó un poquito atrasado, perdóname.

Somos una pareja virtual y no puedo darte un regalo en las manos, ni envolverlo, ni ver tu cara cuando lo abras. Así que hice lo que sí puedo: un pedacito de Navidad solo para ti, para que lo abras desde donde estés.

Ya son 8 meses, y aunque nos separe una pantalla, te siento cerca. Gracias por cada mensaje, cada desvelo y cada risa.

Feliz Navidad.`
};

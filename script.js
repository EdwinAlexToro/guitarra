const boton = document.getElementById("btn");
const salida = document.getElementById("salida");

const consejos = [
  "Practica cambios entre acordes lentamente y aumenta la velocidad poco a poco.",
  "Usa un metrónomo: empezar despacio mejora tu precisión y ritmo.",
  "Revisa que cada cuerda suene limpia al presionar un acorde.",
  "Dedica 5 minutos a calentar los dedos antes de tocar canciones.",
  "Aprende una canción sencilla para aplicar los acordes que ya conoces.",
  "La constancia diaria, aunque sea corta, hace la diferencia.",
  "Aprende las escalas de memoria: recita las notas de corrido, no solo su patrón en el diapasón.",
  "Practica escalas cuerda por cuerda para dejar de depender de esquemas fijos.",
  "Canta o entona las notas al practicar escalas para conectar oído e instrumento.",
  "Estudia escalas por el círculo de cuartas para trabajar tonalidades poco exploradas.",
  "Relaciona escalas y acordes: conoce las notas de cada acorde para elegir mejor qué tocar.",
  "Ten paciencia con tu proceso: no te compares, aprender lleva su propio tiempo.",
  "Usa las digitaciones como guía, pero busca moverte con libertad por el diapasón."
];

boton.addEventListener("click", () => {
  const indice = Math.floor(Math.random() * consejos.length);
  salida.textContent = consejos[indice];
});

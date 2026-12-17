const boton = document.getElementById("btn");
const salida = document.getElementById("salida");

const consejos = [
  "Practica cambios entre acordes lentamente y aumenta la velocidad poco a poco.",
  "Usa un metrónomo: empezar despacio mejora tu precisión y ritmo.",
  "Revisa que cada cuerda suene limpia al presionar un acorde.",
  "Dedica 5 minutos a calentar los dedos antes de tocar canciones.",
  "Aprende una canción sencilla para aplicar los acordes que ya conoces.",
  "La constancia diaria, aunque sea corta, hace la diferencia."
];

boton.addEventListener("click", () => {
  const indice = Math.floor(Math.random() * consejos.length);
  salida.textContent = consejos[indice];
});

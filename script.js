const boton = document.getElementById("btn");
const salida = document.getElementById("salida");

boton.addEventListener("click", () => {
  const ahora = new Date().toLocaleTimeString("es-ES");
  salida.textContent = `Hora actual: ${ahora}`;
});

const contenedorMensajes = document.getElementById('contenedor-mensajes');

// Tus frases originales (añadí un par más para variedad)
const frases = [
  "ME GUSTAS",
  "ERES MUY KINDA",
  "ME ENCANTAS",
  "AMO TUS BESOS",
  "AMO VERTE",
  "ERES LO MEJOR QUE TENGO",
  "MI VIDA",
  "TE QUIERO MUCHO"
];

// Colores bonitos para las letras
const colores = [
  '#ff6b81', // Rosa fuerte
  '#ffd166', // Amarillo suave
  '#845ef7', // Morado
  '#69db7c', // Verde menta
  '#f783ac', // Rosa claro
  '#4dabf7'  // Azul cielo
];

function crearMensajeFlotante() {
  const mensaje = document.createElement('div');
  mensaje.classList.add('mensaje-flotante');
  
  // Elegir frase aleatoria
  const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
  mensaje.textContent = fraseAleatoria;
  
  // Elegir color aleatorio
  const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
  mensaje.style.color = colorAleatorio;

  // Posición horizontal aleatoria (evitando los bordes)
  const posX = Math.random() * 70 + 10; 
  mensaje.style.left = `${posX}%`;

  // Duración aleatoria de la animación (velocidad)
  const duracion = Math.random() * 6 + 7; // Entre 7 y 13 segundos
  mensaje.style.animationDuration = `${duracion}s`;
  
  // Retraso aleatorio para que no salgan todas juntas
  const delay = Math.random() * 2; // Entre 0 y 2 segundos
  mensaje.style.animationDelay = `${delay}s`

  // Añadir el mensaje al contenedor
  contenedorMensajes.appendChild(mensaje);

  // Eliminar el elemento del DOM después de que termine la animación para no saturar la memoria
  setTimeout(() => {
    mensaje.remove();
  }, (duracion + delay) * 1000);
}

// Crear un mensaje nuevo cada cierto tiempo (ej. cada 2 segundos y medio)
setInterval(crearMensajeFlotante, 2500);

// Crear uno inmediatamente al cargar
crearMensajeFlotante();

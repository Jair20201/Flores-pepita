const contenedorMensajes = document.getElementById('contenedor-mensajes');

const frases = [
  "ME GUSTAS",
  "ERES MUY LINDA",
  "ME ENCANTAS",
  "AMO TUS BESOS",
  "AMO VERTE",
  "ERES LO MEJOR QUE TENGO",
  "MI VIDA",
  "TE QUIERO MUCHO"
];

const colores = [
  '#ff6b81',
  '#ffd166',
  '#845ef7',
  '#69db7c',
  '#f783ac',
  '#4dabf7'
];

const iconosCorazon = ['❤️', '💖', '💘', '💓', '💗', '✨'];

function crearMensajeFlotante(xPersonalizado = null, yPersonalizado = null) {
  // Crear texto flotante
  const mensaje = document.createElement('div');
  mensaje.classList.add('mensaje-flotante');
  mensaje.textContent = frases[Math.floor(Math.random() * frases.length)];
  mensaje.style.color = colores[Math.floor(Math.random() * colores.length)];

  // Crear corazón flotante acompañante
  const corazon = document.createElement('div');
  corazon.classList.add('corazon-flotante');
  corazon.textContent = iconosCorazon[Math.floor(Math.random() * iconosCorazon.length)];

  if (xPersonalizado !== null && yPersonalizado !== null) {
    mensaje.style.left = `${xPersonalizado}px`;
    mensaje.style.bottom = `${window.innerHeight - yPersonalizado}px`;
    
    corazon.style.left = `${xPersonalizado + (Math.random() * 40 - 20)}px`;
    corazon.style.bottom = `${window.innerHeight - yPersonalizado}px`;
  } else {
    const posX = Math.random() * 60 + 20;
    mensaje.style.left = `${posX}%`;
    
    corazon.style.left = `${posX + (Math.random() * 10 - 5)}%`;
  }

  const duracion = Math.random() * 4 + 6;
  mensaje.style.animationDuration = `${duracion}s`;
  corazon.style.animationDuration = `${duracion - 1}s`;

  contenedorMensajes.appendChild(mensaje);
  contenedorMensajes.appendChild(corazon);

  setTimeout(() => {
    mensaje.remove();
    corazon.remove();
  }, duracion * 1000);
}

// Lluvia automática de mensajes y corazones cada 2 segundos
setInterval(() => crearMensajeFlotante(), 2000);

// Al tocar o hacer clic en la pantalla, brotan textos y corazones justo ahí
document.addEventListener('pointerdown', (e) => {
  crearMensajeFlotante(e.clientX, e.clientY);
});

// Mensaje inicial
crearMensajeFlotante();

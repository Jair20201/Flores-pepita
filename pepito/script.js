const jardin = document.getElementById('jardin');
const mensajeFinal = document.getElementById('mensaje-final');

const colores = ['#ff6b81', '#ff8fa3', '#ffb3c1', '#f72585', '#ff4d6d'];
const totalFlores = 12;

function crearFlor(indice) {
  const flor = document.createElement('div');
  flor.classList.add('flor');

  const posX = (indice / totalFlores) * 85 + 5 + (Math.random() * 6 - 3);
  flor.style.left = `${posX}%`;

  const alturaTallo = 90 + Math.random() * 120;
  const colorPetalo = colores[indice % colores.length];

  flor.innerHTML = `
    <svg class="cabeza-flor" viewBox="0 0 100 100">
      <g fill="${colorPetalo}">
        <circle cx="50" cy="20" r="15"/>
        <circle cx="76" cy="35" r="15"/>
        <circle cx="76" cy="65" r="15"/>
        <circle cx="50" cy="80" r="15"/>
        <circle cx="24" cy="65" r="15"/>
        <circle cx="24" cy="35" r="15"/>
      </g>
      <circle cx="50" cy="50" r="14" fill="#ffd166"/>
    </svg>
    <div class="tallo" style="height: ${alturaTallo}px;"></div>
  `;

  flor.style.animationDuration = '1.5s';
  jardin.appendChild(flor);
}

for (let i = 0; i < totalFlores; i++) {
  setTimeout(() => {
    crearFlor(i);
  }, i * 300);
}

const tiempoTotal = totalFlores * 300 + 1200;
setTimeout(() => {
  mensajeFinal.classList.add('visible');
}, tiempoTotal);
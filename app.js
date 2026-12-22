const form = document.querySelector('#redeem-form');
const codeInput = document.querySelector('#gift-code');
const message = document.querySelector('#form-message');
const dialog = document.querySelector('#result-dialog');
const reel = document.querySelector('#book-reel');
const spinButton = document.querySelector('#spin-button');
const spinStage = document.querySelector('#spin-stage');
const spinResult = document.querySelector('#spin-result');
const backgroundMusic = document.querySelector('#background-music');
const musicToggle = document.querySelector('#music-toggle');
const musicLabel = musicToggle.querySelector('.music-label');

function showMusicPlaying(isPlaying) {
  musicToggle.setAttribute('aria-pressed', String(isPlaying));
  musicToggle.setAttribute('aria-label', isPlaying ? 'Pausar música de fondo' : 'Reproducir música de fondo');
  musicLabel.textContent = isPlaying ? 'Pausar música' : 'Activar música';
  musicToggle.classList.toggle('is-playing', isPlaying);
}
const activationCode = 'HPA210517';
const books = [
  'Harry Potter y la piedra filosofal',
  'Harry Potter y la cámara secreta',
  'Harry Potter y el prisionero de Azkaban',
  'Harry Potter y el cáliz de fuego',
  'Harry Potter y la Orden del Fénix',
  'Harry Potter y el misterio del príncipe',
  'Harry Potter y las reliquias de la Muerte'
];

// Repetimos la lista para crear el efecto de carrusel antes de la parada final.
reel.innerHTML = [...books, ...books, ...books, ...books].map((book, index) =>
  `<div class="book-tile${index % books.length === 0 ? ' first-book' : ''}"><span class="tile-mark">✦</span><span>${book}</span></div>`
).join('');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const code = codeInput.value.trim();

  if (!code) {
    message.textContent = 'Escribe tu código para continuar.';
    message.className = 'form-message error';
    codeInput.focus();
    return;
  }

  if (code.toUpperCase() !== activationCode) {
    message.textContent = 'Ese código no coincide. Revísalo e inténtalo otra vez.';
    message.className = 'form-message error';
    codeInput.focus();
    return;
  }

  message.textContent = 'Código aceptado. ¡Tu regalo está listo para revelarse!';
  message.className = 'form-message success';
  spinStage.hidden = false;
  spinResult.hidden = true;
  spinButton.disabled = false;
  spinButton.innerHTML = 'Girar la ruleta <span>✧</span>';
  reel.classList.remove('is-spinning');
  reel.style.transform = 'translateY(0)';
  dialog.showModal();
});

spinButton.addEventListener('click', () => {
  spinButton.disabled = true;
  spinButton.textContent = 'La magia está girando…';
  reel.classList.add('is-spinning');
  // La última repetición está preparada para detenerse en el primer título.
  const tileHeight = reel.querySelector('.book-tile').getBoundingClientRect().height;
  const targetIndex = books.length * 3;
  requestAnimationFrame(() => {
  const centerOffset = (reel.parentElement.clientHeight - tileHeight) / 2;
  reel.style.transform = `translateY(-${targetIndex * tileHeight - centerOffset}px)`;
  });
  window.setTimeout(() => {
    reel.classList.remove('is-spinning');
    spinStage.hidden = true;
    spinResult.hidden = false;
  }, 4800);
});

document.querySelectorAll('.close-dialog, .close-result').forEach((button) => {
  button.addEventListener('click', () => dialog.close());
});

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

musicToggle.addEventListener('click', async () => {
  if (backgroundMusic.paused) {
    try {
      await backgroundMusic.play();
      showMusicPlaying(true);
    } catch {
      musicLabel.textContent = 'No se pudo reproducir';
    }
    return;
  }

  backgroundMusic.pause();
  showMusicPlaying(false);
});

backgroundMusic.addEventListener('play', () => showMusicPlaying(true));
backgroundMusic.addEventListener('pause', () => showMusicPlaying(false));

// Intenta reproducir al cargar. El navegador puede exigir un toque del usuario.
window.addEventListener('load', () => {
  backgroundMusic.play().catch(() => showMusicPlaying(false));
});

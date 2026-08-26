const envelope = document.getElementById('envelope');
const envelopeWrap = document.getElementById('envelopeWrap');
const stage = document.getElementById('stage');
const closeBtn = document.getElementById('closeBtn');
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');

function openLetter(){
  envelope.classList.add('open');
  envelopeWrap.classList.add('hidden');
  setTimeout(() => {
    stage.classList.add('reveal');
    closeBtn.classList.add('show');
    musicBtn.classList.add('show');
    // la musique démarre en même temps que la lettre s'ouvre
    bgMusic.currentTime = 0;
    bgMusic.play().catch(() => {
      // si le navigateur bloque la lecture automatique, on laisse
      // le bouton musique permettre de la lancer manuellement
      musicBtn.textContent = '🔇';
    });
  }, 420);
}

function closeLetter(){
  stage.classList.remove('reveal');
  closeBtn.classList.remove('show');
  musicBtn.classList.remove('show');
  bgMusic.pause();
  setTimeout(() => {
    envelope.classList.remove('open');
    envelopeWrap.classList.remove('hidden');
  }, 500);
}

function toggleMusic(){
  if(bgMusic.paused){
    bgMusic.play().catch(() => {});
    musicBtn.textContent = '🔊';
  } else {
    bgMusic.pause();
    musicBtn.textContent = '🔇';
  }
}

envelopeWrap.addEventListener('click', openLetter);
envelopeWrap.addEventListener('keydown', (e) => {
  if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openLetter(); }
});
envelopeWrap.setAttribute('tabindex', '0');
envelopeWrap.setAttribute('role', 'button');
envelopeWrap.setAttribute('aria-label', "Ouvrir la lettre");

closeBtn.addEventListener('click', closeLetter);
musicBtn.addEventListener('click', toggleMusic);

/* ---------- COEURS FLOTTANTS EN FOND ---------- */

function createFloatingHearts(){
  const container = document.getElementById('heartsBg');
  if(!container) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heartColors = ['#B75468', '#7C9473', '#D9B24C', '#A1272E'];
  const total = reduceMotion ? 6 : 16;

  for(let i = 0; i < total; i++){
    const heart = document.createElement('div');
    heart.className = 'heart-particle';

    const size = 12 + Math.random() * 20;        // 12px a 32px
    const left = Math.random() * 100;             // position horizontale en %
    const duration = 14 + Math.random() * 14;     // 14s a 28s
    const delay = -Math.random() * duration;      // demarre deja en cours pour un rendu naturel
    const sway = 10 + Math.random() * 24;         // amplitude du mouvement lateral
    const opacity = 0.28 + Math.random() * 0.3;   // discret
    const color = heartColors[Math.floor(Math.random() * heartColors.length)];

    heart.style.left = left + '%';
    heart.style.width = size + 'px';
    heart.style.height = size + 'px';
    heart.style.animationDuration = duration + 's';
    heart.style.animationDelay = delay + 's';
    heart.style.setProperty('--sway', sway + 'px');
    heart.style.setProperty('--o', opacity.toString());

    heart.innerHTML = '<svg viewBox="0 0 24 24" fill="' + color + '"><path d="M12 21s-7.5-4.6-10-9.2C.4 8.6 2 5 5.5 5c2 0 3.4 1.1 4.1 2.3C10.3 6.1 11.7 5 13.7 5 17.2 5 18.8 8.6 22 11.8 19.5 16.4 12 21 12 21z"/></svg>';

    container.appendChild(heart);
  }
}

createFloatingHearts();
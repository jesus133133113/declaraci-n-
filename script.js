// script.js
// Comportamiento: el botón "No" se mueve a una posición aleatoria cada vez que se pulsa/toca,
// el botón "Sí" muestra una celebración con mensaje y flores.

// Elementos
const buttonArea = document.getElementById('buttonArea');
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const overlay = document.getElementById('overlay');
const flowerContainer = document.getElementById('flowerContainer');
const closeBtn = document.getElementById('closeBtn');
const celebrationMsg = document.getElementById('celebrationMsg');

// Posiciones iniciales de los botones dentro del área
function placeInitial(){
  const areaRect = buttonArea.getBoundingClientRect();

  // Posición inicial del botón Sí (izquierda-centro dentro del area)
  yesBtn.style.position = 'absolute';
  yesBtn.style.left = Math.max(12, (areaRect.width/2 - 140)) + 'px';
  yesBtn.style.top = Math.max(12, (areaRect.height/2 - yesBtn.offsetHeight/2)) + 'px';

  // Posición inicial del botón No (derecha-centro dentro del area)
  noBtn.style.position = 'absolute';
  noBtn.style.left = Math.min(areaRect.width - noBtn.offsetWidth - 12, (areaRect.width/2 + 40)) + 'px';
  noBtn.style.top = Math.max(12, (areaRect.height/2 - noBtn.offsetHeight/2)) + 'px';
}

// Al cargar y al redimensionar
window.addEventListener('load', placeInitial);
window.addEventListener('resize', placeInitial);

// Mover el botón NO a una posición aleatoria dentro de la ventana (manteniéndolo visible)
function moveNoRandom(){
  const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
  const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);

  const btnW = noBtn.offsetWidth;
  const btnH = noBtn.offsetHeight;

  const margin = 12; // margen para que no quede pegado al borde

  // rango válido para left/top
  const maxLeft = Math.max(margin, vw - btnW - margin);
  const maxTop = Math.max(margin, vh - btnH - margin);

  const left = Math.floor(Math.random() * (maxLeft - margin + 1)) + margin;
  const top = Math.floor(Math.random() * (maxTop - margin + 1)) + margin;

  // posicionamos respecto al viewport para que pueda "escapar" por toda la página
  noBtn.style.position = 'fixed';
  noBtn.style.left = left + 'px';
  noBtn.style.top = top + 'px';

  // pequeña animación de "salto"
  noBtn.style.transform = 'scale(1.03)';
  setTimeout(()=> noBtn.style.transform = 'scale(1)', 150);
}

// Manejo del click/tocado en NO: se mueve cada vez que se pulsa.
function handleNoActivation(e){
  if (e && e.preventDefault) e.preventDefault();
  moveNoRandom();
}

// Soporte para click, touch y teclado en NO
noBtn.addEventListener('click', handleNoActivation);
noBtn.addEventListener('touchstart', function(e){ e.preventDefault(); moveNoRandom(); }, {passive:false});
noBtn.addEventListener('keydown', function(e){
  if(e.key === 'Enter' || e.key === ' '){
    e.preventDefault();
    moveNoRandom();
  }
});

// Botón Sí: muestra celebración y mensaje
yesBtn.addEventListener('click', (e)=>{
  if (e && e.preventDefault) e.preventDefault();
  celebrationMsg.textContent = 'Ya sabía que querías estar conmigo 😊';
  showCelebration();
});
yesBtn.addEventListener('keydown', function(e){
  if(e.key === 'Enter' || e.key === ' '){
    e.preventDefault();
    celebrationMsg.textContent = 'Ya sabía que querías estar conmigo 😊';
    showCelebration();
  }
});

// Crear y animar "flores" (emojis)
function spawnFlowers(count = 26){
  const emojis = ['🌸','💐','🌺','🌷','🌼','🌻','🥀'];
  for(let i=0;i<count;i++){
    const span = document.createElement('span');
    span.className = 'flower';
    span.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    const left = Math.random() * 100; // porcentaje
    span.style.left = `${left}%`;
    span.style.bottom = `${-10 - Math.random()*20}px`;
    const dur = (2.0 + Math.random()*1.6).toFixed(2) + 's';
    const delay = (Math.random()*0.6).toFixed(2) + 's';
    span.style.animationDuration = dur;
    span.style.animationDelay = delay;
    span.style.fontSize = `${18 + Math.random()*28}px`;
    flowerContainer.appendChild(span);

    span.addEventListener('animationend', ()=> span.remove());
  }
}

// Mostrar overlay con varias tandas de flores
function showCelebration(){
  overlay.classList.add('show');
  overlay.setAttribute('aria-hidden','false');
  spawnFlowers(28);
  setTimeout(()=> spawnFlowers(20), 600);
  setTimeout(()=> spawnFlowers(20), 1200);
}

// Cerrar overlay
closeBtn.addEventListener('click', ()=>{
  overlay.classList.remove('show');
  overlay.setAttribute('aria-hidden','true');
  flowerContainer.innerHTML = '';
});

// Cerrar si clic fuera del contenido
overlay.addEventListener('pointerdown', (e)=>{
  if(e.target === overlay) closeBtn.click();
});

// Si se redimensiona, aseguramos que el botón NO siga dentro de la vista
window.addEventListener('resize', ()=>{
  if(getComputedStyle(noBtn).position === 'fixed'){
    const rect = noBtn.getBoundingClientRect();
    const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
    const margin = 12;
    let changed = false;
    let left = rect.left;
    let top = rect.top;
    if(rect.right < margin) { left = margin; changed = true; }
    if(rect.left > vw - margin) { left = vw - rect.width - margin; changed = true; }
    if(rect.bottom < margin) { top = margin; changed = true; }
    if(rect.top > vh - margin) { top = vh - rect.height - margin; changed = true; }
    if(changed){
      noBtn.style.left = Math.max(margin, Math.min(left, vw - rect.width - margin)) + 'px';
      noBtn.style.top  = Math.max(margin, Math.min(top, vh - rect.height - margin)) + 'px';
    }
  } else {
    placeInitial();
  }
});
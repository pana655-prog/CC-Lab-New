const stage = document.querySelector('.ring-stage');
const cards = document.querySelectorAll('.ring-card');
const pauseButton = document.querySelector('#pause');
const previousButton = document.querySelector('#prev');
const nextButton = document.querySelector('#next');
const assignmentNumber = document.querySelector('#number');
const currentTitle = document.querySelector('#current-title');
const cardSpacing = 2 * Math.PI / cards.length;

let angle = 0;
let targetAngle = null;
let previousTime = 0;
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
let dragging = false;
let moved = false;
let startX = 0;
let previousX = 0;

function updatePauseButton() {
  pauseButton.textContent = paused ? 'Play' : 'Pause';
  pauseButton.setAttribute('aria-pressed', String(paused));
}

pauseButton.addEventListener('click', function () {
  paused = !paused;
  updatePauseButton();
});

function turn(direction) {
  const nearestCard = Math.round(angle / cardSpacing);
  targetAngle = (nearestCard + direction) * cardSpacing;
}

previousButton.addEventListener('click', function () {
  turn(1);
});

nextButton.addEventListener('click', function () {
  turn(-1);
});

stage.addEventListener('pointerdown', function (event) {
  if (event.button !== 0) return;

  dragging = true;
  moved = false;
  startX = event.clientX;
  previousX = startX;
  targetAngle = null;
});

window.addEventListener('pointermove', function (event) {
  if (!dragging) return;

  if (Math.abs(event.clientX - startX) > 5) {
    moved = true;
  }

  if (moved) {
    stage.classList.add('dragging');
    angle += (event.clientX - previousX) * 0.004;
  }

  previousX = event.clientX;
});

function stopDragging() {
  dragging = false;
  stage.classList.remove('dragging');
}

window.addEventListener('pointerup', stopDragging);
window.addEventListener('pointercancel', stopDragging);

stage.addEventListener('click', function (event) {
  if (moved) {
    event.preventDefault();
    moved = false;
  }
}, true);

function updateAngle(seconds) {
  if (dragging) return;

  if (targetAngle !== null) {
    angle += (targetAngle - angle) * seconds * 7;
    if (Math.abs(targetAngle - angle) < 0.002) {
      angle = targetAngle;
      targetAngle = null;
    }
  } else if (!paused && !stage.matches(':hover, :focus-within')) {
    angle -= seconds * 0.12;
  }
}

function positionCards() {
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  const radius = Math.min(width * 0.34, 470);
  const cardSize = Math.min(width * 0.36, height * 0.75, 350);
  stage.style.setProperty('--card-width', cardSize + 'px');
  stage.style.setProperty('--card-height', cardSize + 'px');

  let frontCard = 0;
  let closestDepth = -2;

  for (let index = 0; index < cards.length; index += 1) {
    const card = cards[index];
    const cardAngle = angle + index * cardSpacing;
    const depth = Math.cos(cardAngle);
    const x = Math.sin(cardAngle) * radius;
    const y = -18 * (1 - depth);
    const z = (depth - 1) * radius * 0.7;

    card.style.transform =
      `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) rotateY(${cardAngle}rad)`;
    card.style.zIndex = String(Math.round((depth + 1) * 100));
    card.style.opacity = String(depth < 0 ? 0.18 + 0.16 * (depth + 1) : 0.7 + 0.3 * depth);
    card.style.pointerEvents = depth < -0.15 ? 'none' : 'auto';

    if (depth > closestDepth) {
      closestDepth = depth;
      frontCard = index;
    }
  }

  const number = String(frontCard + 1).padStart(2, '0');
  const total = String(cards.length).padStart(2, '0');
  assignmentNumber.textContent = `ASSIGNMENT ${number} / ${total}`;
  currentTitle.textContent = cards[frontCard].getAttribute('aria-label');
}

function animate(time) {
  const seconds = Math.min((time - previousTime) / 1000, 0.05);
  previousTime = time;

  updateAngle(seconds);
  positionCards();
  requestAnimationFrame(animate);
}

updatePauseButton();
requestAnimationFrame(animate);


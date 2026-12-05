const board = document.querySelector('#board');
const counter = document.querySelector('#counter');
const resetButton = document.querySelector('#reset');
const colors = ['#f2afbc', '#a9c8df', '#b8d0bb', '#d7c9e8', '#f3d79c'];
let poppedCount = 0;

function createBubbles() {
  board.replaceChildren();
  poppedCount = 0;
  updateCounter();

  const isSmall = window.innerWidth < 600;
  const columns = isSmall ? 5 : 8;
  const rows = isSmall ? 7 : 6;
  const gapX = 100 / columns;
  const gapY = 100 / rows;

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const bubble = document.createElement('button');
      bubble.className = 'bubble';
      bubble.type = 'button';
      bubble.setAttribute('aria-label', '戳破泡泡');

      const size = isSmall ? 46 + Math.random() * 12 : 58 + Math.random() * 14;
      bubble.style.setProperty('--size', `${size}px`);
      bubble.style.setProperty('--color', colors[Math.floor(Math.random() * colors.length)]);
      bubble.style.left = `${gapX * (column + .5) + (Math.random() * 2 - 1)}%`;
      bubble.style.top = `${gapY * (row + .5) + (Math.random() * 2 - 1)}%`;
      bubble.style.animationDelay = `${(row * columns + column) * 8}ms`;

      bubble.addEventListener('click', () => popBubble(bubble));
      board.appendChild(bubble);
    }
  }
}

function popBubble(bubble) {
  bubble.classList.add('popped');
  poppedCount += 1;
  updateCounter();

  if (navigator.vibrate) navigator.vibrate(18);

  window.setTimeout(() => bubble.remove(), 220);
  if (poppedCount === board.children.length) {
    window.setTimeout(createBubbles, 650);
  }
}

function updateCounter() {
  counter.textContent = `已戳破 ${poppedCount} 个`;
}

resetButton.addEventListener('click', createBubbles);
createBubbles();

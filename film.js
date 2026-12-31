const frames = Array.from(document.querySelectorAll('.film a'));
const viewer = document.querySelector('dialog');
const full = viewer.querySelector('img');
const counter = viewer.querySelector('output');
let active = 0;

function show(index) {
  active = (index + frames.length) % frames.length;
  const frame = frames[active];
  full.alt = frame.querySelector('img').alt;
  full.src = frame.href;
  counter.textContent = (active + 1) + ' / ' + frames.length;
}

frames.forEach((frame, index) => {
  const caption = document.createElement('span');
  caption.className = 'photo-caption';
  caption.setAttribute('aria-hidden', 'true');
  caption.textContent = frame.querySelector('img').alt;
  frame.appendChild(caption);

  frame.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    show(index);
    viewer.showModal();
  });
});

viewer.querySelector('.close').onclick = () => viewer.close();
viewer.querySelector('.prev').onclick = () => show(active - 1);
viewer.querySelector('.next').onclick = () => show(active + 1);
viewer.addEventListener('click', event => {
  if (event.target === viewer || event.target === full) viewer.close();
});
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') show(active - 1);
  if (event.key === 'ArrowRight') show(active + 1);
});

let start;
full.addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
full.addEventListener('touchend', event => {
  if (!start || window.visualViewport?.scale > 1) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  start = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
    event.preventDefault();
    show(active + (dx < 0 ? 1 : -1));
  }
}, { passive: false });

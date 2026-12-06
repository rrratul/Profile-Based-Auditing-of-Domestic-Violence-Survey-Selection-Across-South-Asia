// The unenhanced document lists every figure in paper order.
const gallery = document.getElementById('figures');
const slides = Array.from(gallery.querySelectorAll('figure'));
const controls = gallery.querySelector('.gallery-tools');
const status = gallery.querySelector('.figure-count');
let current = 0;

function showFigure(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => { slide.hidden = i !== current; });
  status.textContent = `${current + 1} / ${slides.length}`;
}

function followAnchor() {
  const target = document.getElementById(location.hash.slice(1));
  const index = slides.indexOf(target);
  if (index >= 0) {
    showFigure(index);
    gallery.scrollIntoView();
  } else if (target?.matches('details.appendix')) {
    target.open = true;
  }
}

function step(offset) {
  showFigure(current + offset);
  // A shared figure link should reflect the figure currently on screen.
  if (location.hash.startsWith('#figure-')) {
    history.replaceState(null, '', '#' + slides[current].id);
  }
}

controls.addEventListener('click', event => {
  const button = event.target.closest('button[data-step]');
  if (button) step(Number(button.dataset.step));
});
gallery.addEventListener('click', event => {
  if (event.target.matches('figure img')) step(1);
});
gallery.addEventListener('contextmenu', event => {
  if (event.target.matches('figure img')) {
    event.preventDefault();
    step(-1);
  }
});
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
  }
});
controls.hidden = false;
gallery.querySelector('.gesture').hidden = false;
gallery.classList.add('sequential');
showFigure(0);
followAnchor();
window.addEventListener('hashchange', followAnchor);

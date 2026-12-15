const showcase = document.querySelector('.samples');
const pauseButton = showcase.querySelector('.motion-toggle');
const mapPreview = document.querySelector('.map-preview');
const previewImage = mapPreview.querySelector('img');

function startCarousels() {
  for (const group of showcase.querySelectorAll('.map-set')) {
    const duplicate = group.cloneNode(true);
    duplicate.setAttribute('aria-hidden', 'true');
    for (const button of duplicate.querySelectorAll('button')) {
      button.tabIndex = -1;
    }
    group.after(duplicate);
  }
  showcase.classList.add('is-ready');
}

const carouselObserver = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  startCarousels();
  carouselObserver.disconnect();
}, { rootMargin: '180px' });
carouselObserver.observe(showcase);

pauseButton.addEventListener('click', () => {
  const paused = showcase.classList.toggle('is-paused');
  pauseButton.setAttribute('aria-label', paused ? 'Reproduzir carrosséis' : 'Pausar carrosséis');
});

showcase.addEventListener('click', (event) => {
  const card = event.target.closest('.map-card');
  if (!card) return;

  previewImage.src = card.dataset.fullSrc;
  previewImage.alt = card.querySelector('img').alt;
  mapPreview.showModal();
});

mapPreview.addEventListener('click', (event) => {
  if (event.target === mapPreview) mapPreview.close();
});

const checkoutPreview = document.querySelector('.checkout-preview');
const checkoutTitle = document.querySelector('#checkout-title');

for (const button of document.querySelectorAll('[data-plan]')) {
  button.addEventListener('click', () => {
    checkoutTitle.textContent = button.dataset.plan;
    checkoutPreview.showModal();
  });
}

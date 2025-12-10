const carousel = document.querySelector('#featuredCarousel');
if (carousel) {
  new bootstrap.Carousel(carousel, {
    interval: 2600,
    pause: false,
    ride: true
  });
}

document.querySelectorAll('.gallery-card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.add('selected');
    setTimeout(() => card.classList.remove('selected'), 500);
  });
});

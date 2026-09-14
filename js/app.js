document.addEventListener('DOMContentLoaded', () => {
  const title = document.querySelector('.hero-text h1');

  if (title) {
    title.addEventListener('click', () => {
      title.style.transform = 'scale(1.02)';
      title.style.transition = 'transform 0.2s ease';
    });
  }
});

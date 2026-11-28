document.addEventListener('DOMContentLoaded', () => {
  const avatar = document.getElementById('avatar');

  if (avatar) {
    avatar.addEventListener('load', () => {
      avatar.style.display = 'block';
    });
    avatar.src = 'https://github.com/enmodev.png?size=240';
  }
});

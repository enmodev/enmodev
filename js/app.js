document.addEventListener('DOMContentLoaded', () => {
  const USERNAME = 'enmodev';
  const avatar = document.getElementById('avatar');

  if (avatar) {
    avatar.src = `https://github.com/${USERNAME}.png?size=240`;
    avatar.style.display = 'block';
  }

  async function loadGitHubData() {
    const loadingEl = document.getElementById('loading');
    const container = document.getElementById('repos-container');

    if (!loadingEl || !container) {
      return;
    }

    try {
      const userRes = await fetch(`https://api.github.com/users/${USERNAME}`);
      if (!userRes.ok) {
        throw new Error('Usuario no encontrado');
      }

      const userData = await userRes.json();

      if (avatar && userData.avatar_url) {
        avatar.src = userData.avatar_url;
      }

      const reposRes = await fetch(`https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=12`);
      if (!reposRes.ok) {
        throw new Error('No se pudieron cargar los repositorios');
      }

      const reposData = await reposRes.json();
      const myRepos = reposData.filter(repo => !repo.fork);

      loadingEl.style.display = 'none';

      if (myRepos.length === 0) {
        container.innerHTML = '<p class="empty-state">Todavía no hay proyectos públicos para mostrar.</p>';
        return;
      }

      myRepos.forEach(repo => {
        const card = document.createElement('article');
        card.className = 'card';

        const updated = repo.updated_at ? new Date(repo.updated_at).toLocaleDateString('es-ES', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        }) : 'Reciente';

        card.innerHTML = `
          <div>
            <h3><a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">${repo.name}</a></h3>
            <p>${repo.description || 'Proyecto sin descripción disponible en este momento.'}</p>
          </div>
          <div class="card-footer">
            <span class="lang">${repo.language || 'General'}</span>
            <span class="repo-meta">${updated}</span>
          </div>
        `;

        container.appendChild(card);
      });
    } catch (error) {
      loadingEl.textContent = `No se pudieron cargar los proyectos desde GitHub: ${error.message}`;
    }
  }

  loadGitHubData();
});

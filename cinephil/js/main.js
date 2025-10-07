document.addEventListener('DOMContentLoaded', () => {
  // Charger navbar et footer une fois
  loadComponent('Components/navbar.html', 'navbar');
  loadComponent('Components/footer.html', 'footer');

  // Charger la page d'accueil par défaut
  loadPage('pages/landing.html');

  // Fonction pour charger un composant (navbar/footer)
  async function loadComponent(url, targetId) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      const html = await response.text();
      document.getElementById(targetId).innerHTML = html;
      
      // Initialiser les événements du composant
      initComponentEvents(targetId);
    } catch (error) {
      console.error(`Erreur lors du chargement de ${url}:`, error);
      document.getElementById(targetId).innerHTML = '<div class="error">Erreur de chargement</div>';
    }
  }

  // Fonction pour charger une page
  async function loadPage(url) {
    try {
      document.getElementById('pages').innerHTML = '<div class="loading">Chargement...</div>';
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      
      const html = await response.text();
      document.getElementById('pages').innerHTML = html;
      
      // Réinitialiser les scripts de la page chargée
      initPageScripts();
    } catch (error) {
      console.error('Erreur de chargement:', error);
      document.getElementById('pages').innerHTML = `
        <div class="error">
          <h2>Page non trouvée</h2>
          <p>Une erreur s'est produite lors du chargement de la page.</p>
        </div>
      `;
    }
  }

  // Initialiser les événements du composant
  function initComponentEvents(targetId) {
    if (targetId === 'navbar') {
      const menuBtn = document.getElementById('menuBtn');
      const closeBtn = document.getElementById('closeBtn');
      const menuPage = document.getElementById('menuPage');
      const menuLinks = document.querySelectorAll('.menu-content a');
      const homeLogo = document.getElementById('homeLogo');

      // Logo = retour à la landing page
      homeLogo.addEventListener('click', () => {
        loadPage('pages/landing.html');
      });

      // Ouvrir le menu
      menuBtn.addEventListener('click', () => {
        menuPage.classList.add('active');
        menuBtn.classList.add('hidden');
        closeBtn.classList.remove('hidden');
      });

      // Fermer le menu
      closeBtn.addEventListener('click', () => {
        menuPage.classList.remove('active');
        closeBtn.classList.add('hidden');
        menuBtn.classList.remove('hidden');
      });

      // Fermer le menu avec Échap
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          menuPage.classList.remove('active');
          closeBtn.classList.add('hidden');
          menuBtn.classList.remove('hidden');
        }
      });

      // Fermer le menu en cliquant en dehors
      menuPage.addEventListener('click', (e) => {
        if (e.target === menuPage) {
          menuPage.classList.remove('active');
          closeBtn.classList.add('hidden');
          menuBtn.classList.remove('hidden');
        }
      });

      // Navigation via le menu
      menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const page = link.getAttribute('data-page');
          loadPage(`pages/${page}.html`);
          menuPage.classList.remove('active');
          closeBtn.classList.add('hidden');
          menuBtn.classList.remove('hidden');
        });
      });
    }
  }

  // Initialiser les scripts spécifiques à chaque page
function initPageScripts() {
  // Gérer les liens de la landing page (dans le link block)
  const linkItems = document.querySelectorAll('.link-item');
  linkItems.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('data-page');
      if (page) {
        loadPage(`pages/${page}.html`);
      }
          });
  });
    // Réinitialiser les animations des compteurs
  const counters = document.querySelectorAll('.number');
  if (counters.length > 0) {
    animateCounters();
  }
}

  // Animation des compteurs
  function animateCounters() {
    const counters = document.querySelectorAll('.number');
    counters.forEach(counter => {
      counter.innerText = '0';
    });
    
    // Activer l'animation au scroll
    let played = false;
    window.addEventListener('scroll', () => {
      const stats = document.querySelector('.double-stats');
      if (!played && stats && stats.getBoundingClientRect().top < window.innerHeight) {
        runCounters();
        played = true;
      }
    });
 
  // Gérer les liens de la landing page
  const linkItems = document.querySelectorAll('.link-item');
  linkItems.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('data-page');
      loadPage(`pages/${page}.html`);
    });
  });
  }

  function runCounters() {
    const counters = document.querySelectorAll('.number');
    const speed = 200;

    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = target / speed;

        if (count < target) {
          counter.innerText = Math.ceil(count + increment);
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  }
});

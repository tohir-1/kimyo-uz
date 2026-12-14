// Kimyo.uz - Core Application

class App {
  constructor() {
    this.theme = localStorage.getItem('kimyo_theme') || 'light';
    this.user = JSON.parse(localStorage.getItem('kimyo_user') || 'null');
  }

  init() {
    this.applyTheme();
    this.bindEvents();
    this.initMobileMenu();
    this.initSearch();
    this.updateAuthUI();
    this.initToast();
    
    // Initialize i18n after DOM ready
    if (typeof i18n !== 'undefined') {
      i18n.init();
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    console.log('🧪 Kimyo.uz initialized successfully');
  }

  // Theme management
  applyTheme() {
    document.documentElement.setAttribute('data-theme', this.theme);
    const themeBtn = document.querySelector('.theme-toggle');
    if (themeBtn) {
      themeBtn.innerHTML = this.theme === 'dark' 
        ? '<i data-lucide="sun"></i>' 
        : '<i data-lucide="moon"></i>';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }
  }

  toggleTheme() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('kimyo_theme', this.theme);
    this.applyTheme();
  }

  // Events
  bindEvents() {
    // Theme toggle
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.addEventListener('click', () => this.toggleTheme());
    });

    // Close modals on overlay click
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-overlay')) {
        this.closeModal(e.target.closest('.modal') || e.target);
      }
    });

    // Escape key closes modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(m => this.closeModal(m));
      }
    });
  }

  // Mobile menu
  initMobileMenu() {
    const burger = document.querySelector('.burger-menu');
    const mobileNav = document.querySelector('.mobile-nav');
    const overlay = document.querySelector('.mobile-overlay');

    if (burger && mobileNav) {
      burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        mobileNav.classList.toggle('active');
        overlay?.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
      });

      overlay?.addEventListener('click', () => {
        burger.classList.remove('active');
        mobileNav.classList.remove('active');
        overlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
      });

      // Close on link click
      mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          burger.classList.remove('active');
          mobileNav.classList.remove('active');
          overlay?.classList.remove('active');
          document.body.classList.remove('no-scroll');
        });
      });
    }
  }

  // Global search
  initSearch() {
    const searchInput = document.querySelector('.global-search input');
    const searchResults = document.querySelector('.search-results');

    if (searchInput) {
      let debounceTimer;
      searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          this.performSearch(e.target.value.trim());
        }, 300);
      });

      // Close search on outside click
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.global-search')) {
          searchResults?.classList.remove('active');
        }
      });
    }
  }

  performSearch(query) {
    const resultsContainer = document.querySelector('.search-results');
    if (!resultsContainer) return;

    if (query.length < 2) {
      resultsContainer.classList.remove('active');
      return;
    }

    // Demo search results
    const demoResults = [
      { type: 'element', title: 'Hydrogen (H)', url: 'periodic-table.html#H' },
      { type: 'course', title: 'Atom tuzilishi', url: 'courses.html' },
      { type: 'lesson', title: 'Kimyoviy bog‘lanishlar', url: 'lessons.html' },
      { type: 'reaction', title: '2H₂ + O₂ → 2H₂O', url: 'reactions.html' }
    ].filter(r => r.title.toLowerCase().includes(query.toLowerCase()));

    if (demoResults.length === 0) {
      resultsContainer.innerHTML = `<div class="search-empty">${t('actions.noResults')}</div>`;
    } else {
      resultsContainer.innerHTML = demoResults.map(r => `
        <a href="${r.url}" class="search-item">
          <span class="search-type">${r.type}</span>
          <span class="search-title">${r.title}</span>
        </a>
      `).join('');
    }
    resultsContainer.classList.add('active');
  }

  // Auth UI
  updateAuthUI() {
    const authButtons = document.querySelector('.auth-buttons');
    const userMenu = document.querySelector('.user-menu');

    if (this.user) {
      authButtons?.classList.add('hidden');
      if (userMenu) {
        userMenu.classList.remove('hidden');
        userMenu.querySelector('.user-name')?.textContent = this.user.name || 'User';
      }
    } else {
      authButtons?.classList.remove('hidden');
      userMenu?.classList.add('hidden');
    }
  }

  login(userData) {
    this.user = userData;
    localStorage.setItem('kimyo_user', JSON.stringify(userData));
    this.updateAuthUI();
    this.showToast(t('actions.success'), 'success');
  }

  logout() {
    this.user = null;
    localStorage.removeItem('kimyo_user');
    this.updateAuthUI();
    window.location.href = 'index.html';
  }

  // Modal helpers
  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      document.body.classList.add('no-scroll');
    }
  }

  closeModal(modal) {
    if (typeof modal === 'string') {
      modal = document.getElementById(modal);
    }
    if (modal) {
      modal.classList.remove('active');
      document.body.classList.remove('no-scroll');
    }
  }

  // Toast notifications
  initToast() {
    if (!document.querySelector('.toast-container')) {
      const container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
  }

  showToast(message, type = 'info', duration = 3000) {
    const container = document.querySelector('.toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span>${message}</span>
      <button class="toast-close">&times;</button>
    `;
    
    container.appendChild(toast);
    
    // Animate in
    requestAnimationFrame(() => toast.classList.add('show'));

    const remove = () => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    };

    toast.querySelector('.toast-close').addEventListener('click', remove);
    setTimeout(remove, duration);
  }

  // Utility: format number
  formatNumber(num) {
    return new Intl.NumberFormat().format(num);
  }

  // Utility: debounce
  debounce(fn, delay) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }
}

// Global app instance
const app = new App();

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  app.init();
  
  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});

// Export
window.app = app;
window.t = t;

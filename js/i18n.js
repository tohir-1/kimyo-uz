// Kimyo.uz - Internationalization system

class I18n {
  constructor() {
    this.currentLang = localStorage.getItem('kimyo_lang') || 'uz';
    this.translations = translations;
  }

  setLanguage(lang) {
    if (!this.translations[lang]) {
      console.warn(`Language ${lang} not found`);
      return;
    }
    this.currentLang = lang;
    localStorage.setItem('kimyo_lang', lang);
    document.documentElement.lang = lang;
    this.applyTranslations();
    // Dispatch event for other modules
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
  }

  t(key) {
    const keys = key.split('.');
    let value = this.translations[this.currentLang];
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        // Fallback to Uzbek, then English
        value = this.getFallback(key);
        break;
      }
    }
    
    return typeof value === 'string' ? value : key;
  }

  getFallback(key) {
    const keys = key.split('.');
    for (const lang of ['uz', 'en', 'ru']) {
      let value = this.translations[lang];
      let found = true;
      for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
          value = value[k];
        } else {
          found = false;
          break;
        }
      }
      if (found && typeof value === 'string') return value;
    }
    return key;
  }

  applyTranslations() {
    // Translate all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const translation = this.t(key);
      
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        if (el.hasAttribute('placeholder')) {
          el.placeholder = translation;
        } else {
          el.value = translation;
        }
      } else {
        el.textContent = translation;
      }
    });

    // Translate placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.placeholder = this.t(key);
    });

    // Translate titles
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      el.title = this.t(key);
    });

    // Update language switcher active state
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === this.currentLang);
    });
  }

  init() {
    this.applyTranslations();
    
    // Language switcher buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.setLanguage(btn.dataset.lang);
      });
    });
  }
}

// Global instance
const i18n = new I18n();

// Helper function
function t(key) {
  return i18n.t(key);
}

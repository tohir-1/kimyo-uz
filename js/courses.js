// Kimyo.uz - Courses Module

class CoursesApp {
  constructor() {
    this.courses = [];
    this.filter = 'all';
  }

  async load() {
    try {
      const res = await fetch('data/courses.json');
      this.courses = await res.json();
    } catch (e) {
      console.error('Courses load error', e);
      this.courses = [];
    }
  }

  getTitle(c) {
    const lang = (typeof i18n !== 'undefined') ? i18n.currentLang : 'uz';
    return c.title[lang] || c.title.en;
  }

  getDesc(c) {
    const lang = (typeof i18n !== 'undefined') ? i18n.currentLang : 'uz';
    return c.description[lang] || c.description.en;
  }

  getLevelLabel(level) {
    const map = {
      beginner: t('courses.beginner'),
      intermediate: t('courses.intermediate'),
      advanced: t('courses.advanced')
    };
    return map[level] || level;
  }

  render() {
    const container = document.getElementById('coursesGrid');
    if (!container) return;

    let list = this.courses;
    if (this.filter !== 'all') {
      list = list.filter(c => c.level === this.filter);
    }

    if (list.length === 0) {
      container.innerHTML = `<p class="text-center text-muted">${t('actions.noResults')}</p>`;
      return;
    }

    container.innerHTML = list.map(c => `
      <div class="card course-card" data-id="${c.id}">
        <div class="course-image" style="background:${c.color}">
          <span style="font-size:2.5rem">${c.icon}</span>
          <span class="course-badge">${this.getLevelLabel(c.level)}</span>
        </div>
        <div class="course-body">
          <h3>${this.getTitle(c)}</h3>
          <p>${this.getDesc(c)}</p>
          <div class="course-meta">
            <span><i data-lucide="book-open" style="width:14px;height:14px"></i> ${c.lessons} ${t('courses.lessons')}</span>
            <span><i data-lucide="clock" style="width:14px;height:14px"></i> ${c.hours} ${t('courses.hours')}</span>
          </div>
          <button class="btn btn-primary btn-sm start-course-btn" data-id="${c.id}">
            ${t('courses.start')}
          </button>
        </div>
      </div>
    `).join('');

    if (typeof lucide !== 'undefined') lucide.createIcons();

    container.querySelectorAll('.start-course-btn').forEach(btn => {
      btn.addEventListener('click', () => this.openCourse(btn.dataset.id));
    });
  }

  openCourse(id) {
    const course = this.courses.find(c => c.id === id);
    if (!course) return;

    const modal = document.getElementById('courseModal');
    if (!modal) return;

    const topics = (course.topics || []).map(t => `<li>${t}</li>`).join('');

    modal.querySelector('.modal-body').innerHTML = `
      <div class="course-detail">
        <div class="course-detail-header" style="background:${course.color};padding:32px;border-radius:12px;margin-bottom:20px;color:#fff;text-align:center">
          <div style="font-size:3rem;margin-bottom:8px">${course.icon}</div>
          <h2 style="color:#fff;margin-bottom:8px">${this.getTitle(course)}</h2>
          <span class="course-badge" style="position:static;display:inline-block">${this.getLevelLabel(course.level)}</span>
        </div>
        <p style="margin-bottom:16px;color:var(--text-muted)">${this.getDesc(course)}</p>
        <div class="course-meta" style="margin-bottom:20px">
          <span><i data-lucide="book-open" style="width:16px;height:16px"></i> ${course.lessons} ${t('courses.lessons')}</span>
          <span><i data-lucide="clock" style="width:16px;height:16px"></i> ${course.hours} ${t('courses.hours')}</span>
        </div>
        <h4 style="margin-bottom:10px">Mavzular:</h4>
        <ul style="padding-left:20px;margin-bottom:24px;color:var(--text-muted)">
          ${topics}
        </ul>
        <button class="btn btn-primary" id="enrollBtn" data-id="${course.id}">
          ${t('courses.start')}
        </button>
      </div>
    `;

    if (typeof lucide !== 'undefined') lucide.createIcons();

    modal.classList.add('active');
    document.body.classList.add('no-scroll');

    modal.querySelector('#enrollBtn')?.addEventListener('click', () => {
      // Save progress
      let progress = JSON.parse(localStorage.getItem('kimyo_course_progress') || '{}');
      if (!progress[id]) {
        progress[id] = { started: new Date().toISOString(), completed: 0, total: course.lessons };
        localStorage.setItem('kimyo_course_progress', JSON.stringify(progress));
      }
      app.showToast(t('actions.success') + ' — ' + this.getTitle(course), 'success');
      modal.classList.remove('active');
      document.body.classList.remove('no-scroll');
    });
  }

  setFilter(filter) {
    this.filter = filter;
    this.render();
    document.querySelectorAll('.course-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });
  }

  async init() {
    await this.load();
    this.render();

    document.querySelectorAll('.course-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => this.setFilter(btn.dataset.filter));
    });

    // Modal close
    const modal = document.getElementById('courseModal');
    if (modal) {
      modal.querySelector('.modal-close')?.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.classList.remove('no-scroll');
      });
      modal.querySelector('.modal-overlay')?.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.classList.remove('no-scroll');
      });
    }

    window.addEventListener('languageChanged', () => this.render());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('coursesGrid')) {
    window.coursesApp = new CoursesApp();
    window.coursesApp.init();
  }
});

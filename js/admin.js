// Kimyo.uz - Admin Panel

const ADMIN_CREDENTIALS = { email: 'admin@kimyo.uz', password: 'admin123' };

// Demo data
const DEMO_USERS = [
  { id: 1, name: 'Aziz Karimov', email: 'aziz@mail.uz', role: 'student', points: 340, date: '2025-09-12' },
  { id: 2, name: 'Dilnoza Rahimova', email: 'dilnoza@mail.uz', role: 'student', points: 520, date: '2025-08-03' },
  { id: 3, name: 'Jasur Aliyev', email: 'jasur@mail.uz', role: 'teacher', points: 890, date: '2025-07-20' },
  { id: 4, name: 'Madina Yusupova', email: 'madina@mail.uz', role: 'student', points: 210, date: '2025-10-01' },
  { id: 5, name: 'Bobur Toshmatov', email: 'bobur@mail.uz', role: 'student', points: 150, date: '2025-11-15' },
  { id: 6, name: 'Admin', email: 'admin@kimyo.uz', role: 'admin', points: 0, date: '2025-01-01' },
];

const DEMO_ACTIVITY = [
  { time: '10:42', user: 'Aziz K.', action: 'Test yakunladi (85%)', status: 'success' },
  { time: '10:35', user: 'Dilnoza R.', action: 'Kurs boshladi: Atom tuzilishi', status: 'info' },
  { time: '10:20', user: 'Jasur A.', action: 'Yangi foydalanuvchi ro‘yxatdan o‘tdi', status: 'info' },
  { time: '09:55', user: 'Madina Y.', action: 'Test yakunladi (60%)', status: 'warning' },
  { time: '09:30', user: 'Bobur T.', action: 'AI Yordamchidan so‘radi', status: 'info' },
];

class AdminPanel {
  constructor() {
    this.users = JSON.parse(localStorage.getItem('kimyo_admin_users') || 'null') || [...DEMO_USERS];
    this.courses = [];
    this.quizzes = [];
    this.elements = [];
  }

  isLoggedIn() {
    return localStorage.getItem('kimyo_admin_auth') === 'true';
  }

  login(email, password) {
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      localStorage.setItem('kimyo_admin_auth', 'true');
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem('kimyo_admin_auth');
    location.reload();
  }

  async loadData() {
    try {
      const [cRes, qRes] = await Promise.all([
        fetch('data/courses.json'),
        fetch('data/quizzes.json')
      ]);
      this.courses = await cRes.json();
      this.quizzes = await qRes.json();
    } catch (e) {
      console.warn('Data load partial', e);
    }

    // Elements from periodic table if available
    if (typeof ELEMENTS !== 'undefined') {
      this.elements = ELEMENTS;
    } else {
      // Minimal fallback
      this.elements = [
        { n: 1, s: 'H', name: { uz: 'Vodorod' }, mass: 1.008, cat: 'nonmetal' },
        { n: 8, s: 'O', name: { uz: 'Kislorod' }, mass: 15.999, cat: 'nonmetal' },
        { n: 11, s: 'Na', name: { uz: 'Natriy' }, mass: 22.990, cat: 'alkali' },
        { n: 17, s: 'Cl', name: { uz: 'Xlor' }, mass: 35.453, cat: 'halogen' },
        { n: 26, s: 'Fe', name: { uz: 'Temir' }, mass: 55.845, cat: 'transition' },
      ];
    }
  }

  showDashboard() {
    document.getElementById('loginGate').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'flex';
    this.renderDashboard();
    this.renderUsers();
    this.renderCourses();
    this.renderQuizzes();
    this.renderElements();
    this.renderStats();
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  renderDashboard() {
    const quizResults = JSON.parse(localStorage.getItem('kimyo_quiz_results') || '[]');
    const stats = [
      { icon: '👥', cls: 'blue', val: this.users.length, lbl: 'Foydalanuvchilar' },
      { icon: '📚', cls: 'green', val: this.courses.length || 20, lbl: 'Kurslar' },
      { icon: '📝', cls: 'purple', val: this.quizzes.length || 4, lbl: 'Testlar' },
      { icon: '🧪', cls: 'orange', val: 118, lbl: 'Elementlar' },
    ];

    document.getElementById('dashStats').innerHTML = stats.map(s => `
      <div class="stat-card">
        <div class="stat-icon ${s.cls}">${s.icon}</div>
        <div>
          <div class="stat-val">${s.val}</div>
          <div class="stat-lbl">${s.lbl}</div>
        </div>
      </div>
    `).join('');

    document.getElementById('activityTable').innerHTML = DEMO_ACTIVITY.map(a => `
      <tr>
        <td>${a.time}</td>
        <td>${a.user}</td>
        <td>${a.action}</td>
        <td><span class="badge badge-${a.status === 'success' ? 'green' : a.status === 'warning' ? 'yellow' : 'blue'}">${a.status}</span></td>
      </tr>
    `).join('');
  }

  renderUsers(filter = '') {
    let list = this.users;
    if (filter) {
      const q = filter.toLowerCase();
      list = list.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
    }

    const roleBadge = { admin: 'red', teacher: 'purple', student: 'blue' };
    document.getElementById('usersTable').innerHTML = list.map(u => `
      <tr data-id="${u.id}">
        <td><strong>${u.name}</strong></td>
        <td>${u.email}</td>
        <td><span class="badge badge-${roleBadge[u.role] || 'blue'}">${u.role}</span></td>
        <td>${u.points}</td>
        <td>${u.date}</td>
        <td>
          <div class="actions">
            <button title="Tahrirlash" class="edit-user" data-id="${u.id}"><i data-lucide="pencil" style="width:14px;height:14px"></i></button>
            <button title="O‘chirish" class="danger delete-user" data-id="${u.id}"><i data-lucide="trash-2" style="width:14px;height:14px"></i></button>
          </div>
        </td>
      </tr>
    `).join('');

    if (typeof lucide !== 'undefined') lucide.createIcons();

    document.querySelectorAll('.delete-user').forEach(btn => {
      btn.addEventListener('click', () => {
        if (confirm('Bu foydalanuvchini o‘chirishni xohlaysizmi?')) {
          this.users = this.users.filter(u => u.id !== parseInt(btn.dataset.id));
          localStorage.setItem('kimyo_admin_users', JSON.stringify(this.users));
          this.renderUsers(document.getElementById('userSearch')?.value || '');
          if (typeof app !== 'undefined') app.showToast('Foydalanuvchi o‘chirildi', 'success');
        }
      });
    });

    document.querySelectorAll('.edit-user').forEach(btn => {
      btn.addEventListener('click', () => {
        const user = this.users.find(u => u.id === parseInt(btn.dataset.id));
        if (!user) return;
        const newName = prompt('Ism:', user.name);
        if (newName && newName.trim()) {
          user.name = newName.trim();
          localStorage.setItem('kimyo_admin_users', JSON.stringify(this.users));
          this.renderUsers(document.getElementById('userSearch')?.value || '');
          if (typeof app !== 'undefined') app.showToast('Saqlandi', 'success');
        }
      });
    });
  }

  renderCourses() {
    const levelMap = { beginner: 'Boshlang‘ich', intermediate: 'O‘rta', advanced: 'Murakkab' };
    const levelBadge = { beginner: 'green', intermediate: 'yellow', advanced: 'purple' };

    document.getElementById('coursesTable').innerHTML = (this.courses.length ? this.courses : []).map(c => `
      <tr>
        <td><strong>${c.title?.uz || c.title || c.id}</strong></td>
        <td><span class="badge badge-${levelBadge[c.level] || 'blue'}">${levelMap[c.level] || c.level}</span></td>
        <td>${c.lessons}</td>
        <td>${c.hours}</td>
        <td>
          <div class="actions">
            <button title="Ko‘rish"><i data-lucide="eye" style="width:14px;height:14px"></i></button>
            <button title="Tahrirlash"><i data-lucide="pencil" style="width:14px;height:14px"></i></button>
          </div>
        </td>
      </tr>
    `).join('') || '<tr><td colspan="5" class="empty-state">Kurslar yuklanmadi</td></tr>';

    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  renderQuizzes() {
    const levelMap = { beginner: 'Boshlang‘ich', intermediate: 'O‘rta', advanced: 'Murakkab', olympiad: 'Olimpiada' };
    const levelBadge = { beginner: 'green', intermediate: 'yellow', advanced: 'blue', olympiad: 'purple' };

    document.getElementById('quizzesTable').innerHTML = (this.quizzes.length ? this.quizzes : []).map(q => `
      <tr>
        <td><strong>${q.title?.uz || q.title || q.id}</strong></td>
        <td><span class="badge badge-${levelBadge[q.level] || 'blue'}">${levelMap[q.level] || q.level}</span></td>
        <td>${q.questions?.length || 0}</td>
        <td>${Math.floor((q.timeLimit || 0) / 60)} min</td>
        <td>
          <div class="actions">
            <button title="Ko‘rish"><i data-lucide="eye" style="width:14px;height:14px"></i></button>
            <button title="Tahrirlash"><i data-lucide="pencil" style="width:14px;height:14px"></i></button>
          </div>
        </td>
      </tr>
    `).join('') || '<tr><td colspan="5" class="empty-state">Testlar yuklanmadi</td></tr>';

    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  renderElements(filter = '') {
    let list = this.elements.slice(0, 30); // show first 30 for performance
    if (filter) {
      const q = filter.toLowerCase();
      list = this.elements.filter(e =>
        e.s.toLowerCase().includes(q) ||
        String(e.n).includes(q) ||
        (e.name?.uz || '').toLowerCase().includes(q)
      ).slice(0, 30);
    }

    document.getElementById('elementsTable').innerHTML = list.map(e => `
      <tr>
        <td>${e.n}</td>
        <td><strong>${e.s}</strong></td>
        <td>${e.name?.uz || e.name?.en || '—'}</td>
        <td>${e.mass}</td>
        <td><span class="badge badge-blue">${e.cat}</span></td>
        <td>
          <div class="actions">
            <button title="Ko‘rish"><i data-lucide="eye" style="width:14px;height:14px"></i></button>
          </div>
        </td>
      </tr>
    `).join('') || '<tr><td colspan="6" class="empty-state">Element topilmadi</td></tr>';

    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  renderStats() {
    const quizResults = JSON.parse(localStorage.getItem('kimyo_quiz_results') || '[]');
    const courseProgress = JSON.parse(localStorage.getItem('kimyo_course_progress') || '{}');

    const stats = [
      { icon: '👥', cls: 'blue', val: this.users.length, lbl: 'Foydalanuvchilar' },
      { icon: '📚', cls: 'green', val: Object.keys(courseProgress).length, lbl: 'Boshlangan kurslar' },
      { icon: '📝', cls: 'purple', val: quizResults.length, lbl: 'Ishlangan testlar' },
      { icon: '⭐', cls: 'orange', val: quizResults.length ? Math.round(quizResults.reduce((s, r) => s + r.percent, 0) / quizResults.length) + '%' : '—', lbl: 'O‘rtacha natija' },
    ];

    document.getElementById('fullStats').innerHTML = stats.map(s => `
      <div class="stat-card">
        <div class="stat-icon ${s.cls}">${s.icon}</div>
        <div>
          <div class="stat-val">${s.val}</div>
          <div class="stat-lbl">${s.lbl}</div>
        </div>
      </div>
    `).join('');

    document.getElementById('resultsTable').innerHTML = quizResults.slice(-10).reverse().map(r => `
      <tr>
        <td>${r.title || r.quizId}</td>
        <td><span class="badge badge-${r.percent >= 70 ? 'green' : r.percent >= 40 ? 'yellow' : 'red'}">${r.percent}% (${r.correct}/${r.total})</span></td>
        <td>${r.date ? new Date(r.date).toLocaleDateString('uz') : '—'}</td>
      </tr>
    `).join('') || '<tr><td colspan="3" class="empty-state">Hali test ishlanmagan</td></tr>';
  }

  switchSection(section) {
    document.querySelectorAll('.section-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

    document.getElementById('section-' + section)?.classList.add('active');
    document.querySelector(`.nav-link[data-section="${section}"]`)?.classList.add('active');

    const titles = {
      dashboard: 'Dashboard',
      users: 'Foydalanuvchilar',
      courses: 'Kurslar',
      quizzes: 'Testlar',
      elements: 'Elementlar',
      stats: 'Statistika',
      settings: 'Sozlamalar'
    };
    document.getElementById('sectionTitle').textContent = titles[section] || section;

    // Close mobile sidebar
    document.getElementById('adminSidebar')?.classList.remove('open');
  }

  async init() {
    // Login form
    document.getElementById('adminLoginBtn')?.addEventListener('click', () => {
      const email = document.getElementById('adminEmail').value.trim();
      const password = document.getElementById('adminPassword').value;
      if (this.login(email, password)) {
        this.loadData().then(() => this.showDashboard());
      } else {
        document.getElementById('loginError').style.display = 'block';
      }
    });

    // Enter key
    document.getElementById('adminPassword')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') document.getElementById('adminLoginBtn').click();
    });

    // Already logged in?
    if (this.isLoggedIn()) {
      await this.loadData();
      this.showDashboard();
    }

    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        this.switchSection(link.dataset.section);
      });
    });

    // Logout
    document.getElementById('adminLogout')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.logout();
    });

    // User search
    document.getElementById('userSearch')?.addEventListener('input', (e) => {
      this.renderUsers(e.target.value.trim());
    });

    // Element search
    document.getElementById('elementAdminSearch')?.addEventListener('input', (e) => {
      this.renderElements(e.target.value.trim());
    });

    // Add user
    document.getElementById('addUserBtn')?.addEventListener('click', () => {
      const name = prompt('Yangi foydalanuvchi ismi:');
      if (!name) return;
      const email = prompt('Email:');
      if (!email) return;
      const id = Math.max(0, ...this.users.map(u => u.id)) + 1;
      this.users.push({
        id, name, email, role: 'student', points: 0,
        date: new Date().toISOString().slice(0, 10)
      });
      localStorage.setItem('kimyo_admin_users', JSON.stringify(this.users));
      this.renderUsers();
      if (typeof app !== 'undefined') app.showToast('Foydalanuvchi qo‘shildi', 'success');
    });

    // Settings save
    document.getElementById('saveSettings')?.addEventListener('click', () => {
      if (typeof app !== 'undefined') app.showToast('Sozlamalar saqlandi', 'success');
    });

    // Mobile sidebar
    document.getElementById('sidebarToggle')?.addEventListener('click', () => {
      document.getElementById('adminSidebar')?.classList.toggle('open');
    });

    // Theme
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        if (typeof app !== 'undefined') app.toggleTheme();
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.adminPanel = new AdminPanel();
  window.adminPanel.init();
});

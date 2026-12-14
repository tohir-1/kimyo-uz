// Kimyo.uz - AI Chemistry Tutor (Demo mode + ready for backend)

class AITutor {
  constructor() {
    this.messages = [];
    this.isThinking = false;
    // Demo knowledge base for offline mode
    this.knowledge = this.buildKnowledge();
  }

  buildKnowledge() {
    return [
      {
        keywords: ['atom', 'атом', 'proton', 'протон', 'elektron', 'электрон', 'neytron', 'нейтрон'],
        answers: {
          uz: "Atom — moddaning eng kichik zarrachasi. U yadro (proton + neytron) va elektronlardan iborat. Proton musbat, elektron manfiy, neytron neytral zaryadga ega. Atom raqami — protonlar soni.",
          ru: "Атом — мельчайшая частица вещества. Состоит из ядра (протоны + нейтроны) и электронов. Протон положительный, электрон отрицательный, нейтрон нейтрален. Атомный номер — число протонов.",
          en: "An atom is the smallest particle of matter. It consists of a nucleus (protons + neutrons) and electrons. Proton is positive, electron negative, neutron neutral. Atomic number is the number of protons."
        }
      },
      {
        keywords: ['suv', 'вода', 'water', 'h2o', 'h₂o'],
        answers: {
          uz: "Suv (H₂O) — ikkita vodorod va bitta kislorod atomidan iborat. Polar kovalent bog‘lanishga ega. Suvda vodorod bog‘lanishlari bor, shuning uchun qaynash nuqtasi nisbatan yuqori.",
          ru: "Вода (H₂O) состоит из двух атомов водорода и одного атома кислорода. Имеет полярную ковалентную связь. Благодаря водородным связям температура кипения относительно высока.",
          en: "Water (H₂O) consists of two hydrogen atoms and one oxygen atom. It has polar covalent bonds. Hydrogen bonding gives it a relatively high boiling point."
        }
      },
      {
        keywords: ['molyar', 'моляр', 'molar', 'massa', 'масса', 'mass'],
        answers: {
          uz: "Molyar massa (M) — 1 mol moddaning massasi (g/mol). Hisoblash: formuladagi har bir element atom massasini indeksga ko‘paytirib yig‘indisini oling. Masalan, H₂O: 2×1.008 + 15.999 = 18.015 g/mol. Formula: n = m / M.",
          ru: "Молярная масса (M) — масса 1 моль вещества (г/моль). Сложите атомные массы элементов с учётом индексов. Например, H₂O: 2×1.008 + 15.999 = 18.015 г/моль. Формула: n = m / M.",
          en: "Molar mass (M) is the mass of 1 mole of substance (g/mol). Add atomic masses times their indices. Example H₂O: 2×1.008 + 15.999 = 18.015 g/mol. Formula: n = m / M."
        }
      },
      {
        keywords: ['kislota', 'кислота', 'acid', 'asos', 'основание', 'base', 'ph', 'pH'],
        answers: {
          uz: "Kislotalar H⁺ (yoki H₃O⁺) ionlarini beradi, asoslar OH⁻ qabul qiladi yoki beradi. pH shkalasi 0–14: pH < 7 — kislotali, pH = 7 — neytral, pH > 7 — asosli. Kuchli kislotalar to‘liq dissotsiatsiyalanadi.",
          ru: "Кислоты отдают ионы H⁺ (или H₃O⁺), основания отдают или принимают OH⁻. Шкала pH 0–14: pH < 7 — кислотная, pH = 7 — нейтральная, pH > 7 — щелочная. Сильные кислоты полностью диссоциируют.",
          en: "Acids donate H⁺ (or H₃O⁺) ions, bases donate or accept OH⁻. pH scale 0–14: pH < 7 acidic, pH = 7 neutral, pH > 7 basic. Strong acids fully dissociate."
        }
      },
      {
        keywords: ['reaksiya', 'реакция', 'reaction', 'tenglama', 'уравнение', 'equation'],
        answers: {
          uz: "Kimyoviy reaksiya — moddalarning o‘zgarishi. Asosiy turlar: birikish (A+B→AB), parchalanish (AB→A+B), o‘rin almaşish (A+BC→AC+B), almashish (AB+CD→AD+CB). Tenglamada atomlar soni saqlanishi kerak (massa saqlanish qonuni).",
          ru: "Химическая реакция — превращение веществ. Основные типы: соединение (A+B→AB), разложение (AB→A+B), замещение (A+BC→AC+B), обмен (AB+CD→AD+CB). Число атомов должно сохраняться (закон сохранения массы).",
          en: "A chemical reaction transforms substances. Main types: combination (A+B→AB), decomposition (AB→A+B), displacement (A+BC→AC+B), exchange (AB+CD→AD+CB). Atom counts must be conserved (law of conservation of mass)."
        }
      },
      {
        keywords: ['oksidlanish', 'окисление', 'oxidation', 'redoks', 'redox', 'qaytarilish', 'восстановление'],
        answers: {
          uz: "Oksidlanish — elektron yo‘qotish (oksidlanish darajasi oshadi). Qaytarilish — elektron qabul qilish (oksidlanish darajasi kamayadi). Oksidlovchi — elektron qabul qiluvchi, qaytaruvchi — elektron beruvchi. Misollar: 2Mg + O₂ → 2MgO.",
          ru: "Окисление — потеря электронов (степень окисления растёт). Восстановление — принятие электронов (степень окисления уменьшается). Окислитель принимает электроны, восстановитель отдаёт. Пример: 2Mg + O₂ → 2MgO.",
          en: "Oxidation is loss of electrons (oxidation state increases). Reduction is gain of electrons (oxidation state decreases). Oxidizing agent accepts electrons, reducing agent donates. Example: 2Mg + O₂ → 2MgO."
        }
      },
      {
        keywords: ['bog‘lanish', 'связь', 'bond', 'ion', 'ион', 'kovalent', 'ковалент', 'metall', 'металл'],
        answers: {
          uz: "Asosiy bog‘lanish turlari: 1) Ion — elektron o‘tishi (metall + metallmas, masalan NaCl). 2) Kovalent — elektron ulashish (H₂, H₂O). 3) Metall — delokalizatsiyalangan elektronlar. Polar kovalentda elektronlar teng bo‘linmaydi.",
          ru: "Основные типы связей: 1) Ионная — переход электронов (металл + неметалл, например NaCl). 2) Ковалентная — обобществление электронов (H₂, H₂O). 3) Металлическая — делокализованные электроны. В полярной ковалентной электроны делятся неравномерно.",
          en: "Main bond types: 1) Ionic — electron transfer (metal + nonmetal, e.g. NaCl). 2) Covalent — electron sharing (H₂, H₂O). 3) Metallic — delocalized electrons. In polar covalent, electrons are not shared equally."
        }
      },
      {
        keywords: ['davriy', 'периодическ', 'periodic', 'mendeleyev', 'менделеев', 'jadval', 'таблица', 'table'],
        answers: {
          uz: "Davriy jadval elementlarni atom raqami bo‘yicha joylashtiradi. Davr — gorizontal qator, guruh — vertikal ustun. Chapda metallar, o‘ngda metallmaslar. Guruh bo‘yicha valent elektronlar soni o‘xshash, davr bo‘yicha xossalar o‘zgaradi.",
          ru: "Периодическая таблица располагает элементы по атомному номеру. Период — горизонтальный ряд, группа — вертикальный столбец. Слева металлы, справа неметаллы. В группе похожее число валентных электронов, по периоду свойства меняются.",
          en: "The periodic table arranges elements by atomic number. Period is a horizontal row, group is a vertical column. Metals on the left, nonmetals on the right. Groups share similar valence electrons; properties change across a period."
        }
      },
      {
        keywords: ['mol', 'моль', 'avogadro', 'авогадро', 'na', 'nₐ'],
        answers: {
          uz: "1 mol = 6.022×10²³ zarra (Avogadro soni, N_A). Formuralar: n = m/M, m = n×M, N = n×N_A, C = n/V. Kalkulyator sahifasida hisoblab ko‘ring!",
          ru: "1 моль = 6.022×10²³ частиц (число Авогадро, N_A). Формулы: n = m/M, m = n×M, N = n×N_A, C = n/V. Попробуйте на странице калькулятора!",
          en: "1 mole = 6.022×10²³ particles (Avogadro's number, N_A). Formulas: n = m/M, m = n×M, N = n×N_A, C = n/V. Try the calculator page!"
        }
      },
      {
        keywords: ['organik', 'органическ', 'organic', 'uglevodorod', 'углеводород', 'hydrocarbon'],
        answers: {
          uz: "Organik kimyo — uglerod birikmalari haqidagi fan. Asosiy uglevodorodlar: alkanlar (C_nH_{2n+2}), alkenlar (C_nH_{2n}), alkinlar (C_nH_{2n-2}). Funksional guruhlar: −OH (spirt), −COOH (karbon kislota), −CHO (aldegid).",
          ru: "Органическая химия — наука о соединениях углерода. Основные углеводороды: алканы (C_nH_{2n+2}), алкены (C_nH_{2n}), алкины (C_nH_{2n-2}). Функциональные группы: −OH (спирт), −COOH (карбоновая кислота), −CHO (альдегид).",
          en: "Organic chemistry studies carbon compounds. Main hydrocarbons: alkanes (C_nH_{2n+2}), alkenes (C_nH_{2n}), alkynes (C_nH_{2n-2}). Functional groups: −OH (alcohol), −COOH (carboxylic acid), −CHO (aldehyde)."
        }
      }
    ];
  }

  findAnswer(question) {
    const lang = (typeof i18n !== 'undefined') ? i18n.currentLang : 'uz';
    const q = question.toLowerCase();

    for (const item of this.knowledge) {
      if (item.keywords.some(k => q.includes(k.toLowerCase()))) {
        return item.answers[lang] || item.answers.en;
      }
    }

    // Default fallback
    const defaults = {
      uz: "Bu savol bo‘yicha demo rejimda aniq javob topilmadi. Quyidagi mavzular bo‘yicha so‘rang: atom, suv, molyar massa, kislota/asos, reaksiyalar, bog‘lanishlar, davriy jadval, mol, organik kimyo. Yoki kalkulyator va testlar sahifalaridan foydalaning!",
      ru: "В демо-режиме точный ответ не найден. Спросите о: атом, вода, молярная масса, кислота/основание, реакции, связи, периодическая таблица, моль, органическая химия. Или используйте калькулятор и тесты!",
      en: "No exact answer found in demo mode. Ask about: atom, water, molar mass, acid/base, reactions, bonds, periodic table, mole, organic chemistry. Or use the calculator and quizzes!"
    };
    return defaults[lang] || defaults.en;
  }

  async sendMessage(text) {
    if (!text.trim() || this.isThinking) return;

    this.messages.push({ role: 'user', content: text });
    this.renderMessages();
    this.isThinking = true;
    this.renderMessages();

    // Simulate thinking delay
    await new Promise(r => setTimeout(r, 600 + Math.random() * 800));

    // In real mode, this would call a backend API
    // const response = await fetch('/api/ai-tutor', { method: 'POST', body: JSON.stringify({ message: text, lang }) });
    // For now: demo mode
    const answer = this.findAnswer(text);
    
    this.messages.push({ role: 'assistant', content: answer });
    this.isThinking = false;
    this.renderMessages();
  }

  renderMessages() {
    const container = document.getElementById('chatMessages');
    if (!container) return;

    const lang = (typeof i18n !== 'undefined') ? i18n.currentLang : 'uz';

    let html = this.messages.map(m => `
      <div class="chat-msg ${m.role}">
        <div class="msg-avatar">${m.role === 'user' ? '👤' : '🤖'}</div>
        <div class="msg-bubble">${this.escapeHtml(m.content)}</div>
      </div>
    `).join('');

    if (this.isThinking) {
      html += `
        <div class="chat-msg assistant">
          <div class="msg-avatar">🤖</div>
          <div class="msg-bubble thinking">
            <span class="dot"></span><span class="dot"></span><span class="dot"></span>
          </div>
        </div>
      `;
    }

    container.innerHTML = html;
    container.scrollTop = container.scrollHeight;
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  init() {
    const form = document.getElementById('chatForm');
    const input = document.getElementById('chatInput');
    const examples = document.querySelectorAll('.example-q');

    // Welcome message
    const welcome = {
      uz: "Salom! Men AI kimyo yordamchisiman (demo rejim). Atom, reaksiyalar, formulalar, kislotalar va boshqa mavzular bo‘yicha savol bering.",
      ru: "Привет! Я AI помощник по химии (демо режим). Задайте вопрос об атомах, реакциях, формулах, кислотах и других темах.",
      en: "Hello! I'm an AI chemistry tutor (demo mode). Ask me about atoms, reactions, formulas, acids and more."
    };
    const lang = (typeof i18n !== 'undefined') ? i18n.currentLang : 'uz';
    this.messages.push({ role: 'assistant', content: welcome[lang] || welcome.en });
    this.renderMessages();

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (text) {
        input.value = '';
        this.sendMessage(text);
      }
    });

    examples.forEach(btn => {
      btn.addEventListener('click', () => {
        this.sendMessage(btn.textContent);
      });
    });

    // Demo mode badge
    const badge = document.getElementById('demoBadge');
    // Demo badge hidden by default
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('chatMessages')) {
    window.aiTutor = new AITutor();
    window.aiTutor.init();
  }
});

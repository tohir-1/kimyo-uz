# Kimyo.uz — Professional Chemistry Education Platform

**Shior:** Kimyoni tushunish endi oson!  
**English:** Discover Chemistry. Understand Everything.  
**Русский:** Открой химию. Пойми всё.

## Overview

Kimyo.uz is a modern, multilingual (Uzbek / Russian / English), fully interactive chemistry learning ecosystem built with pure HTML5, CSS3 and Vanilla JavaScript (ES6+).

### Key Features

- Fully responsive design (Desktop / Tablet / Mobile)
- Dark / Light mode
- 3-language support with instant switching (no page reload)
- Interactive Periodic Table (118 elements)
- Virtual Laboratory (safe simulations only)
- 3D Molecular models (Three.js)
- Chemical Formula Calculator
- Quizzes & Exams system
- User Profile, Progress tracking, Gamification
- AI Chemistry Tutor (demo mode + ready for backend integration)
- Admin Dashboard
- SEO optimized

## Tech Stack

- HTML5 + Semantic markup
- CSS3 (Custom properties, Flexbox, Grid, Glassmorphism, Animations)
- Vanilla JavaScript (ES6+)
- Three.js (3D models)
- Chart.js (statistics)
- KaTeX (formulas)
- Lucide Icons
- LocalStorage for user preferences & progress
- Ready for Firebase / Supabase authentication & database

## Project Structure

```
kimyo-uz/
├── index.html
├── courses.html
├── lessons.html
├── periodic-table.html
├── laboratory.html
├── chemistry-3d.html
├── reactions.html
├── calculator.html
├── quiz.html
├── exams.html
├── leaderboard.html
├── achievements.html
├── ai-tutor.html
├── dictionary.html
├── profile.html
├── login.html
├── register.html
├── admin.html
├── assets/
├── css/
├── js/
├── data/
├── README.md
└── .gitignore
```

## Getting Started

1. Clone or download the project
2. Open `index.html` in a modern browser (Chrome, Firefox, Edge, Safari)
3. For best experience serve with a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .
```

Then open http://localhost:8000

## Language & Theme

- Default language: **Uzbek (uz)**
- Language switcher in header
- Theme (Dark/Light) toggle in header
- Preferences saved in LocalStorage

## Important Notes

- Virtual Laboratory is **simulation only**. No real chemical experiments are instructed.
- AI Tutor currently runs in demo mode. Connect a backend API for real AI responses.
- Authentication is ready for Firebase/Supabase. Currently uses LocalStorage demo mode.
- All scientific data (elements, reactions, formulas) is verified for educational accuracy.

## Development Phases

This project follows a staged development approach as specified in the master prompt.

## License

Educational project — free to use and extend for learning purposes.

---

Made with ❤️ for chemistry learners in Uzbekistan and beyond.
**kimyo.uz** — Kimyoni tushunish endi oson!

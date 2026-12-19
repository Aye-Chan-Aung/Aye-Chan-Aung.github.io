# Aye Chan Aung — Personal Portfolio

> Build plan and specification for my personal portfolio website.
> This README is written to be handed to Claude Code: each phase below is a self-contained task.

**Goal:** a fast, modern, single-page portfolio that gets me an internship in **Data Science / Machine Learning / Full-Stack Web Development**, built from my CV and my GitHub repositories.

**Live URL (target):** `https://aye-chan-aung.github.io` (or a custom domain later)

---

## 0. Working on the site

```bash
npm install        # once
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve dist/ at http://localhost:4173
npm run lint       # oxlint
```

- **Change any text, project, skill or link:** edit `src/data/profile.ts`.
- **Project detail pages** (`/projects/<slug>/`): edit `src/data/caseStudies.ts`. Each entry has facts, metrics and sections built from blocks (paragraph, list, steps, table, figure, callout, code). The build writes one HTML file per entry with its own title and description. Charts go in `public/projects/`.
- **Add images:** put a WebP in `public/` and set `about.photo` (hero portrait) or `research.plotImage` (LIME/SHAP plot) in `profile.ts`. Project screenshots go in `public/projects/`.
- **Paper link:** set `research.paperUrl` in `profile.ts`.
- **CV:** replace `public/Aye_Chan_Aung_CV.pdf` (keep the file name).
- **Design:** `design-handoff/` holds the approved spec (`DESIGN_SPEC.md` replaces §8 below) and the reference page.
- **Deploy:** push to `main` on the `Aye-Chan-Aung.github.io` repo; `.github/workflows/deploy.yml` builds and publishes to GitHub Pages (set Settings → Pages → Source to "GitHub Actions" once).

---

## 1. Positioning

| | |
|---|---|
| **Name** | Aye Chan Aung |
| **Headline** | Computer Science Student @ KMUTT · Data Science, ML & Full-Stack Developer |
| **Tagline** | "I build explainable AI models and the web apps that put them in people's hands." |
| **Location** | Bangkok, Thailand |
| **Status badge** | 🟢 Open to internships |
| **Primary CTA** | Download CV · Contact me |

Target readers are recruiters and engineering leads who skim in under 60 seconds. The hero, the top 3 projects and the contact button must all be reachable without effort.

---

## 2. Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **React + Vite** (TypeScript) | I already use React; Vite is fast and deploys as static files |
| Styling | **Tailwind CSS** | Quick, consistent, easy dark mode |
| Animation | **Framer Motion** | Subtle scroll reveals, no heavy effects |
| Icons | **lucide-react** + **react-icons** (for tech logos) | |
| Content | One typed data file: `src/data/profile.ts` | Update the site without touching components |
| Hosting | **GitHub Pages** via GitHub Actions | Free, lives next to my repos |
| Analytics (optional) | Plausible or Umami | Privacy-friendly |

No backend is needed. The contact section uses a `mailto:` link (optionally Formspree later).

---

## 3. Site structure (single page + anchors)

1. **Navbar** — logo "ACA", links (About, Skills, Projects, Research, Education, Contact), dark/light toggle, "Resume" button.
2. **Hero** — name, headline, tagline, "Open to internships" badge, buttons: *View Projects*, *Download CV*; icons for GitHub, LinkedIn, Email.
3. **About** — short paragraph from my CV profile, plus quick facts: KMUTT CS (2023 – present), GPA 3.63/4.00, Bangkok, English & Burmese.
4. **Featured Research** — highlight card for the MentalRoBERTa paper/internship (my strongest item).
5. **Projects** — filterable grid: *All · AI/ML · Data Analysis · Web & Mobile*.
6. **Skills** — grouped chips (see §5).
7. **Education** — KMUTT card with relevant courses.
8. **Contact** — email, LinkedIn, GitHub, and a short call to action.
9. **Footer** — © 2026 Aye Chan Aung · Built with React & Tailwind.

Optional later: a `/projects/:slug` detail page per project with problem → approach → results → what I learned.

---

## 4. Content: projects

Each project card shows: title, role, date, one-line summary, 2–3 key results, tech tags, and links (GitHub / Demo).

### ⭐ Featured

| # | Project | Role · Date | Key results to show | Tags | Repo |
|---|---|---|---|---|---|
| 1 | **Detecting Suicidal Ideation with MentalRoBERTa, LIME & SHAP** | Research Intern, Yuan Ze University (Taiwan) × KMUTT · 06/2026 | Fine-tuned MentalRoBERTa on **229,000+** Reddit posts; **98.89% accuracy & F1** on a 45,900-post test set; benchmarked vs DistilBERT, BERT, RoBERTa; negation-preserving stop-word filter for clearer LIME/SHAP explanations | PyTorch, Hugging Face, NLP, XAI | [repo](https://github.com/Aye-Chan-Aung/Detecting-Suicidal-Ideation-with-MentalRoBERTa-LIME-SHAP) |
| 2 | **Asset AI — AI-Powered Financial Intelligence Terminal** | Full-Stack & AI Agent Developer, KMUTT Capstone · 2026 – present | Terminal-style platform: watchlists, portfolio P&L, sector performance, news; Claude-powered AI analyst using live ticker context (price, market cap, P/E) with "beginner" and "technical (EMA, RSI)" answer modes | React, Node.js, LLM integration, AI agents | [repo](https://github.com/Aye-Chan-Aung/Capstone-Project-UI-Prototype) |
| 3 | **Sleep Apnea Detection from Breathing Sounds** | CSC532 Machine Learning · 2026 | SE-ResNet CNN on mel-spectrograms; **76.3% accuracy, 0.818 ROC-AUC** with patient-level evaluation | PyTorch, CNN, Audio, Deep Learning | [repo](https://github.com/Aye-Chan-Aung/Sleep-Apnea-Detection-From-Breathing-Sounds-Using-Deep-Learning) |

> Note: the Sleep Apnea project is on GitHub but not on my CV yet. Consider adding it to the CV too.

### AI / ML & Data

| Project | Date | Highlights | Tags | Repo |
|---|---|---|---|---|
| **Advanced House Price Prediction (Kaggle)** | 10/2025 | Custom `StackedAveragedModel` (Ridge, Lasso, ElasticNet, GBoost) blended 70/15/15 with XGBoost & LightGBM | Scikit-Learn, XGBoost, LightGBM | [repo](https://github.com/Aye-Chan-Aung/Data-Science-Project-House-Price-Estimation-) |
| **Customer Shopping Behavior Analysis** | 12/2025 | 3,900+ transactions; 10+ SQL queries on discounts, loyalty, subscriptions; Power BI dashboard | Python, SQL, Power BI, Pandas | [repo](https://github.com/Aye-Chan-Aung/Customer-Behavior-Analysis) |
| **Sleep & Health Data Analysis** | 12/2025 | 100+ participants; SciPy significance tests on sleep, activity, gender & disorders; Seaborn/Matplotlib visuals | Python, Pandas, SciPy, Seaborn | [repo](https://github.com/Aye-Chan-Aung/Sleep-And-Health-Analysis) |

### Web & Mobile

| Project | Role · Date | Highlights | Tags | Repo |
|---|---|---|---|---|
| **Trasholini — Waste Disposal Assistant** | Frontend Dev & PM · 05/2025 | Real-time camera waste classification UI, disposal guidance, bin preferences; led WBS & Wideband Delphi estimation | Mobile, AI integration, PM | _add link or mark private_ |
| **Echo — Audio Journaling App** | Frontend Dev & PM · 04/2025 | Flutter UI for recording/playback across iOS & Android; on-time delivery as PM | Flutter, Dart, PM | _add link or mark private_ |
| **Property Seeker — Real Estate Platform** | Full-Stack Dev · 06/2024 | Property cards, dynamic search filters, responsive layout, frontend + backend | JavaScript, CSS, Node.js | _add link or mark private_ |

> Trasholini, Echo and Property Seeker aren't in my public GitHub. Either make the repos public, add screenshots/demo videos, or show the card with a "Team project · private repo" label.

---

## 5. Content: skills

| Group | Items |
|---|---|
| **AI / ML** | PyTorch, Hugging Face Transformers, Scikit-Learn, XGBoost, LightGBM, NLP, Explainable AI (LIME, SHAP), LLM Integration |
| **Data** | Python, Pandas, NumPy, SciPy, SQL, Power BI, Matplotlib, Seaborn |
| **Web & Mobile** | React, Node.js, HTML, CSS, JavaScript, Flutter |
| **Languages** | Python, Java, JavaScript, SQL, Dart |
| **Tools** | Git, GitHub, Jupyter |
| **Soft skills** | Leadership, Project management (WBS, Wideband Delphi), Communication, Teamwork, Problem-solving, Adaptability |
| **Spoken** | Burmese (native), English (upper intermediate) |

---

## 6. Content: education

**B.Sc. Computer Science** — King Mongkut's University of Technology Thonburi (KMUTT), Bangkok · 08/2023 – present
GPA **3.63 / 4.00**
Relevant courses: Full Stack Web Development · Artificial Intelligence · Data Science · Database Systems · Algorithms & Data Structures · Machine Learning & Agents

**Research Internship** — Yuan Ze University, Taoyuan, Taiwan · 2026

---

## 7. Contact & links

- Email: ayechanaung415@gmail.com
- LinkedIn: https://linkedin.com/in/aye-chan-aung-466b2630a/
- GitHub: https://github.com/Aye-Chan-Aung

Privacy: **do not put my phone number on the public site.** Keep it only in the downloadable PDF CV (or remove it there too).

---

## 8. Design guidelines

- **Mood:** clean, technical, confident. Dark mode by default with a light toggle.
- **Palette:** near-black background `#0B0F19`, surface `#111827`, text `#E5E7EB`, one accent (indigo `#6366F1` or teal `#14B8A6`).
- **Type:** Inter for text, JetBrains Mono for small labels/tags (nods to the "terminal" Asset AI style).
- **Layout:** max width ~1100px, generous spacing, cards with subtle borders and hover lift.
- **Metrics stand out:** numbers like *98.89%*, *229K posts*, *0.818 ROC-AUC* in the accent color.
- **Accessibility:** WCAG AA contrast, keyboard-navigable, `alt` text on all images, respects `prefers-reduced-motion`.
- **Performance:** Lighthouse ≥ 90 on all four scores; images in WebP, lazy-loaded.

---

## 9. Project structure

```
portfolio/
├── public/
│   ├── Aye_Chan_Aung_CV.pdf
│   ├── favicon.svg
│   ├── og-image.png              # 1200×630 social preview
│   └── projects/                 # screenshots, one per project
├── src/
│   ├── data/
│   │   └── profile.ts            # ALL content lives here (bio, skills, projects, links)
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── FeaturedResearch.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── Skills.tsx
│   │   ├── Education.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── ThemeToggle.tsx
│   ├── hooks/useTheme.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .github/workflows/deploy.yml  # build + deploy to GitHub Pages
├── index.html                    # title, meta description, Open Graph tags
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

### Data model (`src/data/profile.ts`)

```ts
export type ProjectCategory = "ai-ml" | "data" | "web-mobile";

export interface Project {
  slug: string;
  title: string;
  role: string;
  date: string;              // "06/2026" or "2026 – Present"
  category: ProjectCategory;
  featured: boolean;
  summary: string;           // one line
  highlights: string[];      // 2–3 bullets with numbers
  tags: string[];
  repo?: string;
  demo?: string;
  image?: string;            // /projects/<slug>.png
  privateRepo?: boolean;
}
```

---

## 10. Build phases (prompts for Claude Code)

Run one phase at a time. Commit after each.

**Phase 1 — Scaffold**
> Create a React + Vite + TypeScript project with Tailwind CSS, Framer Motion and lucide-react. Set up the folder structure in README §9, dark mode via a `class` strategy, and Inter + JetBrains Mono fonts.

**Phase 2 — Content**
> Create `src/data/profile.ts` with the data model in README §9 and fill it with all content from README §1, §4, §5, §6 and §7.

**Phase 3 — Layout & sections**
> Build Navbar, Hero, About, FeaturedResearch, Projects (with category filter), Skills, Education, Contact and Footer, all reading from `profile.ts`. Follow the design guidelines in README §8. Fully responsive from 360px to desktop.

**Phase 4 — Polish**
> Add scroll-reveal animations (respecting reduced motion), smooth anchor scrolling, active nav link highlighting, theme toggle saved to localStorage, and hover states on cards.

**Phase 5 — SEO & assets**
> Add meta description, Open Graph and Twitter card tags, favicon, `og-image.png`, and put my CV PDF in `public/` linked from the Resume button.

**Phase 6 — Deploy**
> Add a GitHub Actions workflow that builds and deploys to GitHub Pages on every push to `main`. Configure Vite's `base` correctly for the repo name.

**Phase 7 — Quality check**
> Run Lighthouse and fix anything under 90. Check keyboard navigation and colour contrast. Verify every external link works.

---

## 11. Before I start: my to-do list

- [ ] Add a README with screenshots/results to each GitHub repo (Customer-Behavior-Analysis, Sleep-And-Health-Analysis and House Price have no description yet)
- [ ] Take screenshots: Asset AI prototype, Power BI dashboard, LIME/SHAP plots, confusion matrices, mobile app screens
- [ ] Decide on Trasholini / Echo / Property Seeker links (public repo, demo video, or "private")
- [ ] Pick a professional photo (optional) for the Hero/About section
- [ ] Decide the repo name: `Aye-Chan-Aung.github.io` (root URL) or `portfolio`
- [ ] Export the latest CV as `Aye_Chan_Aung_CV.pdf`

## 12. Future ideas

- Project detail pages with case-study write-ups
- Blog / notes section (e.g. "What I learned fine-tuning MentalRoBERTa")
- Live demo of a small model (Hugging Face Space embed)
- "Ask my portfolio" chatbot using an LLM, as a nod to Asset AI

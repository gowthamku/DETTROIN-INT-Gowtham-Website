# DETTROIN-INT-Gowtham-Website | Vasant Valley School Redesign

## 👨‍💻 Candidate & Submission Details (Step 5 Requirement)

| Submission Field | Details |
| :--- | :--- |
| **Full Name** | Gowtham |
| **Intern ID** | DETTROIN-INT-Gowtham |
| **Email Address** | kummarigowthamkumar@gmail.com |
| **GitHub Username** | gowthamku |
| **GitHub Repository Link** | [https://github.com/gowthamku/DETTROIN-INT-Gowtham-Website.git](https://github.com/gowthamku/DETTROIN-INT-Gowtham-Website.git) |
| **Selected Website** | Vasant Valley School, New Delhi ([www.vasantvalley.org](https://www.vasantvalley.org/)) |
| **Live Demo Link** | [https://dettroin-int-gowtham-website.vercel.app/](https://dettroin-int-gowtham-website.vercel.app/) |

---

## 🛠️ Technologies Used

- **Frontend Framework & Core**: React 18, JavaScript (ES6+), Vite 6
- **Styling & Design System**: Tailwind CSS v3, PostCSS, Autoprefixer, Glassmorphic UI Utilities (`backdrop-filter`)
- **Icons & Animation**: Lucide React Icons, Canvas Confetti (celebratory admissions effect)
- **Typography**: Google Fonts (*Merriweather* Serif + *Plus Jakarta Sans*)
- **Version Control & CI/CD**: Git, GitHub, Vercel

---

## ✨ Key Improvements Made

1. **Modern Aesthetic & Brand Identity**:
   - Palette tailored around Vasant Valley's heritage: **Deep Maroon (`#701528`)**, **Sandstone Gold (`#C5A059`)**, and **Soft Cream / Dark Slate**.
   - Glassmorphism design system (`backdrop-filter: blur()`), custom scrollbars, and smooth micro-animations.

2. **Interactive 4-Step Online Admissions Portal Wizard**:
   - Replaced static PDF circulars with a guided step-by-step registration wizard (Student Details -> Parent Details -> Grade & Track -> Instant Application Reference ID Generator `VVS-2026-XXXXXX` with confetti).

3. **Real-time Tuition & Transport Fee Estimator**:
   - Dynamic fee calculator allowing parents to select grade level (Pre-School through Cambridge A-Levels), transport zone, optional co-curricular add-ons, and apply merit/talent scholarship waivers with instant cost breakdown.

4. **360° Interactive Virtual Campus Tour**:
   - Filterable campus spot showcase highlighting the Sandstone Open-Air Amphitheatre, Advanced STEM & Robotics Lab, Olympic-grade Sports Complex, Art Studio, and Eco-Park.

5. **Curriculum Pathways & Pedagogy Breakdown**:
   - Tabbed curriculum explorer covering Junior School, Middle School, Senior CBSE Track, and Cambridge IGCSE / A-Levels with downloadable syllabus prospectuses.

6. **Accessibility & Responsive Device Optimization**:
   - System/User preference Dark Mode & Light Mode switcher.
   - Global quick search modal with key section shortcuts.
   - Built-in fallback image handlers (`onError`) for 100% reliable image loading.
   - Fully responsive for mobile (320px+), tablet (768px+), and desktop (1280px+).

7. **Student, Parent & Teacher Portal SSO Login**:
   - Unified modal login interface supporting role-based authentication simulation.

---

## 📁 Folder Structure

```
DETTROIN-INT-Gowtham-Website/
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── football.svg
│       ├── marchpast.svg
│       ├── sciencefair.svg
│       ├── theatre.svg
│       ├── pottery.svg
│       └── ecopark.svg
├── src/
│   ├── components/
│   │   ├── AnnouncementBar.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── StatsCounter.jsx
│   │   ├── AboutSection.jsx
│   │   ├── CurriculumExplorer.jsx
│   │   ├── VirtualTour.jsx
│   │   ├── FeeCalculator.jsx
│   │   ├── AdmissionsModal.jsx
│   │   ├── NewsAndEvents.jsx
│   │   ├── Gallery.jsx
│   │   ├── Testimonials.jsx
│   │   ├── ContactSection.jsx
│   │   ├── PortalModal.jsx
│   │   ├── SearchModal.jsx
│   │   ├── ThemeToggle.jsx
│   │   └── Footer.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── data/
│   │   └── schoolData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## ⚙️ Local Setup & Running Instructions

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/gowthamku/DETTROIN-INT-Gowtham-Website.git
   cd DETTROIN-INT-Gowtham-Website
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build Production Bundle**:
   ```bash
   npm run build
   ```

---
*Built with ❤️ for Team Dettroin.*

# Anushka D. Naik — Interactive Universe Portfolio

> *"Building intelligent things. Creating digital worlds. Exploring beyond the obvious."*

An interactive, miniature-universe portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion** — blending an explorable floating-island experience with a fast-scan **Recruiter Mode** and role-based filtering.

---

## Highlights

- **Interactive Universe World Map**: Explore 10 distinct islands — Origin Room, AI Lab, Web City, Blockchain Vault, Creative Atelier, Experience City, Skill Constellation, Campus & Awards, Arcade, and Contact Portal — with mouse parallax, keyboard shortcuts, and mobile navigation.
- **Recruiter Mode (`R`)**: Instant switch to a clean, light-themed professional summary view with CGPA, internships, role-prioritized projects, skills, certifications, and resume downloads.
- **Role-Based Portfolio Filtering**: Dynamically prioritizes relevant projects, skills, and internships for **AI/ML Developer**, **Full Stack Developer**, **Software Engineer**, and **Blockchain Developer**.
- **Interactive Project Details**:
  - **AI-Career Assistant**, **AI Translator**, **AI-Burnout Detector**, and **EduTrackAI** (with accurate distinction between implemented architecture and ongoing development)
  - **Smart Nearby Recommender** (Leaflet / OpenStreetMap + Gemini API full-stack architecture)
  - **ChainCred** (Credential → SHA-256 → Smart Contract → Verification workflow, 24 Hardhat tests) & **ProofVault** (live client-side Web Crypto SHA-256 hashing demo)
- **Playable Mini-Games Arcade (`G`)**: Working **Bug Hunter** (level progression, score, 30s timer) and **Tech Memory Match** (flip cards, pair detection, moves & timer).
- **Secret Star Hunt**: 5 hidden collectible stars across the universe persisted in `localStorage`, unlocking the **Secret Observatory** room.
- **Developer Terminal (`T`)**: Functional terminal supporting `help`, `about`, `projects`, `skills`, `experience`, `education`, `achievements`, `contact`, `resume`, `github`, `linkedin`, `ai`, `blockchain`, `fullstack`, `arcade`, `world`, and `clear`, plus mobile quick-command chips.
- **Accessibility & Performance**: Reduced-motion support (system preference + manual toggle), optional muted-by-default Web Audio chimes, keyboard shortcuts, and responsive desktop/mobile layouts.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5
- **UI & Styling**: React 19, Tailwind CSS 3, Framer Motion, Lucide React
- **Fonts**: Space Grotesk, Inter, JetBrains Mono

---

## Project Structure

```text
├── public/
│   └── resumes/               # Place role-specific resume PDFs here
├── src/
│   ├── app/
│   │   ├── globals.css        # Pastel cosmic theme & utility classes
│   │   ├── layout.tsx         # Root metadata & Google Fonts
│   │   ├── not-found.tsx      # Custom 404 page
│   │   └── page.tsx           # Universe shell & section router
│   ├── components/            # TopBar, WorldNav, Terminal, Arcade, ProjectModal, StarHunt, etc.
│   ├── context/
│   │   └── UniverseContext.tsx # Global navigation, role filters, star hunt, sound & motion state
│   ├── data/
│   │   └── portfolio.ts       # Structured portfolio content (projects, skills, experience, education)
│   └── sections/              # Landing, UniverseHub, AI Lab, Web City, Blockchain, Creative, RecruiterMode, etc.
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

---

## Getting Started Locally

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Build for production
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Customization Notes

1. **Resume PDFs**: Place your four PDF files in `public/resumes/` using these exact names (details in `public/resumes/README.md`):
   - `anushka-ai-ml.pdf`
   - `anushka-full-stack.pdf`
   - `anushka-software-developer.pdf`
   - `anushka-blockchain.pdf`
2. **Project Links & Placeholders**: Update `github`, `demo`, and reflection placeholders in `src/data/portfolio.ts`.
3. **Design Gallery**: Replace the placeholder slots in `src/sections/CreativeStudioSection.tsx` with your own artwork/mockups.

---

## Contact

- **Name**: Anushka D. Naik
- **Email**: [anushka.naik8815@gmail.com](mailto:anushka.naik8815@gmail.com)
- **GitHub**: [github.com/Anushka-Naik28](https://github.com/Anushka-Naik28)
- **LinkedIn**: [linkedin.com/in/anushka-d-naik](https://linkedin.com/in/anushka-d-naik)
- **Repository**: [github.com/Anushka-Naik28/Portfolio](https://github.com/Anushka-Naik28/Portfolio)
- **Live Link**: [https://portfolio-three-ruby-13.vercel.app/](https://portfolio-three-ruby-13.vercel.app/)

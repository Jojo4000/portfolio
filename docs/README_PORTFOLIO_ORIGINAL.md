# João Fernandes Carvalho — Portfolio

Personal software development portfolio built with React and Vite.

The website presents my projects, technical skills, education and professional profile, with a current focus on **Data, Python and Data Analytics**, alongside backend development and full-stack foundations.

## Features

- Responsive single-page portfolio
- Dark and light themes
- Persistent theme preference
- Responsive desktop and mobile navigation
- Dynamic project pages with React Router
- Project filtering
- GitHub REST API integration
- Live repository metadata
- API loading and error handling
- Browser-side API caching
- Scroll progress indicator
- Back-to-top navigation
- Reveal animations
- Reduced-motion accessibility support
- Downloadable English and Portuguese CVs
- Responsive design for desktop, tablet and mobile

## Featured Projects

### Photo Organizer CLI

Python command-line application for safely organizing photographs using metadata and duplicate detection.

Main areas:

- Python
- EXIF metadata
- Duplicate detection
- Safe file operations
- Testing

### GIAS — Inventory and Stock Management

Inventory management application developed in C# for managing products, stock movements and inventory analysis.

Main areas:

- C#
- .NET
- MVC architecture
- Inventory management
- Data persistence

### Personal Developer Portfolio

Responsive React application created to present my projects, technical skills, education and professional profile.

Main areas:

- React
- JavaScript
- CSS Modules
- React Router
- Vite
- GitHub REST API
- Responsive design
- Dark and light themes
- Vercel deployment

## Tech Stack

### Frontend

- React
- JavaScript
- HTML
- CSS
- CSS Modules
- React Router
- Vite

### Data & Backend

- Python
- SQL
- SQLite
- JSON
- C#
- .NET
- Java

### Tools

- Git
- GitHub
- Visual Studio
- Visual Studio Code

## GitHub API Integration

The portfolio consumes the GitHub REST API to enrich curated project information with live repository metadata such as:

- Primary language
- Stars
- Forks
- Last push date
- Repository URL

The application includes loading states, error handling, caching and fallback data so that portfolio content remains available even when live GitHub metadata cannot be loaded.

## Project Architecture

The application follows a modular component-based frontend architecture with lightweight layered separation.

```text
src/
├── app/
├── components/
├── config/
├── data/
├── hooks/
├── layouts/
├── pages/
├── sections/
├── services/
└── styles/
```

Portfolio content is separated from external API data:

```text
projects.js
    +
GitHub REST API
    ↓
React UI
```

## Running Locally

Clone the repository:

```bash
git clone https://github.com/Jojo4000/portfolio.git
```

Enter the project:

```bash
cd portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Production Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Quality Checks

Run ESLint:

```bash
npm run lint
```

## Deployment

The portfolio is deployed with Vercel and connected to the GitHub repository for automatic production deployments from the `main` branch.

Live website:

https://portfolio-tau-virid-09t9khf8hz.vercel.app/

## Author

**João Fernandes Carvalho**

Porto, Portugal

- GitHub: `Jojo4000`
- Focus: Data, Python, Data Analytics and Software Development

## Developer Lab — Phase 1

An experimental Three.js (0.180.0, MIT) scene accessible at `/experience` or from the home page. Requires Node.js 24.x and a WebGL 2 browser. Run `npm ci` once, then `npm run dev`. The classic portfolio remains available. See [Phase 1 notes](docs/README_FASE1.md) and [DEVLOG](docs/DEVLOG.md). Navigation and project demonstrations are planned for later phases; this is not the final academic submission.


## Developer Lab — Phase 2

Navigate the lab by clicking/tapping the 3D objects or using accessible station buttons; return via Vista geral. The URL supports station deep links and browser history. Camera motion respects reduced-motion preferences. See [navigation notes](docs/FASE2_NAVEGACAO.md). Run navigation tests with `node --test tests/developer-lab-navigation.test.mjs`.

## Developer Lab — Phase 3

Three conceptual demonstrations are now available: photo dry-run and organization, stock movements, and an interactive architecture graph. Synthetic data only. See [demo notes](docs/FASE3_DEMONSTRACOES.md). Run both test suites with `node --test tests/developer-lab-*.test.mjs` (or specify both files explicitly on shells without glob expansion).

## Developer Lab — Phase 4

Refined lighting, shadows, procedural details and station navigation. See [visual design notes](docs/FASE4_ACABAMENTO.md). The classic portfolio and all demonstration logic remain unchanged.

## Developer Lab — Phase 5

Custom GLSL station activation, state-driven information particles and optional cinematic overview. See [effects notes](docs/FASE5_EFEITOS.md). Reduced-motion and pause controls apply to these effects; classic pages remain unchanged.

## Developer Lab — Phase 6

Select automatic, low, balanced or high graphics quality, and enable live diagnostic metrics. The scene uses instancing, conditional shadow updates and visibility-aware rendering. See [performance notes](docs/FASE6_DESEMPENHO.md). CI browser smoke tests use isolated Playwright and publish screenshots/metrics as an Actions artifact.

## Developer Lab — Phase 7

Validation and compatible dependency updates; WebGL recovery, lazy route error boundary, classic navigation entry, browser regression and security audits. See [validation notes](docs/FASE7_VALIDACAO.md). Final academic deliverables are prepared separately.

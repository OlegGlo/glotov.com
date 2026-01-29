# Oleg Glotov - Personal Portfolio

A personal portfolio website built with React and TypeScript, featuring smooth animations and an interactive 3D element.

## Quick Start

```bash
# Install dependencies (use --legacy-peer-deps due to react-scripts peer dep constraints)
npm install --legacy-peer-deps

# Start development server
npm start

# Build for production
npm run build
```

The site runs at `http://localhost:3000`

---

## Tech Stack

| Technology                     | Purpose                                         |
| ------------------------------ | ----------------------------------------------- |
| **React 18**             | UI framework                                    |
| **TypeScript**           | Type safety                                     |
| **MUI (Material-UI) v6** | UI components (Tabs, Buttons, Icons, Snackbars) |
| **Spline**               | 3D interactive element on intro section         |
| **react-awesome-reveal** | Scroll-triggered animations (Fade effects)      |
| **CSS**                  | Styling (vanilla CSS, no preprocessor)          |

---

## Project Structure

```
src/
├── index.tsx                 # React entry point
├── App.tsx                   # Main app layout (sidebar + content + sidebar)
├── App.test.tsx              # Basic test file
├── reportWebVitals.ts        # Performance monitoring
├── setupTests.ts             # Jest setup
│
├── types/
│   └── assets.d.ts           # TypeScript declarations for images, PDFs, fonts
│
├── fonts/
│   └── space-mono-*.woff2    # Custom font files (Space Mono)
│
├── content/                  # Static assets (images, resume PDF)
│   ├── me.png                # Profile photo
│   ├── Oleg_Glotov_resume.pdf
│   ├── project1prev.png      # Project preview images
│   └── project2prev.png
│
├── styles/                   # All CSS organized by component
│   ├── index.css             # Base/reset styles
│   ├── App.css               # Layout, typography utilities, font-face
│   └── sections/             # Mirrors component structure
│       ├── IntroSection.css
│       ├── AboutSection.css
│       ├── WorkExperienceSection.css
│       ├── Footer.css
│       ├── projects/
│       │   ├── MainProjects.css
│       │   └── OtherProjects.css
│       └── sidebars/
│           ├── SidebarNav.css
│           └── SidebarMail.css
│
└── sections/                 # Page section components
    ├── IntroSection.tsx      # Hero section with name, tagline, 3D element
    ├── AboutSection.tsx      # About me + tech stack
    ├── WorkExperienceSection.tsx  # Tabbed work experience
    ├── Footer.tsx            # Footer credits
    ├── old/                  # Deprecated components (kept for reference)
    ├── projects/
    │   ├── MainProjects.tsx  # Featured projects (cards with hover effects)
    │   └── OtherProjects.tsx # Grid of smaller project cards
    └── sidebars/
        ├── SidebarNav.tsx    # Left sidebar with social links
        └── SidebarMail.tsx   # Right sidebar with email
```

---

## App Layout

The app uses a **three-column layout**:

```
┌──────────────────────────────────────────────────────────┐
│  SidebarNav  │           Content             │ SidebarMail│
│   (fixed)    │  (scrollable, snap-scroll)   │   (fixed)  │
│              │                               │            │
│  LinkedIn    │  IntroSection                │  email     │
│  GitHub      │  AboutSection                │  (vertical)│
│  Telegram    │  WorkExperienceSection       │            │
│              │  OtherProjects               │            │
│              │  Footer                      │            │
└──────────────────────────────────────────────────────────┘
```

- **Sidebars**: Fixed position, visible on desktop, modified/hidden on mobile
- **Content**: Full-height sections with CSS `scroll-snap-type: y mandatory` for section snapping (disabled on mobile)

---

## Section Components

### IntroSection

- Hero section with name, tagline, and description
- **Spline 3D element** loaded from Spline CDN (interactive background)
- Resume download button (MUI Button)
- 3D element hidden on mobile (`max-width: 600px`)

### AboutSection

- Two-column: text content + profile image
- Tech stack displayed as a 2-column grid with arrow markers
- Image hidden on mobile

### WorkExperienceSection

- **MUI Tabs** component for job navigation
- Two data objects: `jobs` (desktop) and `jobsMobile` (shorter text for mobile)
- Tab panels show role, time period, and bullet points
- Yellow-green background (accent color)

### MainProjects (currently commented out in App.tsx)

- Large project cards with hover-reveal overlay
- Background image with opacity transition on hover
- Chevron animation on hover

### OtherProjects

- Grid of smaller project cards (3 columns on desktop)
- Hover effects: translate up, show GitHub/link icons
- Each card has: folder icon, title, description, tech stack

### Sidebars

- **SidebarNav**: Social links (LinkedIn, GitHub, Telegram, Email on mobile)
- **SidebarMail**: Clickable email that copies to clipboard with Snackbar feedback
- Both use `Fade` animations on desktop

---

## Key Design Decisions

### 1. Mobile Detection

Mobile detection uses `window.innerWidth` at module load time:

```typescript
const isMobile = window.innerWidth < 600;  // or 900 for WorkExperience
```

**Note**: This does NOT update on resize. For true responsiveness, the CSS media queries handle layout changes, but some JS logic (like which data to show) is determined once at load.

### 2. Styling Approach

- **Vanilla CSS** with component-specific files
- CSS files mirror the component hierarchy in `styles/sections/`
- Common classes defined in `App.css`: `.sectionNumber`, `.sectionTitle`, `.fontSpaceMono`, `.fontHelveticaNeue`
- Each section has `scroll-snap-align: start` for snap-scrolling

### 3. Color Palette

| Color                         | Usage                                                    |
| ----------------------------- | -------------------------------------------------------- |
| `#0E0E0E`                   | Dark background                                          |
| `yellowgreen` / `#B5DC2A` | Accent color (highlights, section numbers, hover states) |
| `white`                     | Text                                                     |
| `grey`                      | Card backgrounds                                         |

### 4. Typography

- **Space Mono**: Monospace font for section numbers, code-like text
- **Helvetica Neue**: Clean sans-serif for headings
- System fonts for body text

### 5. Animations

All animations use `react-awesome-reveal`:

- `Fade` with `direction` prop (`up`, `left`, `right`)
- `delay` prop for staggered effects
- `triggerOnce` controls if animation replays on scroll

---

## Content to Update

When updating the portfolio:

1. **Resume**: Replace `src/content/Oleg_Glotov_resume.pdf`
2. **Profile Photo**: Replace `src/content/me.png`
3. **Work Experience**: Edit `WorkExperienceSection.tsx`

   - `jobs` object for desktop
   - `jobsMobile` object for mobile (shorter descriptions)
4. **Projects**:

   - Main: `MainProjects.tsx` - `mainProjects` object
   - Other: `OtherProjects.tsx` - `projects` object
5. **About/Intro Text**: Edit respective section files
6. **Social Links**: Edit `SidebarNav.tsx` URLs
7. **Email**: Edit `SidebarMail.tsx` and `SidebarNav.tsx` (search for `oleg@glotov.com`)

---

## Notes

### npm install issues

Use `--legacy-peer-deps` flag because `react-scripts@5.0.1` has outdated peer dependency constraints for TypeScript 5.

### EMFILE errors on macOS

If you see "too many open files" errors during development, run:

```bash
ulimit -n 10240
```

### Old/Deprecated Code

The `src/sections/old/` folder contains deprecated JS components kept for reference. These are not used in the current build.

### Spline 3D

The 3D element loads from Spline's CDN. If you need to modify it:

- Scene URL: `https://prod.spline.design/kaqR3bd5tHhm-nNc/scene.splinecode`
- Edit in Spline editor, then update the URL in `IntroSection.tsx`

---

## Build & Deploy

```bash
# Production build
npm run build

# Output in /build folder - can be deployed to any static host
```

The site is configured to be hosted at root (`/`). For subdirectory hosting, set `homepage` in `package.json`.

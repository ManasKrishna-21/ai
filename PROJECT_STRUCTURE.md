# WeGuide AI — Project Structure Documentation

> **Version**: 1.0.0
> **Last Updated**: 2026-05-20
> **Architecture**: React 18 + Vite, Modular Activity System
> **Total Activities**: 184 across Grades 1–10

---

## Root Directory

```
c:\WeGuide AI\
├── index.html                    # Root HTML file (SEO tags, Google Fonts, entry script)
├── package.json                  # Node.js manifest (dependencies & scripts)
├── vite.config.js                # Vite bundler configuration
├── PROJECT_STRUCTURE.md          # This documentation file
├── AI_Activities.pdf             # Original curriculum PDF (reference material)
├── AI_Activities_Digitalization_Roadmap.md  # Architectural roadmap (reference)
├── public/                       # Static assets (served as-is)
│   └── vite.svg                  # Default favicon
└── src/                          # Application source code
```

---

## `src/` — Application Source Code

### Entry Point

| File | Purpose |
|------|---------|
| `main.jsx` | React DOM entry — renders `<App />` into `#root` using `StrictMode`. |
| `App.jsx` | Root component that composes the `AppProvider` (global context), `MainShell` (layout), and routes between 3 views: **Home** (grade grid), **Activities** (grade listing), and **Activity** (individual activity view). |
| `App.css` | Styles for the Home page hero section and grade selection card grid. |
| `index.css` | Intentionally empty — retained for compatibility. All styles are in `src/styles/`. |

---

### `src/styles/` — Global Style System

| File | Purpose |
|------|---------|
| `variables.css` | **Design tokens**: CSS custom properties for colors (dark/light themes), typography (Outfit/Inter), spacing scale, border-radius, shadows, transitions, z-index layers, and per-grade accent colors. Light theme activates via `[data-theme='light']`. |
| `global.css` | **Reset & base styles**: Imports `variables.css` and Google Fonts. CSS reset (box-sizing, margin), body background/color, custom scrollbar styling, `::selection` highlight, `:focus-visible` accessibility outlines, heading hierarchy, `.glass-card` utility, and `prefers-reduced-motion` support. |
| `responsive.css` | **Responsive breakpoints**: Mobile-first media queries at 480/640/768/1024/1280px. Controls sidebar visibility, container max-widths, typography scaling, grid utilities, and print styles. |

---

### `src/shared/` — Shared State & Hooks

#### `src/shared/context/`

| File | Purpose |
|------|---------|
| `AppContext.jsx` | **Global application state** managed via `useReducer`. Provides: `selectedGrade`, `selectedModule`, `selectedActivity`, `theme` (dark/light with localStorage persistence), `sidebarOpen`, `completedActivities` (persisted to localStorage), and `currentView` ('grades' / 'activities' / 'activity'). Actions: `SET_GRADE`, `SET_MODULE`, `SET_ACTIVITY`, `CLEAR_ACTIVITY`, `TOGGLE_THEME`, `TOGGLE_SIDEBAR`, `COMPLETE_ACTIVITY`, `GO_HOME`, etc. Exports `AppProvider` wrapper and `useAppContext()` hook. |

#### `src/shared/hooks/`

| File | Purpose |
|------|---------|
| `useProgress.js` | **Progress tracking hook** with a swappable storage adapter pattern. The `storageAdapter` object exposes async methods (`getProgress`, `saveProgress`, `clearProgress`, `getAllProgress`) currently backed by `localStorage` but designed to be replaced with API calls for backend integration with **zero component changes**. Hook returns: `progress`, `loading`, `updateProgress()`, `markComplete()`, `resetProgress()`, `recordHint()`. |
| `useActivity.js` | **Activity state management** hook. Manages: `currentStep`, `totalSteps`, `userInputs`, `feedback`, `isComplete`, `attempts`, `timeSpent` (auto-timer), `formattedTime`. Provides: `nextStep()`, `prevStep()`, `goToStep()`, `setInput()`, `showFeedback()`, `completeActivity()`, `resetActivity()`. |

---

### `src/components/layout/` — Layout Shell

| File | Purpose |
|------|---------|
| `Header.jsx` | **Top navigation bar**: Displays WeGuide AI branding (gradient logo), breadcrumb navigation (Home → Grade → Activity), progress pill showing completed count, and dark/light theme toggle button. Fixed position, glassmorphic backdrop. |
| `Header.css` | Styles for Header with gradient brand text, breadcrumb items, progress pill, and responsive collapsing. |
| `Sidebar.jsx` | **Curriculum navigation panel**: Lists all 10 grades with unique color-coded icons, level badges, activity counts, and per-grade progress bars. Collapsible on desktop, overlay drawer on mobile. Reads grade data directly from `curriculum.json`. |
| `Sidebar.css` | Styles for Sidebar with grade buttons, active/hover states, progress fill bars, and mobile overlay. |
| `MainShell.jsx` | **Layout orchestrator**: Composes `Header`, `Sidebar`, and the `children` content area. Manages the content area's left margin offset based on sidebar open/closed state. |
| `MainShell.css` | Shell layout styles with sidebar-aware margin transition and responsive breakpoints. |

---

### `src/components/core/` — Dynamic Activity Engine

| File | Purpose |
|------|---------|
| `GradeContainer.jsx` | **Grade landing page**: Displays a hero banner (grade badge, description, stats, progress bar) and a grid of activity cards. Dynamically imports the grade's `config.json` to list all available activities. Each activity card shows title, concept, duration, category tag (Unplugged/Computer), and completion status. |
| `GradeContainer.css` | Styles for the grade hero, activity card grid, card hover effects, and responsive layouts. |
| `ActivityLoader.jsx` | **Dynamic activity importer**: Uses `React.lazy()` with `Suspense` to code-split and load individual activity `.jsx` files on demand. Maintains a `componentCache` Map to prevent re-creation of lazy components on re-renders. Extracts component path from the activity config. |
| `ActivityWrapper.jsx` | **Standard activity chrome**: Wraps every activity with consistent header (title, objective, concept, duration), materials list, hint panel (with prev/next navigation), control buttons (Reset, Hint, Mark Complete), and a Programming Concept highlight section at the bottom. Integrates `useProgress` for persistence. |
| `ActivityWrapper.css` | Styles for the activity wrapper sections: header, materials pills, content area, hint panel, control buttons, and concept highlight card. |

---

### `src/components/ui/` — Reusable UI Components

| File | Purpose |
|------|---------|
| `LoadingSpinner.jsx` | Animated loading spinner with customizable message text. Uses inline styles and a CSS `@keyframes` animation. Used as the Suspense fallback for lazy-loaded activities. |

---

### `src/activities/` — Activity Modules (Config-Driven)

This is the core content directory. Each grade has its own subfolder with a standardized structure.

#### Master Config

| File | Purpose |
|------|---------|
| `curriculum.json` | **Master curriculum registry**: Lists all 10 grades with metadata (name, level, age group, total activities, description, accent color, icon name, config path). This file drives the Home page grid and Sidebar navigation. |

#### Grade Folder Structure

Each grade folder follows this pattern:

```
src/activities/grade{N}/
├── config.json                   # Grade-level manifest listing all modules and activities
├── Activity{X}.jsx               # Self-contained React component for a single activity
├── Activity{X}.config.json       # Activity metadata (objective, procedure, hints, etc.)
├── Activity{X}.module.css        # Scoped CSS styles for the activity
└── Activity{X}.utils.js          # Optional helper functions
```

**Grades 2+ may also have category subfolders:**
```
src/activities/grade{N}/
├── config.json
├── unplugged/                    # Unplugged (no-computer) activities
│   ├── Activity1.jsx
│   └── ...
└── computer/                     # Computer-based activities
    ├── Activity6.jsx
    └── ...
```

**Grades 3+ may also have module subfolders:**
```
src/activities/grade{N}/
├── config.json
├── Module1_TopicName/
│   ├── config.json
│   ├── unplugged/
│   └── computer/
└── Module2_TopicName/
    └── ...
```

#### Activity Config Schema (`Activity{X}.config.json`)

```json
{
  "id": "grade{N}_activity{X}",       // Unique identifier
  "grade": 1,                          // Grade number
  "activityNumber": 1,                 // Activity sequence number
  "title": "Activity Title",           // Display title
  "objective": "Learning objective",   // What the student will learn
  "example": "Example scenario",       // Real-world example
  "programmingConcept": "Concept",     // Key CS/AI concept taught
  "conceptId": "concept_id",           // Machine-readable concept ID
  "duration": "15-20 minutes",         // Estimated time
  "difficulty": "beginner",            // beginner | intermediate | advanced
  "category": "unplugged",            // unplugged | computer
  "propsRequired": [],                 // Materials needed (for unplugged)
  "procedure": [],                     // Step-by-step instructions
  "successCriteria": [],               // What defines success
  "hints": [],                         // Progressive hints
  "relatedActivities": [],             // IDs of related activities
  "metadata": {
    "createdDate": "2026-05-20",
    "version": "1.0",
    "status": "active",
    "author": "SAR Eduventures"
  }
}
```

#### Current Grade 1 Activities

| Activity | Title | Concept | Type |
|----------|-------|---------|------|
| Activity1 | Understanding the Importance of Instructions | Algorithm & Precision | Unplugged — Drag-and-drop sandwich-making simulator with Robot Chef animation |

---

## Key Design Decisions

### 1. Pyodide for Python Activities (Grades 6-10)
Python/Pandas activities will execute entirely in-browser using [Pyodide](https://pyodide.org/) (WebAssembly). This eliminates server requirements and provides instant code execution.

### 2. Webcam Policy
- **Grades 1-5**: No webcam access. Teachable Machine activities in Grade 2 use pre-uploaded image sets.
- **Grades 8-10**: Webcam access enabled for Computer Vision, NLP, and Deep Learning activities.

### 3. Progress Persistence (Swappable Backend)
The `useProgress` hook uses a `storageAdapter` abstraction:
- **Current implementation**: `localStorage` (client-side, no server needed)
- **Future upgrade**: Replace `storageAdapter` methods with REST API calls — no component code changes required

### 4. Code Splitting
Every activity is loaded via `React.lazy()` + `Suspense`, ensuring the initial bundle only contains the shell and navigation. Activities are fetched on-demand.

---

## How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## How to Add a New Activity

1. Create `Activity{X}.jsx` in the appropriate grade folder
2. Create `Activity{X}.config.json` with metadata
3. Create `Activity{X}.module.css` for scoped styles
4. Update the grade's `config.json` to include the new activity entry
5. Update `curriculum.json` total counts if needed
6. Test in isolation by navigating to the grade → activity

---

## File Count Summary

| Directory | Files | Purpose |
|-----------|-------|---------|
| Root | 4 | Config, HTML entry, docs |
| `src/styles/` | 3 | Global design system |
| `src/shared/` | 3 | Context + hooks |
| `src/components/layout/` | 6 | Shell UI (Header, Sidebar, MainShell + CSS) |
| `src/components/core/` | 6 | Dynamic engine (GradeContainer, ActivityLoader, ActivityWrapper + CSS) |
| `src/components/ui/` | 1 | Shared UI components |
| `src/activities/` | 4+ | Curriculum configs + activity modules |
| **Total** | **~27** | Foundation complete |

# Psyren Design Rationale

## Color System

### Primary Accents (Semantic, never decorative)
- **Teal** `#0D9488` — Water / Hydration
- **Orange** `#F97316` — Calories / Energy
- **Violet** `#8B5CF6` — Workout / Movement
- **Emerald** `#10B981` — Success / Completion
- **Rose** `#F43F5E` — Destructive / Alerts

### Glassmorphism Palette
| Surface | Light Mode | Dark Mode |
|---------|------------|-----------|
| Glass Card BG | `rgba(255,255,255,0.12)` | `rgba(30,41,59,0.6)` |
| Glass Border | `rgba(255,255,255,0.3)` | `rgba(148,163,184,0.2)` |
| Glass Shadow | `0 8px 32px rgba(15,23,42,0.12)` | `0 8px 32px rgba(0,0,0,0.4)` |
| Text on Glass | `#0F172A` (slate-900) | `#F8FAFC` (slate-50) |
| Muted Text | `#475569` (slate-600) | `#94A3B8` (slate-400) |

**Contrast Guarantee**: All text on glass uses a semi-solid tint layer (`rgba(255,255,255,0.85)` light / `rgba(15,23,42,0.85)` dark) behind it, ensuring 7:1 contrast minimum.

### Theme Variants (Gen Z Appeal)
- **Aurora** (default): Teal→Violet→Coral mesh gradient
- **Sunset**: Orange→Rose→Amber
- **Ocean**: Teal→Cyan→Blue
- **Midnight**: Violet→Indigo→Slate

### High Contrast Mode
Swaps all glass for solid surfaces:
- Cards: `white` / `slate-900`
- Borders: `slate-300` / `slate-600`
- Shadows: removed
- Accents: unchanged (semantic colors preserved)

---

## Typography

### Font Stack
```css
font-family: 'Atkinson Hyperlegible', 'Inter', system-ui, sans-serif;
```
- **Atkinson Hyperlegible** as primary: designed for maximum legibility, distinct character shapes
- **Inter** as fallback: modern, clean, excellent variable font support

### Type Scale (Base = 18px / 1.125rem)
| Token | Size | Line Height | Use Case |
|-------|------|-------------|----------|
| `--text-xs` | 14px | 1.4 | Captions, badges |
| `--text-sm` | 16px | 1.5 | Secondary labels |
| `--text-base` | 18px | 1.6 | Body text (minimum) |
| `--text-lg` | 20px | 1.5 | Large body |
| `--text-xl` | 24px | 1.4 | Section titles |
| `--text-2xl` | 32px | 1.3 | Card headlines |
| `--text-3xl` | 40px | 1.2 | Page titles |
| `--text-4xl` | 56px | 1.1 | Hero numbers |

### Text Size Multipliers (User Preference)
- **Normal**: 1.0x (base 18px)
- **Large**: 1.25x (base 22.5px)
- **Extra Large**: 1.5x (base 27px)

Applied via CSS custom property `--text-scale` on `<html>`.

---

## Spacing System

### Base Unit: 4px (0.25rem)
All spacing, sizing, radii are multiples of 4px.

### Spacing Scale
| Token | Value | Use Case |
|-------|-------|----------|
| `--space-1` | 4px | Micro gaps |
| `--space-2` | 8px | Icon-text gaps |
| `--space-3` | 12px | Button groups (min) |
| `--space-4` | 16px | Card padding (mobile) |
| `--space-5` | 20px | Card padding (desktop) |
| `--space-6` | 24px | Section gaps |
| `--space-8` | 32px | Page margins |
| `--space-10` | 40px | Large section gaps |
| `--space-12` | 48px | Hero sections |

### Border Radius
| Token | Value |
|-------|-------|
| `--radius-sm` | 8px |
| `--radius-md` | 16px |
| `--radius-lg` | 24px |
| `--radius-xl` | 32px |
| `--radius-full` | 9999px |

---

## Motion & Animation

### Spring Presets (Framer Motion)
```typescript
const spring = {
  gentle: { type: "spring", stiffness: 120, damping: 18, mass: 1 },
  bouncy: { type: "spring", stiffness: 180, damping: 12, mass: 0.8 },
  snappy: { type: "spring", stiffness: 260, damping: 20, mass: 0.6 },
};
```

### Reduced Motion
Respects `prefers-reduced-motion: reduce`:
- All springs → `duration: 0.01` (instant)
- Mesh gradient animation → paused
- Confetti → disabled
- Page transitions → fade only (150ms)

### Micro-interactions
- Button press: `scale(0.97)` + `transition: transform 80ms ease-out`
- Card hover: `translateY(-2px)` + shadow increase
- Progress ring: stroke-dashoffset animate on mount (800ms)
- Water glass: liquid fill with `clip-path` animation (600ms spring)
- Tab switch: `AnimatePresence` cross-fade (200ms)

---

## Icon System

- **Library**: Lucide React (consistent 2px stroke, round caps)
- **Size Tokens**:
  - `--icon-xs`: 16px (inline)
  - `--icon-sm`: 20px (button icons)
  - `--icon-md`: 24px (nav icons)
  - `--icon-lg`: 32px (card headers)
  - `--icon-xl`: 48px (empty states)
- **Never icon-only**: Every interactive icon has visible text label or `aria-label`

---

## Layout System

### Breakpoints
| Name | Width | Layout |
|------|-------|--------|
| `mobile` | < 640px | Bottom tab bar, single column |
| `tablet` | 640px–1023px | Collapsible sidebar, 2-col bento |
| `desktop` | ≥ 1024px | Persistent sidebar, 3-col bento |

### Sidebar
- **Desktop**: 280px fixed, collapsible to 80px (icons only)
- **Tablet**: Drawer (slide-in), 280px
- **Mobile**: Hidden, bottom tab bar (56px tall)

### Bento Grid (Dashboard)
```css
grid-template-columns: repeat(3, 1fr); /* desktop */
grid-template-columns: repeat(2, 1fr); /* tablet */
grid-template-columns: 1fr; /* mobile */
gap: var(--space-6);
```
Cards can span multiple columns via `col-span-*`.

---

## Accessibility Checklist (WCAG 2.2 AAA)

| Rule | Implementation |
|------|----------------|
| 1.4.3 Contrast (7:1) | Text on glass has tint layer; High Contrast mode solid surfaces |
| 1.4.4 Resize Text | `--text-scale` multiplier, up to 1.5x; no horizontal scroll at 400% |
| 1.4.10 Reflow | Single column mobile; sidebar collapses; no fixed widths |
| 1.4.11 Non-text Contrast | Focus rings 3px, 3:1; icons 3:1 on backgrounds |
| 1.4.12 Text Spacing | Line height ≥ 1.5, letter spacing ≥ 0.12em, word spacing ≥ 0.16em |
| 2.1.1 Keyboard | All interactive elements reachable; visible focus rings; skip links |
| 2.1.2 No Keyboard Trap | Modals trap focus; Escape closes; Tab cycles |
| 2.2.2 Pause/Stop/Hide | Auto-animations (mesh gradient) pause on hover/focus; reduced motion |
| 2.4.3 Focus Order | Logical DOM order matches visual; sidebar first in DOM |
| 2.4.7 Focus Visible | 3px solid accent ring, offset 2px; never removed |
| 2.5.3 Label in Name | All buttons have visible text; `aria-label` matches |
| 2.5.5 Target Size | Min 56×56px (44×44px AAA is 56×56px for touch) |
| 2.5.8 Pointer Gestures | No swipe/long-press only; all actions via tap/click |
| 3.2.3 Consistent Navigation | Sidebar order fixed; bottom bar order fixed |
| 3.3.2 Labels/Instructions | All inputs have labels; placeholder ≠ label |
| 3.3.3 Error Suggestion | Inline errors with fix instructions |
| 3.3.4 Error Prevention | Confirm destructive; Undo toast (5s) |

---

## State Architecture (Zustand)

### Stores
1. **`useProfileStore`** — User profile, goals, preferences (persisted)
2. **`useFoodStore`** — Food log, favorites, recent, search index (persisted)
3. **`useWaterStore`** — Water log, goal, reminders (persisted)
3. **`useWorkoutStore`** — Plans, sessions, history (persisted)
4. **`useProgressStore`** — Weight log, measurements, badges (persisted)
5. **`useSleepStore`** — Sleep logs (persisted)
6. **`useMoodStore`** — Mood logs (persisted)
7. **`useMedicineStore`** — Medicines, reminders, taken logs (persisted)
8. **`useWellnessWalletStore`** — Spend logs, budgets (persisted)
9. **`useSettingsStore`** — Theme, text size, high contrast, language, units (persisted)
10. **`useUIStore`** — Sidebar open, active section, toasts, modals (ephemeral)

### Persistence
- All stores use `localStorage` via `zustand/middleware/persist`
- Versioned schema with migration support
- Export/import JSON in Settings

---

## PWA Strategy

### Manifest
- Name: "Psyren"
- Short name: "Psyren"
- Display: "standalone"
- Theme color: dynamic (matches current theme)
- Icons: 192, 512, maskable

### Service Worker (Workbox)
- **Precache**: All static assets (HTML, JS, CSS, fonts, icons)
- **Runtime**: Cache-first for fonts/images; Network-first for API (none in v1)
- **Offline fallback**: `/offline.html` with cached data banner
- **Background Sync**: Queue mutations (food, water, meds) for replay online

### Install Prompt
- Custom "Add to Home Screen" banner after 3 visits
- Respects `beforeinstallprompt` event

---

## Internationalization (react-i18next)

### Supported Locales
- `en` — English (default)
- `hi` — Hindi (Devanagari)
- `or` — Odia

### Structure
```
src/i18n/
├── index.ts              # i18n initialization
├── resources/
│   ├── en.json
│   ├── hi.json
│   └── or.json
└── utils.ts              # Helpers (date, number formatting per locale)
```

### Language Switcher
- Visible in Settings and top bar (mobile)
- Persists to `useSettingsStore`
- RTL not needed for supported locales

---

## Sample Data Scope

### Food Database (~220 items)
Categories: Indian staples, vegetables, proteins, dairy, fruits, snacks, beverages, packaged
Each item: `id`, `name`, `nameHi`, `nameOr`, `caloriesPer100g`, `protein`, `carbs`, `fat`, `portionSizes[]`, `category`, `tags[]`

### Workout Plans (12 plans × 4 weeks = 48 weeks)
Goals: Weight Loss, Muscle Gain, Stay Active, Senior Gentle
Levels: Beginner, Intermediate, Advanced
Each plan: 3–5 days/week, exercises with sets/reps/rest, video placeholder URLs

### Badges (24 total)
Streaks (3, 7, 14, 30, 60, 100 days), Milestones (first log, 100 logs), Social (share), Wellness (sleep, water, workout)
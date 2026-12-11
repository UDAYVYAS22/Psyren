# Psyren - Your Health, Simplified

A modern, accessible health tracking Progressive Web App (PWA) built with React, TypeScript, and Tailwind CSS. Features calorie tracking, water intake monitoring, workout plans, sleep tracking, mood logging, medicine reminders, and wellness insights.

## Features

### Core Health Tracking
- **Calorie Tracking** - Log meals with a comprehensive food database (220+ items including Indian foods), portion control, favorites, recent foods, and barcode scanner placeholder
- **Water Intake** - Interactive water glass visualization, quick-add buttons, custom amounts, reminders, and history charts
- **Workout Plans** - Goal-based plans (weight loss, muscle gain, stay active, senior gentle) with weekly schedules, exercise animations, timers, and progress tracking
- **Progress Tracking** - Weight logging, BMI calculation, charts, streaks, badges, and progress photos
- **Sleep Tracking** - Bedtime/wake time logging, sleep quality emoji rating, duration charts, and sleep debt tracking
- **Mood Logging** - 5-point emoji scale with optional notes, history, and trend analysis
- **Medicine Reminders** - Schedule medications with dosages, frequencies, reminders, and large "Taken" buttons
- **Insights** - AI-generated weekly summaries with smart suggestions and achievements
- **Wellness Wallet** - Track spending on groceries, gym, supplements, and medical expenses with budget tracking

### Accessibility (WCAG 2.2 AAA)
- Minimum 18px base font size with user-adjustable text scaling (Normal/Large/Extra Large)
- High contrast mode toggle replacing glassmorphism with solid surfaces
- Minimum 56x56px touch targets with 12px spacing
- Full keyboard navigation with visible focus rings
- Screen reader support with proper ARIA labels
- Reduced motion support respecting `prefers-reduced-motion`
- Color-blind safe with icons + text for all status indicators
- Voice input support for food/water logging
- Multi-language support (English, Hindi, Odia) with RTL-ready structure

### Modern UI/UX
- Glassmorphism design with animated mesh gradients
- Four theme variants (Aurora, Sunset, Ocean, Midnight)
- Smooth Framer Motion animations with reduced motion support
- Responsive design: desktop sidebar, tablet collapsible, mobile bottom navigation
- Micro-interactions and haptic feedback
- Celebration animations for milestones
- Bento-grid dashboard layout

### Technical Stack
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Zustand** for state management
- **React Router** for navigation
- **React-i18next** for internationalization
- **Recharts** for data visualization
- **Lucide React** for icons
- **Workbox** for PWA/service worker
- **IndexedDB** for offline data persistence

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm 9+ or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Psyren

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint

# Format code
npm run format
```

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_APP_NAME=Psyren
VITE_APP_VERSION=1.0.0
```

## Project Structure

```
src/
├── components/
│   ├── layout/           # Layout components (Sidebar, TopBar, PageLayout, BentoGrid)
│   ├── sections/         # Feature sections (Home, Food, Water, Workout, etc.)
│   └── ui/               # Reusable UI components (Button, Card, Modal, etc.)
├── data/                 # Static data (food database, workout plans, badges, tips)
├── hooks/                # Custom React hooks
├── i18n/                 # Internationalization configuration
├── stores/               # Zustand state stores
├── styles/               # Global styles and Tailwind utilities
├── types/                # TypeScript type definitions
├── utils/                # Utility functions
├── App.tsx               # Main app component
├── main.tsx              # Entry point
└── index.css             # Global styles
```

## PWA Features

- **Offline Support** - Full offline functionality with background sync
- **Installable** - Add to home screen on mobile and desktop
- **Push Notifications** - Medication reminders, water reminders, workout reminders
- **Background Sync** - Automatic data sync when online
- **App Shortcuts** - Quick actions from home screen (Log Water, Log Food, Start Workout)

## Accessibility Checklist

✅ **WCAG 2.2 AAA Compliance**
- [x] 7:1 contrast ratio for all text
- [x] 200% text resize without horizontal scrolling
- [x] 56x56px minimum touch targets
- [x] 12px minimum spacing between interactive elements
- [x] Visible focus indicators (3px solid, 2px offset)
- [x] Full keyboard navigation
- [x] Skip to main content link
- [x] ARIA labels and roles
- [x] Reduced motion support
- [x] High contrast mode
- [x] Language declaration
- [x] Error identification and suggestions
- [x] Consistent navigation
- [x] Focus order matching visual order

## Internationalization

Supported languages:
- English (en) - Default
- Hindi (hi) - हिंदी
- Odia (or) - ଓଡ଼ିଆ

Add new languages by creating JSON files in `src/i18n/resources/`.

## Food Database

The built-in food database includes 220+ items across categories:
- Indian staples (roti, rice, dal, idli, dosa, etc.)
- Vegetables, fruits, proteins, dairy
- Packaged foods and beverages
- Snacks and Indian sweets

Each item includes macros (calories, protein, carbs, fat) and multiple portion sizes.

## Workout Plans

12 structured plans across 4 goals × 3 levels:
- **Weight Loss** (Beginner/Intermediate/Advanced)
- **Muscle Gain** (Beginner/Intermediate/Advanced)  
- **Stay Active** (Beginner/Intermediate/Advanced)
- **Senior Gentle** (Beginner/Intermediate/Advanced)

Each plan includes 4 weeks of daily workouts with exercises, sets, reps, rest times, and video placeholders.

## State Management

Using Zustand with localStorage persistence:
- `useProfileStore` - User profile, goals, preferences
- `useFoodStore` - Food logs, favorites, recent foods
- `useWaterStore` - Water logs, goals, reminders
- `useWorkoutStore` - Sessions, plans, schedules
- `useProgressStore` - Weight logs, measurements, badges
- `useSleepStore` - Sleep logs, goals
- `useMoodStore` - Mood logs
- `useMedicineStore` - Medicines, logs, reminders
- `useWellnessWalletStore` - Expenses, budgets
- `useInsightsStore` - Weekly insights, suggestions
- `useSettingsStore` - App settings, preferences
- `useUIStore` - UI state (modals, toasts, navigation)

## Scripts

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run format       # Format with Prettier
npm run typecheck    # TypeScript type checking
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile Safari iOS 14+
- Chrome for Android 90+

## Performance

- Code splitting by route
- Lazy loading for heavy components
- Optimized images and fonts
- Service worker caching
- Bundle size optimization

## License

MIT License - see LICENSE file for details.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## Support

For issues and feature requests, please use the GitHub issue tracker.
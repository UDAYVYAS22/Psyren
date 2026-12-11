# Psyren Folder Structure

```
psyren/
├── public/
│   ├── manifest.json
│   ├── sw.js
│   ├── offline.html
│   ├── icons/
│   │   ├── icon-192.png
│   │   ├── icon-512.png
│   │   └── maskable-512.png
│   └── fonts/
│       └── Atkinson-Hyperlegible.woff2
├── src/
│   ├── main.tsx                    # App entry point
│   ├── App.tsx                     # Root component
│   ├── index.css                   # Global styles, CSS variables, reset
│   ├── vite-env.d.ts
│   │
│   ├── components/
│   │   ├── ui/                     # Primitive reusable components
│   │   │   ├── GlassCard.tsx
│   │   │   ├── ProgressRing.tsx
│   │   │   ├── BigButton.tsx
│   │   │   ├── SidebarItem.tsx
│   │   │   ├── WaterGlass.tsx
│   │   │   ├── MealCard.tsx
│   │   │   ├── ExerciseCard.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Chip.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Slider.tsx
│   │   │   ├── Toggle.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Toast.tsx
│   │   │   ├── Tooltip.tsx
│   │   │   ├── Icon.tsx
│   │   │   ├── Avatar.tsx
│   │   │   ├── Divider.tsx
│   │   │   ├── Spinner.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── HelpButton.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── BottomTabBar.tsx
│   │   │   ├── TopBar.tsx
│   │   │   ├── PageLayout.tsx
│   │   │   ├── BentoGrid.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── sections/
│   │   │   ├── home/
│   │   │   │   ├── HomeSection.tsx
│   │   │   │   ├── GreetingCard.tsx
│   │   │   │   ├── ProgressRingsCluster.tsx
│   │   │   │   ├── NextActionCard.tsx
│   │   │   │   ├── StreakCard.tsx
│   │   │   │   ├── DailyTipCard.tsx
│   │   │   │   └── index.ts
│   │   │   ├── food/
│   │   │   │   ├── FoodSection.tsx
│   │   │   │   ├── MealTabs.tsx
│   │   │   │   ├── FoodSearch.tsx
│   │   │   │   ├── FoodItem.tsx
│   │   │   │   ├── PortionSelector.tsx
│   │   │   │   ├── MealSummary.tsx
│   │   │   │   ├── BarcodeScanner.tsx
│   │   │   │   ├── VoiceInput.tsx
│   │   │   │   └── index.ts
│   │   │   ├── water/
│   │   │   │   ├── WaterSection.tsx
│   │   │   │   ├── WaterGlassMain.tsx
│   │   │   │   ├── WaterControls.tsx
│   │   │   │   ├── WaterHistory.tsx
│   │   │   │   ├── WaterReminders.tsx
│   │   │   │   └── index.ts
│   │   │   ├── workout/
│   │   │   │   ├── WorkoutSection.tsx
│   │   │   │   ├── PlanSelector.tsx
│   │   │   │   ├── WeeklySchedule.tsx
│   │   │   │   ├── SessionView.tsx
│   │   │   │   ├── ExerciseDetail.tsx
│   │   │   │   ├── WorkoutTimer.tsx
│   │   │   │   ├── RestTimer.tsx
│   │   │   │   └── index.ts
│   │   │   ├── progress/
│   │   │   │   ├── ProgressSection.tsx
│   │   │   │   ├── WeightLog.tsx
│   │   │   │   ├── ProgressCharts.tsx
│   │   │   │   ├── BMICard.tsx
│   │   │   │   ├── StreaksBadges.tsx
│   │   │   │   └── index.ts
│   │   │   ├── sleep/
│   │   │   │   ├── SleepSection.tsx
│   │   │   │   ├── SleepLog.tsx
│   │   │   │   ├── SleepQuality.tsx
│   │   │   │   └── index.ts
│   │   │   ├── mood/
│   │   │   │   ├── MoodSection.tsx
│   │   │   │   ├── MoodSelector.tsx
│   │   │   │   ├── MoodHistory.tsx
│   │   │   │   └── index.ts
│   │   │   ├── medicines/
│   │   │   │   ├── MedicinesSection.tsx
│   │   │   │   ├── MedicineList.tsx
│   │   │   │   ├── MedicineForm.tsx
│   │   │   │   ├── ReminderTime.tsx
│   │   │   │   └── index.ts
│   │   │   ├── insights/
│   │   │   │   ├── InsightsSection.tsx
│   │   │   │   ├── WeeklySummary.tsx
│   │   │   │   ├── SmartSuggestions.tsx
│   │   │   │   ├── ShareCard.tsx
│   │   │   │   └── index.ts
│   │   │   ├── settings/
│   │   │   │   ├── SettingsSection.tsx
│   │   │   │   ├── ProfileForm.tsx
│   │   │   │   ├── GoalsForm.tsx
│   │   │   │   ├── UnitsForm.tsx
│   │   │   │   ├── AppearanceForm.tsx
│   │   │   │   ├── RemindersForm.tsx
│   │   │   │   ├── DataManagement.tsx
│   │   │   │   ├── LanguageSelector.tsx
│   │   │   │   └── index.ts
│   │   │   ├── wellnessWallet/
│   │   │   │   ├── WellnessWalletSection.tsx
│   │   │   │   ├── SpendLog.tsx
│   │   │   │   ├── BudgetRing.tsx
│   │   │   │   ├── CategoryBreakdown.tsx
│   │   │   │   └── index.ts
│   │   │   └── onboarding/
│   │   │       ├── OnboardingFlow.tsx
│   │   │       ├── StepName.tsx
│   │   │       ├── StepProfile.tsx
│   │   │       ├── StepGoals.tsx
│   │   │       ├── StepTargets.tsx
│   │   │       └── index.ts
│   │   │
│   │   └── index.ts
│   │
│   ├── hooks/
│   │   ├── useMediaQuery.ts
│   │   ├── useReducedMotion.ts
│   │   ├── useLocalStorage.ts
│   │   ├── useSpeechRecognition.ts
│   │   ├── useKeyboardNavigation.ts
│   │   ├── useFocusTrap.ts
│   │   └── index.ts
│   │
│   ├── stores/
│   │   ├── useProfileStore.ts
│   │   ├── useFoodStore.ts
│   │   ├── useWaterStore.ts
│   │   ├── useWorkoutStore.ts
│   │   ├── useProgressStore.ts
│   │   ├── useSleepStore.ts
│   │   ├── useMoodStore.ts
│   │   ├── useMedicineStore.ts
│   │   ├── useWellnessWalletStore.ts
│   │   ├── useSettingsStore.ts
│   │   ├── useUIStore.ts
│   │   └── index.ts
│   │
│   ├── data/
│   │   ├── foodDatabase.ts           # ~220 food items
│   │   ├── workoutPlans.ts           # 12 plans × 4 weeks
│   │   ├── badges.ts                 # 24 badge definitions
│   │   ├── dailyTips.ts              # 50+ tips
│   │   ├── insightsTemplates.ts      # Summary templates
│   │   └── constants.ts              # Enums, defaults
│   │
│   ├── i18n/
│   │   ├── index.ts
│   │   ├── resources/
│   │   │   ├── en.json
│   │   │   ├── hi.json
│   │   │   └── or.json
│   │   └── utils.ts
│   │
│   ├── utils/
│   │   ├── date.ts
│   │   ├── number.ts
│   │   ├── storage.ts
│   │   ├── export.ts
│   │   ├── share.ts
│   │   ├── analytics.ts              # Local analytics only
│   │   └── index.ts
│   │
│   ├── styles/
│   │   ├── glass.css                 # Glassmorphism utilities
│   │   ├── animations.css            # Keyframes, transitions
│   │   ├── themes.css                # Theme variants
│   │   └── accessibility.css         # High contrast, reduced motion
│   │
│   └── types/
│       ├── profile.ts
│       ├── food.ts
│       ├── water.ts
│       ├── workout.ts
│       ├── progress.ts
│       ├── sleep.ts
│       ├── mood.ts
│       ├── medicine.ts
│       ├── wellnessWallet.ts
│       ├── settings.ts
│       ├── ui.ts
│       └── index.ts
│
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── .eslintrc.json
├── .prettierrc
├── .gitignore
├── README.md
└── DESIGN_RATIONALE.md
```
/* ==========================================================================
   Type Definitions
   ========================================================================== */

// ============================================================================
// Profile & User
// ============================================================================

export type Gender = 'male' | 'female' | 'other' | 'prefer-not-to-say';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';
export type GoalType = 'weight-loss' | 'muscle-gain' | 'maintain' | 'stay-active' | 'senior-gentle';
export type UnitSystem = 'metric' | 'imperial';
export type Language = 'en' | 'hi' | 'or';
export type ThemeName = 'aurora' | 'sunset' | 'ocean' | 'midnight';
export type TextSize = 'normal' | 'large' | 'xl';

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  height: number; // cm
  weight: number; // kg
  activityLevel: ActivityLevel;
  goal: GoalType;
  targetWeight?: number; // kg
  dailyCalorieGoal: number;
  dailyWaterGoal: number; // ml
  dailyStepGoal: number;
  units: UnitSystem;
  language: Language;
  theme: ThemeName;
  textSize: TextSize;
  highContrast: boolean;
  simpleMode: boolean;
  reducedMotion: boolean;
  onboardingComplete: boolean;
  createdAt: string; // ISO
  updatedAt: string; // ISO
}

export interface UserGoals {
  calories: number;
  water: number; // ml
  steps: number;
  protein: number; // g
  carbs: number; // g
  fat: number; // g
  sleepHours: number;
  workoutDaysPerWeek: number;
}

// ============================================================================
// Food & Nutrition
// ============================================================================

export type MealType = 'breakfast' | 'lunch' | 'snack' | 'dinner';
export type FoodCategory =
  | 'grains'
  | 'vegetables'
  | 'fruits'
  | 'protein'
  | 'dairy'
  | 'nuts-seeds'
  | 'beverages'
  | 'snacks'
  | 'condiments'
  | 'indian-staples'
  | 'indian-curries'
  | 'indian-snacks'
  | 'indian-sweets'
  | 'packaged';

export interface FoodItem {
  id: string;
  name: string;
  nameHi?: string;
  nameOr?: string;
  caloriesPer100g: number;
  proteinPer100g: number;
  carbsPer100g: number;
  fatPer100g: number;
  fiberPer100g?: number;
  sugarPer100g?: number;
  sodiumPer100g?: number;
  portionSizes: PortionSize[];
  category: FoodCategory;
  tags: string[]; // 'vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'high-protein', etc.
  isCustom: boolean;
  imageUrl?: string;
}

export interface PortionSize {
  id: string;
  label: string;
  labelHi?: string;
  labelOr?: string;
  grams: number;
  ml?: number;
  imageUrl?: string;
}

export interface LoggedFoodItem {
  id: string;
  foodId: string;
  foodName: string;
  mealType: MealType;
  portionId: string;
  portionLabel: string;
  portionGrams: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  loggedAt: string; // ISO
  date: string; // YYYY-MM-DD
}

export interface DailyNutritionSummary {
  date: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
  water: number; // ml
  meals: Record<MealType, LoggedFoodItem[]>;
  calorieGoal: number;
  remainingCalories: number;
}

// ============================================================================
// Water
// ============================================================================

export interface WaterLog {
  id: string;
  amount: number; // ml
  loggedAt: string; // ISO
  date: string; // YYYY-MM-DD
  source: 'manual' | 'quick-add' | 'voice' | 'reminder';
}

export interface WaterReminder {
  id: string;
  enabled: boolean;
  times: string[]; // HH:MM format
  intervalMinutes?: number; // alternative to fixed times
  startTime: string; // HH:MM
  endTime: string; // HH:MM
}

export interface DailyWaterSummary {
  date: string;
  totalMl: number;
  goalMl: number;
  remainingMl: number;
  percentage: number;
  logs: WaterLog[];
  glassesCount: number; // 250ml glasses
}

// ============================================================================
// Workout
// ============================================================================

export type WorkoutLevel = 'beginner' | 'intermediate' | 'advanced';
export type WorkoutCategory = 'strength' | 'cardio' | 'flexibility' | 'hiit' | 'yoga' | 'walking' | 'chair';
export type ExerciseDifficulty = 'easy' | 'moderate' | 'hard';

export interface Exercise {
  id: string;
  name: string;
  nameHi?: string;
  nameOr?: string;
  description: string;
  category: WorkoutCategory;
  difficulty: ExerciseDifficulty;
  muscleGroups: string[];
  equipment: string[]; // 'none', 'dumbbells', 'resistance-band', 'chair', 'mat'
  instructions: string[];
  videoUrl?: string;
  imageUrl?: string;
  gifUrl?: string;
  defaultSets: number;
  defaultReps: number | string; // '30s' for time-based
  defaultRestSeconds: number;
  caloriesPerMinute?: number;
  modifications?: ExerciseModification[];
}

export interface ExerciseModification {
  label: string;
  description: string;
  imageUrl?: string;
}

export interface WorkoutSet {
  setNumber: number;
  reps: number;
  weight?: number; // kg
  durationSeconds?: number;
  completed: boolean;
  completedAt?: string; // ISO
}

export interface LoggedExercise {
  exerciseId: string;
  exerciseName: string;
  sets: WorkoutSet[];
  notes?: string;
  startedAt: string; // ISO
  completedAt?: string; // ISO
  durationMinutes?: number;
  caloriesBurned?: number;
}

export interface WorkoutSession {
  id: string;
  planId?: string;
  planDayId?: string;
  name: string;
  exercises: LoggedExercise[];
  startedAt: string; // ISO
  completedAt?: string; // ISO
  durationMinutes?: number;
  totalCaloriesBurned?: number;
  notes?: string;
  isCustom: boolean;
}

export interface WorkoutPlanDay {
  id: string;
  day: number; // 1-7
  name: string;
  exercises: PlanExercise[];
  isRestDay: boolean;
  notes?: string;
}

export interface PlanExercise {
  exerciseId: string;
  order: number;
  sets: number;
  reps: number | string;
  restSeconds: number;
  notes?: string;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  nameHi?: string;
  nameOr?: string;
  description: string;
  goal: GoalType;
  level: WorkoutLevel;
  durationWeeks: number;
  daysPerWeek: number;
  days: WorkoutPlanDay[];
  estimatedDurationMinutes: number;
  equipmentNeeded: string[];
  tags: string[];
  imageUrl?: string;
}

export interface WeeklyWorkoutSchedule {
  weekStart: string; // YYYY-MM-DD (Monday)
  planId: string;
  currentWeek: number;
  completedDays: Record<number, boolean>; // day index -> completed
  sessions: WorkoutSession[];
}

// ============================================================================
// Progress
// ============================================================================

export interface WeightLog {
  id: string;
  weight: number; // kg
  date: string; // YYYY-MM-DD
  loggedAt: string; // ISO
  note?: string;
  bodyFatPercentage?: number;
  muscleMass?: number; // kg
  waterPercentage?: number;
}

export interface BodyMeasurements {
  date: string;
  waist?: number; // cm
  hips?: number;
  chest?: number;
  arms?: number;
  thighs?: number;
  calves?: number;
  neck?: number;
}

export interface BMIResult {
  bmi: number;
  category: 'underweight' | 'normal' | 'overweight' | 'obese';
  label: string;
  labelHi?: string;
  labelOr?: string;
  healthyRange: { min: number; max: number }; // kg for user's height
}

export interface Streak {
  type: 'water' | 'calories' | 'workout' | 'sleep' | 'mood' | 'medicine' | 'overall';
  current: number;
  longest: number;
  lastActiveDate: string; // YYYY-MM-DD
}

export interface Badge {
  id: string;
  name: string;
  nameHi?: string;
  nameOr?: string;
  description: string;
  descriptionHi?: string;
  descriptionOr?: string;
  icon: string; // Lucide icon name
  category: 'streak' | 'milestone' | 'social' | 'wellness' | 'special';
  requirement: BadgeRequirement;
  unlockedAt?: string; // ISO
  isSecret: boolean;
}

export interface BadgeRequirement {
  type: 'consecutive-days' | 'total-logs' | 'total-workouts' | 'weight-goal' | 'share' | 'custom';
  value: number;
  metadata?: Record<string, unknown>;
}

export interface ProgressSummary {
  weight: {
    current: number;
    start: number;
    target: number;
    change: number;
    changePercent: number;
    trend: 'up' | 'down' | 'stable';
  };
  bmi: BMIResult;
  streaks: Streak[];
  badges: Badge[];
  weeklyCharts: WeeklyChartData[];
  monthlyCharts: MonthlyChartData[];
}

export interface WeeklyChartData {
  weekStart: string;
  avgCalories: number;
  avgWater: number;
  workoutCount: number;
  avgSleep: number;
  weight?: number;
}

export interface MonthlyChartData {
  month: string; // YYYY-MM
  avgCalories: number;
  avgWater: number;
  workoutCount: number;
  avgSleep: number;
  weightStart: number;
  weightEnd: number;
  weightChange: number;
}

// ============================================================================
// Sleep
// ============================================================================

export type SleepQuality = 'poor' | 'okay' | 'good';

export interface SleepLog {
  id: string;
  date: string; // YYYY-MM-DD (the morning you wake up)
  bedtime: string; // HH:MM
  wakeTime: string; // HH:MM
  durationMinutes: number;
  quality: SleepQuality;
  notes?: string;
  loggedAt: string; // ISO
}

export interface SleepSummary {
  date: string;
  durationHours: number;
  quality: SleepQuality;
  bedtime: string;
  wakeTime: string;
  goalHours: number;
  debtHours: number; // cumulative
}

// ============================================================================
// Mood
// ============================================================================

export type MoodValue = 1 | 2 | 3 | 4 | 5; // 1=terrible, 5=great

export interface MoodLog {
  id: string;
  date: string; // YYYY-MM-DD
  value: MoodValue;
  note?: string;
  tags?: string[]; // 'stressed', 'energetic', 'anxious', 'happy', 'tired'
  loggedAt: string; // ISO
}

export interface MoodSummary {
  date: string;
  value: MoodValue;
  label: string;
  note?: string;
}

// ============================================================================
// Medicines
// ============================================================================

export type MedicineFrequency = 'daily' | 'weekly' | 'monthly' | 'custom' | 'as-needed';
export type MedicineTimeOfDay = 'morning' | 'noon' | 'evening' | 'night' | 'custom';

export interface Medicine {
  id: string;
  name: string;
  dosage: string; // e.g., "500mg", "1 tablet", "5ml"
  frequency: MedicineFrequency;
  times: string[]; // HH:MM format
  daysOfWeek?: number[]; // 0-6 for weekly
  startDate: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  reminderEnabled: boolean;
  reminderMinutesBefore: number;
  instructions?: string;
  color?: string; // pill color for visual identification
  shape?: 'round' | 'oval' | 'capsule' | 'square';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MedicineLog {
  id: string;
  medicineId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  taken: boolean;
  takenAt?: string; // ISO
  skipped: boolean;
  note?: string;
}

export interface MedicineReminder {
  medicineId: string;
  medicineName: string;
  dosage: string;
  time: string; // HH:MM
  date: string; // YYYY-MM-DD
  notificationId?: string;
}

// ============================================================================
// Wellness Wallet
// ============================================================================

export type SpendCategory = 'groceries' | 'gym' | 'supplements' | 'medical' | 'other';

export interface SpendEntry {
  id: string;
  category: SpendCategory;
  amount: number; // in base currency (paise/cents)
  description: string;
  date: string; // YYYY-MM-DD
  loggedAt: string; // ISO
}

export interface MonthlyBudget {
  month: string; // YYYY-MM
  totalBudget: number; // in base currency
  spent: number;
  remaining: number;
  categories: Record<SpendCategory, { budget: number; spent: number }>;
}

export interface WellnessWalletSummary {
  currentMonth: MonthlyBudget;
  previousMonths: MonthlyBudget[];
  totalSpent: number;
  averageMonthly: number;
  topCategory: SpendCategory;
}

// ============================================================================
// Insights
// ============================================================================

export interface WeeklyInsight {
  weekStart: string; // YYYY-MM-DD
  summary: string;
  highlights: InsightHighlight[];
  suggestions: InsightSuggestion[];
  generatedAt: string; // ISO
}

export interface InsightHighlight {
  type: 'improvement' | 'achievement' | 'streak' | 'pattern';
  title: string;
  description: string;
  metric?: string;
  value?: number;
  change?: number; // percentage
}

export interface InsightSuggestion {
  id: string;
  type: 'water' | 'food' | 'workout' | 'sleep' | 'mood' | 'medicine' | 'general';
  title: string;
  description: string;
  actionText: string;
  actionUrl?: string;
  priority: 'high' | 'medium' | 'low';
}

// ============================================================================
// Settings & UI
// ============================================================================

export interface ReminderSettings {
  water: WaterReminder;
  meals: MealReminder[];
  workout: WorkoutReminder[];
  sleep: SleepReminder;
  medicine: MedicineReminderSetting;
  mood: MoodReminder;
}

export interface MealReminder {
  mealType: MealType;
  enabled: boolean;
  time: string; // HH:MM
}

export interface WorkoutReminder {
  enabled: boolean;
  days: number[]; // 0-6
  time: string; // HH:MM
}

export interface SleepReminder {
  enabled: boolean;
  bedtime: string; // HH:MM
  windDownMinutes: number;
}

export interface MedicineReminderSetting {
  enabled: boolean;
  defaultMinutesBefore: number;
}

export interface MoodReminder {
  enabled: boolean;
  time: string; // HH:MM
}

export interface NotificationPermission {
  granted: boolean;
  requestedAt?: string;
}

export interface AppSettings {
  // Profile
  profile: Partial<UserProfile>;
  // Goals
  goals: UserGoals;
  // Units
  units: UnitSystem;
  // Appearance
  theme: ThemeName;
  textSize: TextSize;
  highContrast: boolean;
  simpleMode: boolean;
  reducedMotion: boolean;
  // Language
  language: Language;
  // Reminders
  reminders: ReminderSettings;
  // Notifications
  notifications: NotificationPermission;
  // Data
  autoBackup: boolean;
  backupFrequency: 'daily' | 'weekly' | 'monthly';
  // Privacy
  analyticsEnabled: boolean;
  crashReportingEnabled: boolean;
}

export interface UIState {
  // Navigation
  activeSection: SectionId;
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  // Modals & Overlays
  activeModal: ModalId | null;
  activeDrawer: DrawerId | null;
  // Toasts
  toasts: Toast[];
  // Onboarding
  onboardingStep: number;
  onboardingComplete: boolean;
  // Loading
  globalLoading: boolean;
  // Help
  helpOpen: boolean;
  helpContext: string | null;
}

export type SectionId =
  | 'home'
  | 'food'
  | 'water'
  | 'workout'
  | 'progress'
  | 'sleep'
  | 'mood'
  | 'medicines'
  | 'insights'
  | 'settings'
  | 'wellness-wallet';

export type ModalId =
  | 'food-search'
  | 'food-portion'
  | 'food-voice'
  | 'water-custom'
  | 'water-reminders'
  | 'workout-plan-select'
  | 'workout-session'
  | 'workout-timer'
  | 'workout-rest-timer'
  | 'progress-weight'
  | 'progress-bmi'
  | 'sleep-log'
  | 'mood-log'
  | 'medicine-add'
  | 'medicine-edit'
  | 'medicine-taken'
  | 'settings-profile'
  | 'settings-goals'
  | 'settings-units'
  | 'settings-appearance'
  | 'settings-reminders'
  | 'settings-data'
  | 'settings-language'
  | 'insights-share'
  | 'onboarding'
  | 'help'
  | 'confirm-delete'
  | 'confirm-reset';

export type DrawerId =
  | 'sidebar'
  | 'food-meal-detail'
  | 'workout-exercise-detail'
  | 'water-history'
  | 'progress-charts'
  | 'settings-menu';

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  duration?: number; // ms, default 5000
  persistent?: boolean;
}

// ============================================================================
// Onboarding
// ============================================================================

export interface OnboardingData {
  step: number;
  name: string;
  age: number;
  gender: Gender;
  height: number;
  weight: number;
  activityLevel: ActivityLevel;
  goal: GoalType;
  targetWeight?: number;
  units: UnitSystem;
  language: Language;
  theme: ThemeName;
  textSize: TextSize;
  remindersEnabled: boolean;
}

// ============================================================================
// Export/Import
// ============================================================================

export interface ExportData {
  version: number;
  exportedAt: string;
  profile: UserProfile;
  foodLogs: LoggedFoodItem[];
  waterLogs: WaterLog[];
  workoutSessions: WorkoutSession[];
  weightLogs: WeightLog[];
  sleepLogs: SleepLog[];
  moodLogs: MoodLog[];
  medicines: Medicine[];
  medicineLogs: MedicineLog[];
  spendEntries: SpendEntry[];
  badges: Badge[];
  settings: AppSettings;
}
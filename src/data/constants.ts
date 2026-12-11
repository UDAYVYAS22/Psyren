/* ==========================================================================
   Constants & Defaults
   ============================================================================ */

import type {
  UserProfile,
  UserGoals,
  AppSettings,
  ReminderSettings,
  MealReminder,
  WorkoutReminder,
  SleepReminder,
  MedicineReminderSetting,
  MoodReminder,
  NotificationPermission,
  SectionId,
  ThemeName,
  TextSize,
  Language,
  UnitSystem,
  GoalType,
  ActivityLevel,
  Gender,
} from '../types';

// ============================================================================
// Default Values
// ============================================================================

export const DEFAULT_PROFILE: Omit<UserProfile, 'id' | 'createdAt' | 'updatedAt'> = {
  name: '',
  age: 30,
  gender: 'prefer-not-to-say',
  height: 170, // cm
  weight: 70, // kg
  activityLevel: 'sedentary',
  goal: 'maintain',
  dailyCalorieGoal: 2000,
  dailyWaterGoal: 2500, // ml
  dailyStepGoal: 8000,
  units: 'metric',
  language: 'en',
  theme: 'aurora',
  textSize: 'normal',
  highContrast: false,
  simpleMode: false,
  reducedMotion: false,
  onboardingComplete: false,
};

export const DEFAULT_GOALS: UserGoals = {
  calories: 2000,
  water: 2500,
  steps: 8000,
  protein: 150,
  carbs: 250,
  fat: 65,
  sleepHours: 8,
  workoutDaysPerWeek: 3,
};

export const DEFAULT_REMINDERS: ReminderSettings = {
  water: {
    enabled: true,
    times: ['09:00', '12:00', '15:00', '18:00', '21:00'],
    startTime: '08:00',
    endTime: '22:00',
  },
  meals: [
    { mealType: 'breakfast', enabled: true, time: '08:00' },
    { mealType: 'lunch', enabled: true, time: '13:00' },
    { mealType: 'snack', enabled: false, time: '16:00' },
    { mealType: 'dinner', enabled: true, time: '19:30' },
  ],
  workout: {
    enabled: true,
    days: [1, 3, 5], // Mon, Wed, Fri
    time: '07:00',
  },
  sleep: {
    enabled: true,
    bedtime: '22:30',
    windDownMinutes: 30,
  },
  medicine: {
    enabled: true,
    defaultMinutesBefore: 15,
  },
  mood: {
    enabled: true,
    time: '20:00',
  },
};

export const DEFAULT_NOTIFICATIONS: NotificationPermission = {
  granted: false,
};

export const DEFAULT_SETTINGS: AppSettings = {
  profile: {},
  goals: DEFAULT_GOALS,
  units: 'metric',
  theme: 'aurora',
  textSize: 'normal',
  highContrast: false,
  simpleMode: false,
  reducedMotion: false,
  language: 'en',
  reminders: DEFAULT_REMINDERS,
  notifications: DEFAULT_NOTIFICATIONS,
  autoBackup: true,
  backupFrequency: 'weekly',
  analyticsEnabled: false,
  crashReportingEnabled: false,
};

// ============================================================================
// Section Configuration
// ============================================================================

export const SECTIONS: { id: SectionId; label: string; labelHi: string; labelOr: string; icon: string; order: number }[] = [
  { id: 'home', label: 'Home', labelHi: 'होम', labelOr: 'ହୋମ', icon: 'home', order: 1 },
  { id: 'food', label: 'Food', labelHi: 'भोजन', labelOr: 'ଖାଦ୍ଯ', icon: 'utensils', order: 2 },
  { id: 'water', label: 'Water', labelHi: 'पानी', labelOr: 'ପାଣି', icon: 'droplet', order: 3 },
  { id: 'workout', label: 'Workout', labelHi: 'व्यायाम', labelOr: 'ବ୍ୟାୟାମ', icon: 'dumbbell', order: 4 },
  { id: 'progress', label: 'Progress', labelHi: 'प्रगति', labelOr: 'ପ୍ରଗତି', icon: 'chart-line', order: 5 },
  { id: 'sleep', label: 'Sleep', labelHi: 'नींद', labelOr: 'ନିଦ୍ରା', icon: 'moon', order: 6 },
  { id: 'mood', label: 'Mood', labelHi: 'मूड', labelOr: 'ମୂଡ୍', icon: 'smile', order: 7 },
  { id: 'medicines', label: 'Medicines', labelHi: 'दवाएं', labelOr: 'ଔଷଧ', icon: 'pill', order: 8 },
  { id: 'insights', label: 'Insights', labelHi: 'अंतर्दृष्टि', labelOr: 'ଅନ୍ତରଦୃଷ୍ଟି', icon: 'lightbulb', order: 9 },
  { id: 'settings', label: 'Settings', labelHi: 'सेटिंग्स', labelOr: 'ସେଟିଂସ', icon: 'settings', order: 10 },
  { id: 'wellness-wallet', label: 'Wellness Wallet', labelHi: 'वेलनेस वॉलेट', labelOr: 'ବେଲନେସ ଭାଲେଟ', icon: 'wallet', order: 11 },
];

export const SECTION_ORDER: SectionId[] = SECTIONS.map(s => s.id);

// ============================================================================
// Theme Configuration
// ============================================================================

export const THEMES: { id: ThemeName; label: string; labelHi: string; labelOr: string; preview: string }[] = [
  { id: 'aurora', label: 'Aurora', labelHi: 'अरोरा', labelOr: 'ଅରୋରା', preview: 'from-violet-500 via-cyan-500 to-orange-500' },
  { id: 'sunset', label: 'Sunset', labelHi: 'सूर्यास्त', labelOr: 'ସୂର୍ଯ୍ୟାସ୍ତ', preview: 'from-orange-500 via-rose-500 to-amber-500' },
  { id: 'ocean', label: 'Ocean', labelHi: 'महासागर', labelOr: 'ମହାସାଗର', preview: 'from-teal-500 via-cyan-500 to-blue-500' },
  { id: 'midnight', label: 'Midnight', labelHi: 'मध्यरात्रि', labelOr: 'ମଧ୍ୟରାତ୍ରି', preview: 'from-violet-500 via-indigo-500 to-slate-600' },
];

// ============================================================================
// Text Size Options
// ============================================================================

export const TEXT_SIZES: { id: TextSize; label: string; labelHi: string; labelOr: string; multiplier: number }[] = [
  { id: 'normal', label: 'Normal', labelHi: 'सामान्य', labelOr: 'ସାଧାରଣ', multiplier: 1 },
  { id: 'large', label: 'Large', labelHi: 'बड़ा', labelOr: 'ବଡ଼', multiplier: 1.25 },
  { id: 'xl', label: 'Extra Large', labelHi: 'अतिरिक्त बड़ा', labelOr: 'ଅତି ବଡ଼', multiplier: 1.5 },
];

// ============================================================================
// Language Options
// ============================================================================

export const LANGUAGES: { code: Language; label: string; nativeLabel: string; flag: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', flag: '🇺🇸' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिंदी', flag: '🇮🇳' },
  { code: 'or', label: 'Odia', nativeLabel: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
];

// ============================================================================
// Unit Systems
// ============================================================================

export const UNIT_SYSTEMS: { id: UnitSystem; label: string; labelHi: string; labelOr: string; weight: string; height: string; volume: string; distance: string }[] = [
  { id: 'metric', label: 'Metric (kg, cm, ml)', labelHi: 'मीट्रिक (किग्रा, सेमी, मिली)', labelOr: 'ମିଟ୍ରିକ (କିଲୋଗ୍ରାମ, ସେମି, ମିଲି)', weight: 'kg', height: 'cm', volume: 'ml', distance: 'km' },
  { id: 'imperial', label: 'Imperial (lb, ft/in, oz)', labelHi: 'इम्पीरियल (पाउंड, फीट/इंच, औंस)', labelOr: 'ଇମ୍ପିରିଅଲ (ପାଉଣ୍ଡ, ଫୁଟ/ଇଞ୍ଚ, ଔସ୍)', weight: 'lb', height: 'ft/in', volume: 'oz', distance: 'mi' },
];

// ============================================================================
// Goal Types
// ============================================================================

export const GOAL_TYPES: { id: GoalType; label: string; labelHi: string; labelOr: string; description: string; icon: string }[] = [
  { id: 'weight-loss', label: 'Weight Loss', labelHi: 'वजन घटाएं', labelOr: 'ଭାର କମାନ୍ତୁ', description: 'Lose weight sustainably', icon: 'trending-down' },
  { id: 'muscle-gain', label: 'Muscle Gain', labelHi: 'मांसपेशी बढ़ाएं', labelOr: 'ମାଂସପେଶୀ ବୃଦ୍ଧି', description: 'Build strength and muscle', icon: 'dumbbell' },
  { id: 'maintain', label: 'Maintain Weight', labelHi: 'वजन बनाए रखें', labelOr: 'ଭାର ରଖନ୍ତୁ', description: 'Keep current weight', icon: 'scale' },
  { id: 'stay-active', label: 'Stay Active', labelHi: 'सक्रिय रहें', labelOr: 'ସକ୍ରିୟ ରହନ୍ତୁ', description: 'General fitness & energy', icon: 'activity' },
  { id: 'senior-gentle', label: 'Senior Gentle', labelHi: 'वरिष्ठ कोमल', labelOr: 'ବୃଦ୍ଧ ମୃଦୁ', description: 'Low impact, mobility focused', icon: 'heart-handshake' },
];

// ============================================================================
// Activity Levels
// ============================================================================

export const ACTIVITY_LEVELS: { id: ActivityLevel; label: string; labelHi: string; labelOr: string; description: string; multiplier: number }[] = [
  { id: 'sedentary', label: 'Sedentary', labelHi: 'गतिहीन', labelOr: 'ନିଷ୍କ୍ରିୟ', description: 'Little or no exercise', multiplier: 1.2 },
  { id: 'light', label: 'Light', labelHi: 'हल्का', labelOr: 'ହଲ୍କା', description: 'Light exercise 1-3 days/week', multiplier: 1.375 },
  { id: 'moderate', label: 'Moderate', labelHi: 'मध्यम', labelOr: 'ମଧ୍ୟମ', description: 'Moderate exercise 3-5 days/week', multiplier: 1.55 },
  { id: 'active', label: 'Active', labelHi: 'सक्रिय', labelOr: 'ସକ୍ରିୟ', description: 'Hard exercise 6-7 days/week', multiplier: 1.725 },
  { id: 'very-active', label: 'Very Active', labelHi: 'बहुत सक्रिय', labelOr: 'ବହୁତ ସକ୍ରିୟ', description: 'Very hard exercise, physical job', multiplier: 1.9 },
];

// ============================================================================
// Genders
// ============================================================================

export const GENDERS: { id: Gender; label: string; labelHi: string; labelOr: string }[] = [
  { id: 'male', label: 'Male', labelHi: 'पुरुष', labelOr: 'ପୁରୁଷ' },
  { id: 'female', label: 'Female', labelHi: 'महिला', labelOr: 'ମହିଳା' },
  { id: 'other', label: 'Other', labelHi: 'अन्य', labelOr: 'ଅନ୍ୟ' },
  { id: 'prefer-not-to-say', label: 'Prefer not to say', labelHi: 'बताना नहीं चाहते', labelOr: 'କହିବାକୁ ଚାହୁଁ ନାହିଁ' },
];

// ============================================================================
// Meal Types
// ============================================================================

export const MEAL_TYPES: { id: 'breakfast' | 'lunch' | 'snack' | 'dinner'; label: string; labelHi: string; labelOr: string; icon: string; defaultTime: string; order: number }[] = [
  { id: 'breakfast', label: 'Breakfast', labelHi: 'नाश्ता', labelOr: 'ବ୍ରେକଫାଷ୍ଟ', icon: 'sunrise', defaultTime: '08:00', order: 1 },
  { id: 'lunch', label: 'Lunch', labelHi: 'दोपहर का भोजन', labelOr: 'ଲଞ୍ଚ', icon: 'sun', defaultTime: '13:00', order: 2 },
  { id: 'snack', label: 'Snack', labelHi: 'नाश्ता', labelOr: 'ସ୍ନ୍ୟାକ୍', icon: 'cookie', defaultTime: '16:00', order: 3 },
  { id: 'dinner', label: 'Dinner', labelHi: 'रात का खाना', labelOr: 'ଡିନର', icon: 'moon', defaultTime: '19:30', order: 4 },
];

// ============================================================================
// Food Categories
// ============================================================================

export const FOOD_CATEGORIES: { id: string; label: string; labelHi: string; labelOr: string; icon: string; color: string }[] = [
  { id: 'grains', label: 'Grains & Cereals', labelHi: 'अनाज', labelOr: 'ଧାନ୍ୟ', icon: 'wheat', color: '#F59E0B' },
  { id: 'vegetables', label: 'Vegetables', labelHi: 'सब्जियां', labelOr: 'ଶାକ', icon: 'carrot', color: '#10B981' },
  { id: 'fruits', label: 'Fruits', labelHi: 'फल', labelOr: 'ଫଳ', icon: 'apple', color: '#F97316' },
  { id: 'protein', label: 'Protein', labelHi: 'प्रोटीन', labelOr: 'ପ୍ରୋଟିନ', icon: 'fish', color: '#EF4444' },
  { id: 'dairy', label: 'Dairy', labelHi: 'डेयरी', labelOr: 'ଡେୟାରି', icon: 'milk', color: '#3B82F6' },
  { id: 'nuts-seeds', label: 'Nuts & Seeds', labelHi: 'मेवा और बीज', labelOr: 'ମେବା ଏବଂ ବିଜ', icon: 'seed', color: '#8B5CF6' },
  { id: 'beverages', label: 'Beverages', labelHi: 'पेय', labelOr: 'ପେଯ', icon: 'coffee', color: '#6B7280' },
  { id: 'snacks', label: 'Snacks', labelHi: 'स्नैक्स', labelOr: 'ସ୍ନ୍ୟାକ୍ସ', icon: 'cookie', color: '#F97316' },
  { id: 'condiments', label: 'Condiments', labelHi: 'मसाले', labelOr: 'ମସାଲା', icon: 'droplet', color: '#84CC16' },
  { id: 'indian-staples', label: 'Indian Staples', labelHi: 'भारतीय मुख्य भोजन', labelOr: 'ଭାରତୀୟ ମୁଖ୍ୟ ଖାଦ୍ଯ', icon: 'bread', color: '#F59E0B' },
  { id: 'indian-curries', label: 'Indian Curries', labelHi: 'भारतीय करी', labelOr: 'ଭାରତୀୟ କରି', icon: 'bowl-rice', color: '#EF4444' },
  { id: 'indian-snacks', label: 'Indian Snacks', labelHi: 'भारतीय नाश्ता', labelOr: 'ଭାରତୀୟ ସ୍ନ୍ୟାକ୍ସ', icon: 'triangle', color: '#F97316' },
  { id: 'indian-sweets', label: 'Indian Sweets', labelHi: 'भारतीय मिठाई', labelOr: 'ଭାରତୀୟ ମିଠାଇ', icon: 'candy', color: '#EC4899' },
  { id: 'packaged', label: 'Packaged Foods', labelHi: 'पैकेटबंद भोजन', labelOr: 'ପ୍ୟାକେଜ୍ ଖାଦ୍ଯ', icon: 'package', color: '#6B7280' },
];

// ============================================================================
// Workout Categories
// ============================================================================

export const WORKOUT_CATEGORIES: { id: string; label: string; labelHi: string; labelOr: string; icon: string; color: string }[] = [
  { id: 'strength', label: 'Strength', labelHi: 'शक्ति', labelOr: 'ଶକ୍ତି', icon: 'dumbbell', color: '#8B5CF6' },
  { id: 'cardio', label: 'Cardio', labelHi: 'कार्डियो', labelOr: 'କାର୍ଡିଓ', icon: 'heart-pulse', color: '#EF4444' },
  { id: 'flexibility', label: 'Flexibility', labelHi: 'लचीलापन', labelOr: 'ଲଚିଲାପଣ', icon: 'rotate-cw', color: '#06B6D4' },
  { id: 'hiit', label: 'HIIT', labelHi: 'हाई इंटेंसिटी', labelOr: 'ଏଚଆଇଟି', icon: 'zap', color: '#F97316' },
  { id: 'yoga', label: 'Yoga', labelHi: 'योग', labelOr: 'ଯୋଗ', icon: 'sparkles', color: '#EC4899' },
  { id: 'walking', label: 'Walking', labelHi: 'चलना', labelOr: 'ବହିଶ', icon: 'footprints', color: '#10B981' },
  { id: 'chair', label: 'Chair Exercises', labelHi: 'कुर्सी व्यायाम', labelOr: 'ଚେଅର ବ୍ୟାୟାମ', icon: 'chair', color: '#6366F1' },
];

// ============================================================================
// Sleep Quality
// ============================================================================

export const SLEEP_QUALITY: { value: 'poor' | 'okay' | 'good'; label: string; labelHi: string; labelOr: string; emoji: string; color: string }[] = [
  { value: 'poor', label: 'Poor', labelHi: 'खराब', labelOr: 'ଖରାପ', emoji: '😴', color: '#EF4444' },
  { value: 'okay', label: 'Okay', labelHi: 'ठीक', labelOr: 'ଠିକ୍', emoji: '😐', color: '#F59E0B' },
  { value: 'good', label: 'Good', labelHi: 'अच्छी', labelOr: 'ଭଲ', emoji: '😴', color: '#10B981' },
];

// ============================================================================
// Mood Values
// ============================================================================

export const MOOD_VALUES: { value: 1 | 2 | 3 | 4 | 5; label: string; labelHi: string; labelOr: string; emoji: string; color: string }[] = [
  { value: 1, label: 'Terrible', labelHi: 'भयानक', labelOr: 'ଭୟାନକ', emoji: '😭', color: '#EF4444' },
  { value: 2, label: 'Bad', labelHi: 'बुरा', labelOr: 'ଖରାପ', emoji: '😞', color: '#F97316' },
  { value: 3, label: 'Okay', labelHi: 'ठीक', labelOr: 'ଠିକ୍', emoji: '😐', color: '#F59E0B' },
  { value: 4, label: 'Good', labelHi: 'अच्छा', labelOr: 'ଭଲ', emoji: '😊', color: '#06B6D4' },
  { value: 5, label: 'Great', labelHi: 'बहुत अच्छा', labelOr: 'ବହୁତ ଭଲ', emoji: '😄', color: '#10B981' },
];

// ============================================================================
// Medicine Frequency
// ============================================================================

export const MEDICINE_FREQUENCIES: { id: string; label: string; labelHi: string; labelOr: string }[] = [
  { id: 'daily', label: 'Daily', labelHi: 'दैनिक', labelOr: 'ଦୈନିକ' },
  { id: 'weekly', label: 'Weekly', labelHi: 'साप्ताहिक', labelOr: 'ସାପ୍ତାହିକ' },
  { id: 'monthly', label: 'Monthly', labelHi: 'मासिक', labelOr: 'ମାସିକ' },
  { id: 'custom', label: 'Custom Days', labelHi: 'कस्टम दिन', labelOr: 'କଷ୍ଟମ ଦିନ' },
  { id: 'as-needed', label: 'As Needed', labelHi: 'आवश्यकतानुसार', labelOr: 'ଆବଶ୍ୟକତାନୁଯାୟୀ' },
];

// ============================================================================
// Spend Categories
// ============================================================================

export const SPEND_CATEGORIES: { id: string; label: string; labelHi: string; labelOr: string; icon: string; color: string }[] = [
  { id: 'groceries', label: 'Groceries', labelHi: 'किराना', labelOr: 'କିରାନା', icon: 'shopping-cart', color: '#10B981' },
  { id: 'gym', label: 'Gym & Fitness', labelHi: 'जिम और फिटनेस', labelOr: 'ଜିମ ଏବଂ ଫିଟନେସ୍', icon: 'dumbbell', color: '#8B5CF6' },
  { id: 'supplements', label: 'Supplements', labelHi: 'पूरक', labelOr: 'ପୂରକ', icon: 'pill', color: '#06B6D4' },
  { id: 'medical', label: 'Medical', labelHi: 'चिकित्सा', labelOr: 'ଚିକିତ୍ସା', icon: 'hospital', color: '#EF4444' },
  { id: 'other', label: 'Other', labelHi: 'अन्य', labelOr: 'ଅନ୍ୟ', icon: 'more-horizontal', color: '#6B7280' },
];

// ============================================================================
// Badge Definitions
// ============================================================================

export const BADGE_DEFINITIONS: {
  id: string;
  name: string;
  nameHi: string;
  nameOr: string;
  description: string;
  descriptionHi: string;
  descriptionOr: string;
  icon: string;
  category: 'streak' | 'milestone' | 'social' | 'wellness' | 'special';
  requirement: { type: string; value: number; metadata?: Record<string, unknown> };
  isSecret: boolean;
}[] = [
  // Streaks
  { id: 'streak-3', name: 'Getting Started', nameHi: 'शुरुआत', nameOr: 'ଆରମ୍ଭ', description: '3 day streak', descriptionHi: '3 दिन की स्ट्रीक', descriptionOr: '୩ ଦିନ ସ୍ଟ୍ରିକ', icon: 'flame', category: 'streak', requirement: { type: 'consecutive-days', value: 3 }, isSecret: false },
  { id: 'streak-7', name: 'Week Warrior', nameHi: 'सप्ताह योद्धा', nameOr: 'ସପ୍ତାହ ଯୋଦ୍ଧା', description: '7 day streak', descriptionHi: '7 दिन की स्ट्रीक', descriptionOr: '୭ ଦିନ ସ୍ଟ୍ରିକ', icon: 'flame', category: 'streak', requirement: { type: 'consecutive-days', value: 7 }, isSecret: false },
  { id: 'streak-14', name: 'Fortnight Fighter', nameHi: 'पखवाड़ा योद्धा', nameOr: 'ପକ୍ଷାନ୍ତର ଯୋଦ୍ଧା', description: '14 day streak', descriptionHi: '14 दिन की स्ट्रीक', descriptionOr: '୧୪ ଦିନ ସ୍ଟ୍ରିକ', icon: 'flame', category: 'streak', requirement: { type: 'consecutive-days', value: 14 }, isSecret: false },
  { id: 'streak-30', name: 'Monthly Master', nameHi: 'मासिक गुरु', nameOr: 'ମାସିକ ଗୁରୁ', description: '30 day streak', descriptionHi: '30 दिन की स्ट्रीक', descriptionOr: '୩୦ ଦିନ ସ୍ଟ୍ରିକ', icon: 'trophy', category: 'streak', requirement: { type: 'consecutive-days', value: 30 }, isSecret: false },
  { id: 'streak-60', name: 'Diamond Discipline', nameHi: 'हीरा अनुशासन', nameOr: 'ହିରା ଅନୁଶାସନ', description: '60 day streak', descriptionHi: '60 दिन की स्ट्रीक', descriptionOr: '୬୦ ଦିନ ସ୍ଟ୍ରିକ', icon: 'gem', category: 'streak', requirement: { type: 'consecutive-days', value: 60 }, isSecret: false },
  { id: 'streak-100', name: 'Centurion', nameHi: 'शतकवीर', nameOr: 'ଶତକବୀର', description: '100 day streak', descriptionHi: '100 दिन की स्ट्रीक', descriptionOr: '୧୦୦ ଦିନ ସ୍ଟ୍ରିକ', icon: 'crown', category: 'streak', requirement: { type: 'consecutive-days', value: 100 }, isSecret: false },

  // Milestones
  { id: 'first-log', name: 'First Step', nameHi: 'पहला कदम', nameOr: 'ପ୍ରଥମ ପଦକ୍ଷେପ', description: 'Log your first entry', descriptionHi: 'अपनी पहली एंट्री लॉग करें', descriptionOr: 'ଆପଣଙ୍କର ପ୍ରଥମ ଏଣ୍ଟ୍ରି ଲଗାନ୍ତୁ', icon: 'footprints', category: 'milestone', requirement: { type: 'total-logs', value: 1 }, isSecret: false },
  { id: 'logs-10', name: 'Logging Pro', nameHi: 'लॉगिंग प्रो', nameOr: 'ଲଗିଂ ପ୍ରୋ', description: '10 total logs', descriptionHi: 'कुल 10 लॉग', descriptionOr: 'ମୋଟ ୧୦ ଲଗ', icon: 'clipboard', category: 'milestone', requirement: { type: 'total-logs', value: 10 }, isSecret: false },
  { id: 'logs-100', name: 'Century Logger', nameHi: 'शतक लॉगर', nameOr: 'ଶତକ ଲଗର', description: '100 total logs', descriptionHi: 'कुल 100 लॉग', descriptionOr: 'ମୋଟ ୧୦୦ ଲଗ', icon: 'clipboard-check', category: 'milestone', requirement: { type: 'total-logs', value: 100 }, isSecret: false },
  { id: 'first-workout', name: 'First Workout', nameHi: 'पहला व्यायाम', nameOr: 'ପ୍ରଥମ ବ୍ୟାୟାମ', description: 'Complete your first workout', descriptionHi: 'अपना पहला व्यायाम पूरा करें', descriptionOr: 'ଆପଣଙ୍କର ପ୍ରଥମ ବ୍ୟାୟାମ ସମାପ୍ତ କରନ୍ତୁ', icon: 'dumbbell', category: 'milestone', requirement: { type: 'total-workouts', value: 1 }, isSecret: false },
  { id: 'workouts-10', name: 'Workout Regular', nameHi: 'नियमित व्यायाम', nameOr: 'ନିୟମିତ ବ୍ୟାୟାମ', description: '10 workouts completed', descriptionHi: '10 व्यायाम पूरे', descriptionOr: '୧୦ ବ୍ୟାୟାମ ସମାପ୍ତ', icon: 'dumbbell', category: 'milestone', requirement: { type: 'total-workouts', value: 10 }, isSecret: false },
  { id: 'workouts-50', name: 'Fifty Strong', nameHi: 'पचास शक्तिशाली', nameOr: 'ପଚାଶ ବଳବାନ', description: '50 workouts completed', descriptionHi: '50 व्यायाम पूरे', descriptionOr: '୫୦ ବ୍ୟାୟାମ ସମାପ୍ତ', icon: 'medal', category: 'milestone', requirement: { type: 'total-workouts', value: 50 }, isSecret: false },

  // Social
  { id: 'first-share', name: 'Social Butterfly', nameHi: 'सामाजिक तितली', nameOr: 'ସାମାଜିକ ପ୍ରଜାପତୀ', description: 'Share your first weekly summary', descriptionHi: 'अपना पहला साप्ताहिक सारांश साझा करें', descriptionOr: 'ଆପଣଙ୍କର ପ୍ରଥମ ସପ୍ତାହିକ ସାରାଂଶ ସାଝା କରନ୍ତୁ', icon: 'share-2', category: 'social', requirement: { type: 'share', value: 1 }, isSecret: false },

  // Wellness
  { id: 'water-7', name: 'Hydration Hero', nameHi: 'हाइड्रेशन हीरो', nameOr: 'ହାଇଡ୍ରେସନ ହିରୋ', description: 'Hit water goal 7 days in a row', descriptionHi: 'लगातार 7 दिन पानी का लक्ष्य पूरा करें', descriptionOr: 'ଲଗାତାର ୭ ଦିନ ପାଣି ଲକ୍ଷ୍ୟ ସମାପ୍ତ କରନ୍ତୁ', icon: 'droplet', category: 'wellness', requirement: { type: 'custom', value: 7, metadata: { metric: 'water', consecutive: true } }, isSecret: false },
  { id: 'sleep-7', name: 'Sleep Champion', nameHi: 'नींद चैंपियन', nameOr: 'ନିଦ୍ରା ଚାମ୍ପିଅନ', description: 'Log sleep 7 days in a row', descriptionHi: 'लगातार 7 दिन नींद लॉग करें', descriptionOr: 'ଲଗାତାର ୭ ଦିନ ନିଦ୍ରା ଲଗାନ୍ତୁ', icon: 'moon', category: 'wellness', requirement: { type: 'custom', value: 7, metadata: { metric: 'sleep', consecutive: true } }, isSecret: false },
  { id: 'mood-14', name: 'Mood Tracker', nameHi: 'मूड ट्रैकर', nameOr: 'ମୂଡ୍ ଟ୍ରାକର', description: 'Log mood for 14 days', descriptionHi: '14 दिन मूड लॉग करें', descriptionOr: '୧୪ ଦିନ ମୂଡ୍ ଲଗାନ୍ତୁ', icon: 'smile', category: 'wellness', requirement: { type: 'custom', value: 14, metadata: { metric: 'mood' } }, isSecret: false },

  // Special
  { id: 'early-bird', name: 'Early Bird', nameHi: 'सुबह की चिड़िया', nameOr: 'ପ୍ରାତଃକାଳୀନ ପକ୍ଷୀ', description: 'Log before 7 AM', descriptionHi: 'सुबह 7 बजे से पहले लॉग करें', descriptionOr: 'ପ୍ରାତଃ ୭ ଟା ମୁନ୍କୁ ଲଗାନ୍ତୁ', icon: 'sunrise', category: 'special', requirement: { type: 'custom', value: 1, metadata: { time: '07:00' } }, isSecret: true },
  { id: 'night-owl', name: 'Night Owl', nameHi: 'रात की उल्लू', nameOr: 'ରାତିର ପେଚା', description: 'Log after 10 PM', descriptionHi: 'रात 10 बजे के बाद लॉग करें', descriptionOr: 'ରାତି ୧୦ ଟା ପରେ ଲଗାନ୍ତୁ', icon: 'moon', category: 'special', requirement: { type: 'custom', value: 1, metadata: { time: '22:00' } }, isSecret: true },
  { id: 'perfect-day', name: 'Perfect Day', nameHi: 'सही दिन', nameOr: 'ସଠିକ ଦିନ', description: 'Hit all goals in one day', descriptionHi: 'एक दिन में सभी लक्ष्य पूरे करें', descriptionOr: 'ଏକ ଦିନରେ ସବୁ ଲକ୍ଷ୍ୟ ସମାପ୍ତ କରନ୍ତୁ', icon: 'star', category: 'special', requirement: { type: 'custom', value: 1, metadata: { allGoals: true } }, isSecret: false },
];

// ============================================================================
// Daily Tips
// ============================================================================

export const DAILY_TIPS: string[] = [
  // Hydration
  "Drink a glass of water first thing in the morning to wake up your body.",
  "Carry a water bottle with you — you'll drink more without thinking.",
  "Add lemon or cucumber to water for flavor without calories.",
  "Set a timer to remind yourself to drink water every hour.",
  "Drink water before meals to help with portion control.",

  // Nutrition
  "Fill half your plate with vegetables at lunch and dinner.",
  "Eat protein with every meal to stay full longer.",
  "Choose whole grains over refined grains when possible.",
  "Keep healthy snacks visible and unhealthy ones out of sight.",
  "Chew slowly — it takes 20 minutes for your brain to register fullness.",

  // Exercise
  "A 10-minute walk after meals helps with digestion and blood sugar.",
  "Stand up and stretch every hour if you sit for work.",
  "Find movement you enjoy — the best exercise is the one you'll do.",
  "Start with just 5 minutes; often you'll want to keep going.",
  "Strength training 2-3 times a week boosts metabolism.",

  // Sleep
  "Keep your bedroom cool (around 18-20°C) for better sleep.",
  "No screens 30 minutes before bed — blue light disrupts melatonin.",
  "A consistent wake time matters more than a consistent bedtime.",
  "Write down tomorrow's tasks before bed to clear your mind.",
  "If you can't sleep after 20 minutes, get up and do something calm.",

  // Mental Wellness
  "Take 3 deep breaths when you feel stressed — it activates relaxation.",
  "Name 3 things you're grateful for each morning.",
  "Connect with a friend or family member daily, even briefly.",
  "Spend 5 minutes outside in natural light each morning.",
  "It's okay to have bad days. Be kind to yourself.",

  // Indian Context
  "Include dal (lentils) daily for plant-based protein and fiber.",
  "Choose roti over naan for more fiber and fewer calories.",
  "Add a bowl of curd/yogurt to meals for probiotics and protein.",
  "Snack on roasted chana or makhana instead of fried namkeen.",
  "Use mustard oil or ghee in moderation for healthy fats.",

  // Seniors
  "Chair exercises are excellent for maintaining strength and balance.",
  "Walking 20 minutes daily reduces fall risk significantly.",
  "Stay hydrated — thirst sensation decreases with age.",
  "Protein at every meal helps preserve muscle mass.",
  "Balance exercises (heel-to-toe walk) prevent falls.",
];

// ============================================================================
// Default Portion Sizes
// ============================================================================

export const DEFAULT_PORTION_SIZES = [
  { id: 'small', label: 'Small', labelHi: 'छोटा', labelOr: 'ଛୋଟ', grams: 50, multiplier: 0.5 },
  { id: 'medium', label: 'Medium', labelHi: 'मध्यम', labelOr: 'ମଧ୍ୟମ', grams: 100, multiplier: 1 },
  { id: 'large', label: 'Large', labelHi: 'बड़ा', labelOr: 'ବଡ଼', grams: 150, multiplier: 1.5 },
  { id: 'extra-large', label: 'Extra Large', labelHi: 'अतिरिक्त बड़ा', labelOr: 'ଅତି ବଡ଼', grams: 200, multiplier: 2 },
];

// ============================================================================
// Water Glass Sizes
// ============================================================================

export const WATER_GLASS_SIZES = [
  { id: 'small', label: 'Small Glass', labelHi: 'छोटा गिलास', labelOr: 'ଛୋଟ ଗିଲାସ', ml: 150 },
  { id: 'standard', label: 'Standard Glass (250ml)', labelHi: 'मानक गिलास (250मि.ली.)', labelOr: 'ମାନକ ଗିଲାସ (୨୫୦ମିଲି)', ml: 250 },
  { id: 'large', label: 'Large Glass', labelHi: 'बड़ा गिलास', labelOr: 'ବଡ଼ ଗିଲାସ', ml: 350 },
  { id: 'bottle', label: 'Bottle (500ml)', labelHi: 'बोतल (500मि.ली.)', labelOr: 'ବୋତଲ (୫୦୦ମିଲି)', ml: 500 },
];

// ============================================================================
// App Info
// ============================================================================

export const APP_INFO = {
  name: 'Psyren',
  tagline: 'Your health, simplified.',
  version: '1.0.0',
  description: 'A daily health companion with calorie tracking, water intake, workout plans and wellness features.',
  author: 'Psyren Team',
  repository: 'https://github.com/psyren/psyren',
  supportEmail: 'support@psyren.app',
  privacyPolicy: 'https://psyren.app/privacy',
  termsOfService: 'https://psyren.app/terms',
};
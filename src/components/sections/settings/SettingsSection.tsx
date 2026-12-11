import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../../utils/cn';
import { Bell, Database, Globe, User, Target, Palette, TextSize, Shield, Moon, Zap, Download, RotateCcw, AlertTriangle, Smartphone } from 'lucide-react';
import { useProfileStore } from '../../../stores/useProfileStore';
import { useSettingsStore } from '../../../stores/useSettingsStore';
import { GlassCard } from '../../ui/GlassCard';
import { Badge } from '../../ui/Badge';
import { Select } from '../../ui/Select';
import { Toggle } from '../../ui/Toggle';
import { Modal } from '../../ui/Modal';
import { Input } from '../../ui/Input';
import { Button } from '../../ui/Button';
import { Divider } from '../../ui/Divider';
import { Avatar } from '../../ui/Avatar';
import { LANGUAGES, THEMES, TEXT_SIZES, UNIT_SYSTEMS, GOAL_TYPES, ACTIVITY_LEVELS, GENDERS } from '../../../data/constants';

interface SettingsSectionProps {
  className?: string;
}

export const SettingsSection = ({ className }: SettingsSectionProps) => {
  const { t } = useTranslation();
  const {
    profile,
    dailyCalorieGoal,
    dailyWaterGoal,
    dailyStepGoal,
    updateProfile,
  } = useProfileStore();
  const {
    theme,
    textSize,
    highContrast,
    simpleMode,
    reducedMotion,
    units,
    language,
    setTheme,
    setTextSize,
    toggleHighContrast,
    toggleSimpleMode,
    toggleReducedMotion,
    updateSettings,
  } = useSettingsStore();

  const [activeTab, setActiveTab] = useState<string>('profile');
  const [showExportModal, setShowExportModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  const tabs = [
    { id: 'profile', label: t('settings.profile'), icon: User },
    { id: 'goals', label: t('settings.goals'), icon: Target },
    { id: 'appearance', label: t('settings.appearance'), icon: Palette },
    { id: 'reminders', label: t('settings.reminders'), icon: Bell },
    { id: 'data', label: t('settings.data'), icon: Database },
    { id: 'language', label: t('settings.language'), icon: Globe },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-primary glass-text-wrapper">Settings</h2>
          <p className="text-muted glass-text-wrapper">Customize your experience</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all',
              activeTab === tab.id
                ? 'bg-accent-water/15 text-accent-water'
                : 'text-secondary hover:bg-glass-bg-hover hover:text-primary'
            )}
            aria-current={activeTab === tab.id ? 'page' : undefined}
          >
            <tab.icon className="w-5 h-5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      {activeTab === 'profile' && <ProfileSettings />}
      {activeTab === 'goals' && <GoalsSettings />}
      {activeTab === 'appearance' && <AppearanceSettings />}
      {activeTab === 'reminders' && <RemindersSettings />}
      {activeTab === 'data' && <DataSettings />}
      {activeTab === 'language' && <LanguageSettings />}
    </div>
  );
};

/* ==========================================================================
   Profile Settings
   ============================================================================ */

const ProfileSettings = () => {
  const { profile, updateProfile } = useProfileStore();
  const [formData, setFormData] = useState({
    name: profile?.name || '',
    age: profile?.age || 30,
    gender: profile?.gender || 'prefer-not-to-say',
    height: profile?.height || 170,
    weight: profile?.weight || 70,
    activityLevel: profile?.activityLevel || 'sedentary',
    goal: profile?.goal || 'maintain',
    targetWeight: profile?.targetWeight || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Name</label>
            <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="input" placeholder="Your name" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Age</label>
            <input type="number" value={formData.age} onChange={e => setFormData({...formData, age: parseInt(e.target.value)})} className="input" min="1" max="120" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Gender</label>
            <Select value={formData.gender} onChange={v => setFormData({...formData, gender: v})} options={GENDERS.map(g => ({value: g.id, label: g.label}))} size="md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Height (cm)</label>
            <input type="number" value={formData.height} onChange={e => setFormData({...formData, height: parseInt(e.target.value)})} className="input" min="50" max="250" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Weight (kg)</label>
            <input type="number" value={formData.weight} onChange={e => setFormData({...formData, weight: parseInt(e.target.value)})} className="input" step="0.1" min="20" max="300" />
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Health Goals</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Goal</label>
            <Select value={formData.goal} onChange={v => setFormData({...formData, goal: v})} options={GOAL_TYPES.map(g => ({value: g.id, label: g.label}))} size="md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Activity Level</label>
            <Select value={formData.activityLevel} onChange={v => setFormData({...formData, activityLevel: v})} options={ACTIVITY_LEVELS.map(a => ({value: a.id, label: a.label}))} size="md" />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Target Weight (kg)</label>
          <input type="number" value={formData.targetWeight} onChange={e => setFormData({...formData, targetWeight: e.target.value ? parseFloat(e.target.value) : undefined})} className="input" step="0.1" placeholder="Optional" />
        </div>
      </GlassCard>

      <button type="submit" className="btn btn-primary w-full py-3">Save Profile</button>
    </form>
  );
};

/* ==========================================================================
   Goals Settings
   ============================================================================ */

const GoalsSettings = () => {
  const { dailyCalorieGoal, dailyWaterGoal, dailyStepGoal } = useProfileStore();
  const { updateSettings } = useSettingsStore();
  const [goals, setGoals] = useState({
    calories: dailyCalorieGoal,
    water: dailyWaterGoal,
    steps: 8000,
    protein: 150,
    carbs: 250,
    fat: 65,
    sleepHours: 8,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      dailyCalorieGoal: goals.calories,
      dailyWaterGoal: goals.water,
      dailyStepGoal: goals.steps,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Daily Nutrition Goals</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Calories</label>
            <input type="number" value={goals.calories} onChange={e => setGoals({...goals, calories: parseInt(e.target.value) || 0})} className="input" min="800" max="5000" step="50" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Water (ml)</label>
            <input type="number" value={goals.water} onChange={e => setGoals({...goals, water: parseInt(e.target.value) || 0})} className="input" min="500" max="10000" step="100" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Steps</label>
            <input type="number" value={goals.steps} onChange={e => setGoals({...goals, steps: parseInt(e.target.value) || 0})} className="input" min="1000" max="50000" step="500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Sleep (hours)</label>
            <input type="number" value={goals.sleepHours} onChange={e => setGoals({...goals, sleepHours: parseFloat(e.target.value) || 0})} className="input" min="4" max="12" step="0.5" />
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Macronutrient Goals (grams)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Protein</label>
            <input type="number" value={goals.protein} onChange={e => setGoals({...goals, protein: parseInt(e.target.value) || 0})} className="input" min="20" max="500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Carbs</label>
            <input type="number" value={goals.carbs} onChange={e => setGoals({...goals, carbs: parseInt(e.target.value) || 0})} className="input" min="20" max="1000" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Fat</label>
            <input type="number" value={goals.fat} onChange={e => setGoals({...goals, fat: parseInt(e.target.value) || 0})} className="input" min="10" max="300" />
          </div>
        </div>
      </GlassCard>

      <button type="submit" className="btn btn-primary w-full py-3">Save Goals</button>
    </form>
  );
};

/* ==========================================================================
   Appearance Settings
   ============================================================================ */

const AppearanceSettings = () => {
  const { theme, textSize, highContrast, simpleMode, reducedMotion, setTheme, setTextSize, toggleHighContrast, toggleSimpleMode, toggleReducedMotion } = useSettingsStore();

  return (
    <div className="space-y-6">
      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Theme</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {THEMES.map(themeOption => (
            <button
              key={themeOption.id}
              type="button"
              onClick={() => setTheme(themeOption.id as any)}
              className={cn(
                'p-4 rounded-xl text-center border-2 transition-all',
                theme === themeOption.id
                  ? 'border-accent-water bg-accent-water/10'
                  : 'border-glass-border hover:border-accent-water/50 hover:bg-glass-bg'
              )}
            >
              <div className="w-16 h-16 rounded-xl mx-auto mb-2" style={{
                background: themeOption.preview,
              }} />
              <p className="font-medium glass-text-wrapper">{t(`themes.${themeOption.id}`)}</p>
            </button>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Text Size</h3>
        <div className="grid grid-cols-3 gap-3">
          {TEXT_SIZES.map(size => (
            <button
              key={size.id}
              type="button"
              onClick={() => setTextSize(size.id as any)}
              className={cn(
                'p-4 rounded-xl text-center border-2 transition-all',
                textSize === size.id
                  ? 'border-accent-water bg-accent-water/10'
                  : 'border-glass-border hover:border-accent-water/50 hover:bg-glass-bg'
              )}
            >
              <span className={cn('block font-medium glass-text-wrapper', size.id === 'xl' ? 'text-lg' : size.id === 'large' ? 'text-base' : 'text-sm')}>
                {size.label}
              </span>
              <span className="text-xs text-muted glass-text-wrapper">{Math.round(size.multiplier * 100)}%</span>
            </button>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Accessibility</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary glass-text-wrapper">High Contrast</p>
              <p className="text-sm text-muted glass-text-wrapper">Increase color contrast for better readability</p>
            </div>
            <Toggle checked={highContrast} onChange={toggleHighContrast} size="md" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary glass-text-wrapper">Simple Mode</p>
              <p className="text-sm text-muted glass-text-wrapper">Reduce visual complexity and animations</p>
            </div>
            <Toggle checked={simpleMode} onChange={toggleSimpleMode} size="md" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary glass-text-wrapper">Reduced Motion</p>
              <p className="text-sm text-muted glass-text-wrapper">Minimize animations and transitions</p>
            </div>
            <Toggle checked={reducedMotion} onChange={toggleReducedMotion} size="md" />
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

/* ==========================================================================
   Reminders Settings
   ============================================================================ */

const RemindersSettings = () => {
  return (
    <div className="space-y-6">
      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Notification Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary glass-text-wrapper">Meal Reminders</p>
              <p className="text-sm text-muted glass-text-wrapper">Get notified at meal times</p>
            </div>
            <Toggle checked={true} onChange={() => {}} size="md" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary glass-text-wrapper">Water Reminders</p>
              <p className="text-sm text-muted glass-text-wrapper">Regular hydration reminders</p>
            </div>
            <Toggle checked={true} onChange={() => {}} size="md" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary glass-text-wrapper">Workout Reminders</p>
              <p className="text-sm text-muted glass-text-wrapper">Daily exercise reminders</p>
            </div>
            <Toggle checked={false} onChange={() => {}} size="md" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary glass-text-wrapper">Sleep Reminders</p>
              <p className="text-sm text-muted glass-text-wrapper">Bedtime and wake-up reminders</p>
            </div>
            <Toggle checked={false} onChange={() => {}} size="md" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-primary glass-text-wrapper">Medicine Reminders</p>
              <p className="text-sm text-muted glass-text-wrapper">Medication schedule notifications</p>
            </div>
            <Toggle checked={true} onChange={() => {}} size="md" />
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Reminder Timing</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Morning Reminder</label>
            <input type="time" defaultValue="08:00" className="input w-40" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Evening Reminder</label>
            <input type="time" defaultValue="20:00" className="input w-40" />
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

/* ==========================================================================
   Data Settings
   ============================================================================ */

const DataSettings = () => {
  return (
    <div className="space-y-6">
      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Data Management</h3>
        <div className="space-y-3">
          <button type="button" className="btn btn-secondary w-full justify-start">
            <Download className="w-5 h-5 mr-2" />
            Export All Data
          </button>
          <button type="button" className="btn btn-secondary w-full justify-start">
            <RotateCcw className="w-5 h-5 mr-2" />
            Import Data
          </button>
          <button type="button" onClick={() => setShowResetModal(true)} className="btn btn-danger w-full justify-start">
            <AlertTriangle className="w-5 h-5 mr-2" />
            Reset All Data
          </button>
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Storage Info</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted glass-text-wrapper">Local Storage Used</span>
            <span className="font-mono text-primary glass-text-wrapper">~2.4 MB</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted glass-text-wrapper">Data Retention</span>
            <span className="font-mono text-primary glass-text-wrapper">Forever (until cleared)</span>
          </div>
        </div>
      </GlassCard>

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <Modal
          isOpen={showResetModal}
          onClose={() => setShowResetModal(false)}
          title="Reset All Data?"
          description="This will permanently delete all your health data, settings, and progress. This action cannot be undone."
        >
          <div className="flex gap-3">
            <button type="button" onClick={() => setShowResetModal(false)} className="btn btn-secondary flex-1">Cancel</button>
            <button type="button" className="btn btn-danger flex-1">Reset Everything</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

/* ==========================================================================
   Language Settings
   ============================================================================ */

const LanguageSettings = () => {
  const { language, setLanguage } = useSettingsStore();

  return (
    <div className="space-y-6">
      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">App Language</h3>
        <div className="space-y-2">
          {LANGUAGES.map(lang => (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLanguage(lang.code as any)}
              className={cn(
                'w-full flex items-center gap-4 p-4 rounded-xl text-left border-2 transition-all',
                language === lang.code
                  ? 'border-accent-water bg-accent-water/10'
                  : 'border-glass-border hover:border-accent-water/50 hover:bg-glass-bg'
              )}
            >
              <span className="text-2xl">{lang.flag}</span>
              <div className="flex-1">
                <p className="font-semibold text-primary glass-text-wrapper">{lang.label}</p>
                <p className="text-sm text-muted glass-text-wrapper">{lang.nativeLabel}</p>
              </div>
              {language === lang.code && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-water"><polyline points="20 6 9 17 4 12"/></svg>}
            </button>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Regional Settings</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Date Format</label>
            <Select value="DD/MM/YYYY" onChange={() => {}} options={[{value: 'DD/MM/YYYY', label: 'DD/MM/YYYY'}, {value: 'MM/DD/YYYY', label: 'MM/DD/YYYY'}, {value: 'YYYY-MM-DD', label: 'YYYY-MM-DD'}]} size="md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Time Format</label>
            <Select value="24h" onChange={() => {}} options={[{value: '24h', label: '24 Hour'}, {value: '12h', label: '12 Hour'}]} size="md" />
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

export default SettingsSection;
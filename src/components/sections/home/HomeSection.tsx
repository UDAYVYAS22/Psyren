/* ==========================================================================
   Home Section (Today Dashboard)
   ============================================================================ */

import { useTranslation } from 'react-i18next';
import { cn } from '../../../utils/cn';
import { Sun, Moon, Star, Droplet, Flame, Target, Trophy, Sparkles } from 'lucide-react';
import { GlassCard } from '../../ui/GlassCard';
import { ProgressRing } from '../../ui/ProgressRing';
import { BigButton } from '../../ui/BigButton';
import { Badge } from '../../ui/Badge';
import { useFoodStore } from '../../../stores/useFoodStore';
import { useWaterStore } from '../../../stores/useWaterStore';
import { useWorkoutStore } from '../../../stores/useWorkoutStore';
import { useProfileStore } from '../../../stores/useProfileStore';
import { DAILY_TIPS } from '../../../data/constants';
import { formatDate } from '../../../utils/date';
import { Motion, AnimatePresence } from 'framer-motion';
import { Confetti } from 'canvas-confetti';

interface HomeSectionProps {
  className?: string;
}

export const HomeSection = ({ className }: HomeSectionProps) => {
  const { t } = useTranslation();
  const { profile } = useProfileStore();
  const { dailyWaterSummary } = useWaterStore();
  const { dailyNutritionSummary } = useFoodStore();
  const { selectActiveSection } = useUIStore();
  const { totalWorkoutsToday } = useWorkoutStore();

  // Calculate progress
  const calorieProgress = dailyNutritionSummary.calorieGoal > 0
    ? Math.min(100, Math.round((dailyNutritionSummary.calories / dailyNutritionSummary.calorieGoal) * 100))
    : 0;

  const waterProgress = dailyWaterSummary.goalMl > 0
    ? Math.min(100, Math.round((dailyWaterSummary.totalMl / dailyWaterSummary.goalMl) * 100))
    : 0;

  const workoutProgress = Math.min(100, Math.round((totalWorkoutsToday / 1) * 100)); // Assuming 1 workout per day goal

  // Time-based greeting
  const hour = new Date().getHours();
  let greeting = '';
  let greetingIcon = Sun;

  if (hour < 6) {
    greeting = 'Good night';
    greetingIcon = Moon;
  } else if (hour < 12) {
    greeting = 'Good morning';
    greetingIcon = Sun;
  } else if (hour < 17) {
    greeting = 'Good afternoon';
    greetingIcon = Sun;
  } else {
    greeting = 'Good evening';
    greetingIcon = Moon;
  }

  const userName = profile?.name || 'there';
  const today = formatDate(new Date(), 'en', 'full');

  // Daily tip (rotate based on day of year)
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  const dailyTip = DAILY_TIPS[dayOfYear % DAILY_TIPS.length];

  // Streak calculation (simplified)
  const streak = 7; // Would come from progress store

  // Next action logic
  const nextActions = [];
  if (waterProgress < 100) nextActions.push({ type: 'water', priority: 100 - waterProgress, label: t('home.drinkWater'), icon: Droplet });
  if (calorieProgress < 100) nextActions.push({ type: 'food', priority: 100 - calorieProgress, label: t('home.logMeal'), icon: Flame });
  if (totalWorkoutsToday === 0) nextActions.push({ type: 'workout', priority: 50, label: t('home.doWorkout'), icon: Target });

  nextActions.sort((a, b) => b.priority - a.priority);
  const nextAction = nextActions[0];

  return (
    <div className="space-y-6">
      {/* Greeting Card */}
      <div className="relative overflow-hidden glass-card p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted glass-text-wrapper">
              {t('home.goodMorning')} {userName} 👋
            </p>
            <h1 className="text-3xl font-bold text-primary mt-1 glass-text-wrapper">
              {t('home.welcomeToPsyren')}
            </h1>
            <p className="text-muted mt-1 glass-text-wrapper">{today}</p>
          </div>
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-water to-accent-workout flex items-center justify-center">
              <span className="text-3xl">🌟</span>
            </div>
            <Badge variant="success" className="absolute -top-2 -right-2" dot>
              {streak} {t('home.dayStreak')}
            </Badge>
          </div>
        </div>
      </div>

      {/* Progress Rings */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard className="p-6 text-center">
          <ProgressRing
            progress={calorieProgress}
            size={100}
            strokeWidth={10}
            color="calories"
            showPercentage
            label={t('home.calories')}
          />
          <p className="mt-3 text-sm text-muted glass-text-wrapper">
            {dailyNutritionSummary.calories.toLocaleString()} / {dailyNutritionSummary.calorieGoal.toLocaleString()} kcal
          </p>
          <p className="text-xs text-muted glass-text-wrapper mt-1">
            {dailyNutritionSummary.remainingCalories > 0
              ? t('home.remainingCalories', { calories: dailyNutritionSummary.remainingCalories })
              : t('home.calorieGoalExceeded')}
          </p>
        </GlassCard>

        <GlassCard className="p-6 text-center">
          <ProgressRing
            progress={waterProgress}
            size={100}
            strokeWidth={10}
            color="water"
            showPercentage
            label={t('home.water')}
          />
          <p className="mt-3 text-sm text-muted glass-text-wrapper">
            {dailyWaterSummary.totalMl} / {dailyWaterSummary.goalMl} ml
          </p>
          <p className="text-xs text-muted glass-text-wrapper mt-1">
            {waterProgress >= 100
              ? t('home.waterGoalMet')
              : t('home.glassesToGo', { glasses: Math.ceil((dailyWaterSummary.goalMl - dailyWaterSummary.totalMl) / 250) })}
          </p>
        </GlassCard>

        <GlassCard className="p-6 text-center">
          <ProgressRing
            progress={workoutProgress}
            size={100}
            strokeWidth={10}
            color="workout"
            showPercentage
            label={t('home.workout')}
          />
          <p className="mt-3 text-sm text-muted glass-text-wrapper">
            {totalWorkoutsToday} / 1 {t('home.sessionsToday')}
          </p>
          <p className="text-xs text-muted glass-text-wrapper mt-1">
            {totalWorkoutsToday > 0
              ? t('home.workoutComplete')
              : t('home.noWorkoutYet')}
          </p>
        </GlassCard>
      </div>

      {/* Next Action Card */}
      {nextAction && (
        <GlassCard className="p-4 border-l-4 border-accent-water">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent-water/20 flex items-center justify-center">
              <nextAction.icon className="w-6 h-6 text-accent-water" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted glass-text-wrapper">{t('home.nextUp')}</p>
              <p className="font-semibold text-primary glass-text-wrapper">{nextAction.label}</p>
            </div>
            <BigButton
              size="sm"
              onClick={() => {
                if (nextAction.type === 'water') selectActiveSection('water');
                else if (nextAction.type === 'food') selectActiveSection('food');
                else selectActiveSection('workout');
              }}
              variant="primary"
            >
              {t('common.go')}
            </BigButton>
          </div>
        </GlassCard>
      )}

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <QuickActionCard
          icon={Droplet}
          label={t('home.addWater')}
          onClick={() => selectActiveSection('water')}
          color="water"
        />
        <QuickActionCard
          icon={Flame}
          label={t('home.logMeal')}
          onClick={() => selectActiveSection('food')}
          color="calories"
        />
        <QuickActionCard
          icon={Target}
          label={t('home.startWorkout')}
          onClick={() => selectActiveSection('workout')}
          color="workout"
        />
        <QuickActionCard
          icon={Trophy}
          label={t('home.viewProgress')}
          onClick={() => selectActiveSection('progress')}
          color="success"
        />
      </div>

      {/* Daily Tip */}
      <GlassCard className="p-4 border-l-4 border-accent-calories">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent-calories/20 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-5 h-5 text-accent-calories" />
          </div>
          <div>
            <p className="font-medium text-primary glass-text-wrapper">{t('home.tipOfTheDay')}</p>
            <p className="text-sm text-muted mt-1 glass-text-wrapper">{dailyTip}</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

/* ==========================================================================
   Quick Action Card
   ============================================================================ */

interface QuickActionCardProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  color: 'water' | 'calories' | 'workout' | 'success';
}

const colorMap = {
  water: 'bg-accent-water/20 text-accent-water border-accent-water/30',
  calories: 'bg-accent-calories/20 text-accent-calories border-accent-calories/30',
  workout: 'bg-accent-workout/20 text-accent-workout border-accent-workout/30',
  success: 'bg-accent-success/20 text-accent-success border-accent-success/30',
};

const QuickActionCard = ({
  icon,
  label,
  onClick,
  color,
}: QuickActionCardProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'quick-action-card glass-card p-4 text-center transition-all duration-200',
        'hover:scale-[1.02] hover:shadow-lg',
        'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
        colorMap[color]
      )}
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" aria-hidden="true">
        {icon}
      </div>
      <p className="font-medium text-sm glass-text-wrapper">{label}</p>
    </button>
  );
};

export default HomeSection;
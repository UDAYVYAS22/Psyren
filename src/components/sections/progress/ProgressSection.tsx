/* ==========================================================================
   Progress Section
   ============================================================================ */

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../../utils/cn';
import { TrendingUp, TrendingDown, Minus, Target, Flag, Award, Calendar, BarChart2, LineChart, Scale, Heart, Sparkles } from 'lucide-react';
import { useProgressStore } from '../../../stores/useProgressStore';
import { useProfileStore } from '../../../stores/useProfileStore';
import { GlassCard } from '../../ui/GlassCard';
import { ProgressRing } from '../../ui/ProgressRing';
import { BigButton } from '../../ui/BigButton';
import { Badge } from '../../ui/Badge';
import { Modal } from '../../ui/Modal';
import { Chip } from '../../ui/Chip';
import { Input } from '../../ui/Input';
import { BADGES } from '../../../data/badges';

// Badge SVG Icons
const BadgeIcons = {
  flame: (
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2.01-1.01-2.5A2.5 2.5 0 0 1 11 7c0-1.38.5-2.01 1.01-2.5A2.5 2.5 0 0 1 11 2c0 1.38-.5 2.01 1.01-2.5A2.5 2.5 0 0 1 11 7c0 1.38-.5 2.01 1.01-2.5A2.5 2.5 0 0 1 11 12c0 1.38-.5 2.01 1.01-2.5A2.5 2.5 0 0 1 11 17c0 1.38-.5 2.01 1.01-2.5A2.5 2.5 0 0 1 11 12c0-1.38-.5-2.01 1.01-2.5A2.5 2.5 0 0 1 11 7"/>
  ),
  trophy: (
    <>
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
      <path d="M4 22h16"/>
      <path d="M10 14.66V17c0 .55-.45 1-1 1H9c-.55 0-1-.45-1-1v-2.34"/>
      <path d="M14 14.66V17c0 .55-.45 1-1 1h-1c-.55 0-1-.45-1-1v-2.34"/>
      <path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8"/>
    </>
  ),
};

interface ProgressSectionProps {
  className?: string;
}

export const ProgressSection = ({ className }: ProgressSectionProps) => {
  const { t } = useTranslation();
  const { profile, dailyCalorieGoal } = useProfileStore();
  const {
    weightLogs,
    streaks,
    badges,
    unlockedBadgeIds,
    addWeightLog,
    getLatestWeight,
    getWeightTrend,
    calculateBMI,
    getWeeklyChartData,
    getMonthlyChartData,
    getProgressSummary,
    unlockBadge,
  } = useProgressStore();

  const [showWeightModal, setShowWeightModal] = useState(false);
  const [newWeight, setNewWeight] = useState('');
  const [showBMI, setShowBMI] = useState(false);
  const [chartPeriod, setChartPeriod] = useState<'week' | 'month' | 'year'>('month');
  const [showBadges, setShowBadges] = useState(false);

  const latestWeight = getLatestWeight();
  const currentWeight = latestWeight?.weight || profile?.weight || 0;
  const startWeight = profile?.weight || 0;
  const targetWeight = profile?.targetWeight || 0;
  const weightTrend = getWeightTrend(30);
  const bmi = currentWeight && profile?.height ? useProgressStore.getState().calculateBMI(currentWeight, profile.height) : null;
  const weeklyData = useProgressStore.getState().getWeeklyChartData(12);
  const monthlyData = useProgressStore.getState().getMonthlyChartData(6);
  const weightChange = currentWeight - startWeight;
  const weightChangePercent = startWeight > 0 ? ((weightChange / startWeight) * 100) : 0;

  const handleAddWeight = () => {
    const weight = parseFloat(newWeight);
    if (weight > 0 && weight <= 300) {
      useProgressStore.getState().addWeightLog({
        weight,
        date: new Date().toISOString().split('T')[0],
        loggedAt: new Date().toISOString(),
      });
      setNewWeight('');
      setShowWeightModal(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-primary glass-text-wrapper">Progress</h2>
          <p className="text-muted glass-text-wrapper">Track your journey</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => setShowWeightModal(true)} className="btn btn-primary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Weight
          </button>
          <button type="button" onClick={() => setShowBadges(true)} className="btn btn-secondary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            Badges
          </button>
        </div>
      </div>

      {/* Current Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="p-5 text-center">
          <div className="text-3xl font-bold font-mono text-primary glass-text-wrapper mb-1">
            {currentWeight.toFixed(1)} kg
          </div>
          <p className="text-sm text-muted glass-text-wrapper">Current Weight</p>
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className={cn(
              'text-sm font-medium',
              weightTrend === 'up' ? 'text-accent-alert' : weightTrend === 'down' ? 'text-accent-success' : 'text-muted'
            )}>
              {weightTrend === 'up' && <> <TrendingUp className="w-4 h-4 mr-1" /> Gaining </>}
              {weightTrend === 'down' && <> <TrendingDown className="w-4 h-4 mr-1" /> Losing </>}
              {weightTrend !== 'up' && weightTrend !== 'down' && <> <Minus className="w-4 h-4 mr-1" /> Stable </>}
            </span>
          </div>
        </GlassCard>

        <GlassCard className="p-5 text-center">
          <div className="text-3xl font-bold font-mono text-primary glass-text-wrapper mb-1">
            {weightChange >= 0 ? '+' : ''}{weightChange.toFixed(1)} kg
          </div>
          <p className="text-sm text-muted glass-text-wrapper">Weight Change</p>
          <p className="text-xs text-muted glass-text-wrapper mt-1">
            {weightChangePercent >= 0 ? '+' : ''}{weightChangePercent.toFixed(1)}% from start
          </p>
        </GlassCard>

        <GlassCard className="p-5 text-center">
          <div className="text-3xl font-bold font-mono text-primary glass-text-wrapper mb-1">
            {bmi?.bmi.toFixed(1) || '--'}
          </div>
          <p className="text-sm text-muted glass-text-wrapper">BMI</p>
          <p className="text-xs text-muted glass-text-wrapper mt-1 capitalize">
            {bmi?.label || '--'}
          </p>
        </GlassCard>

        <GlassCard className="p-5 text-center">
          <div className="text-3xl font-bold font-mono text-primary glass-text-wrapper mb-1">
            {targetWeight || '--'}
          </div>
          <p className="text-sm text-muted glass-text-wrapper">Target Weight</p>
          <p className="text-xs text-muted glass-text-wrapper mt-1">
            {targetWeight && currentWeight ? Math.abs(currentWeight - targetWeight).toFixed(1) : '--'} kg to go
          </p>
        </GlassCard>
      </div>

      {/* Weight Trend Chart */}
      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-primary glass-text-wrapper">Weight Trend</h3>
          <div className="flex gap-2">
            {['week', 'month', 'year'].map(period => (
              <button
                key={period}
                type="button"
                onClick={() => setChartPeriod(period as 'week' | 'month' | 'year')}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                  chartPeriod === period
                    ? 'bg-accent-water/20 text-accent-water'
                    : 'text-muted hover:text-primary'
                )}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="h-64 flex items-end justify-around px-4">
          {chartPeriod === 'week' ? weeklyData.slice(-7).map((week, i) => (
            <div key={week.weekStart} className="flex-1 flex flex-col items-center">
              <div className="flex-1 w-full bg-accent-water/20 rounded-t transition-all hover:bg-accent-water/40" style={{ height: `${Math.max(10, (week.weight || 0) / 100 * 100)}%` }} />
              <span className="text-xs text-muted mt-2">{new Date(week.weekStart).toLocaleDateString('en-US', { weekday: 'short' })}</span>
            </div>
          )) : monthlyData.map(month => (
            <div key={month.month} className="flex-1 flex flex-col items-center">
              <div className="flex-1 w-full bg-accent-water/20 rounded-t transition-all hover:bg-accent-water/40" style={{ height: `${Math.max(10, (month.weightEnd || 0) / 100 * 100)}%` }} />
              <span className="text-xs text-muted mt-2">{month.month.slice(5)}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* BMI Card */}
      {bmi && (
        <GlassCard className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-primary glass-text-wrapper">BMI Calculator</h3>
            <Badge variant={bmi.category === 'normal' ? 'success' : bmi.category === 'overweight' ? 'warning' : bmi.category === 'obese' ? 'alert' : 'info'} size="sm">
              {bmi.label}
            </Badge>
          </div>
          <ProgressRing progress={Math.min(100, (bmi.bmi / 40) * 100)} size={100} strokeWidth={12} color="workout" showPercentage label="BMI" />
          <p className="mt-3 text-center text-muted glass-text-wrapper">
            BMI: {bmi.bmi.toFixed(1)} • Healthy range: {bmi.healthyRange.min}-{bmi.healthyRange.max} kg
          </p>
        </GlassCard>
      )}

      {/* Streaks */}
      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Streaks</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {['water', 'calories', 'workout', 'sleep'].map(type => {
            const streak = useProgressStore.getState().streaks.find(s => s.type === type);
            return (
              <div key={type} className="glass-card p-4 text-center">
                <div className="text-2xl font-bold font-mono text-primary glass-text-wrapper">
                  {streak?.current || 0}
                </div>
                <p className="text-sm text-muted glass-text-wrapper capitalize">{type}</p>
                <p className="text-xs text-muted glass-text-wrapper">Best: {streak?.longest || 0}</p>
              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* Badges */}
      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-primary glass-text-wrapper">Badges</h3>
          <button type="button" onClick={() => setShowBadges(!showBadges)} className="text-sm text-accent-water hover:underline">
            {showBadges ? 'Show less' : `View all (${unlockedBadgeIds.length}/${BADGES.length})`}
          </button>
        </div>

        <div className={cn('flex flex-wrap gap-3', showBadges ? '' : 'max-h-24 overflow-hidden')}>
          {BADGES.slice(0, showBadges ? undefined : 6).map(badge => {
            const unlocked = unlockedBadgeIds.includes(badge.id);
            return (
              <motion.div
                key={badge.id}
                className={cn(
                  'badge-item flex flex-col items-center gap-2 p-3 rounded-xl transition-all',
                  'bg-glass-bg border border-glass-border',
                  unlocked ? 'opacity-100' : 'opacity-50 grayscale'
                )}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 }}
              >
                <div className={cn(
                  'w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-2',
                  unlocked ? 'bg-accent-water/20 text-accent-water' : 'bg-glass-bg text-muted'
                )} aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    {badge.icon === 'flame' && BadgeIcons.flame}
                    {badge.icon === 'trophy' && BadgeIcons.trophy}
                  </svg>
                </div>
                <span className="text-xs font-medium text-center glass-text-wrapper truncate w-full">{badge.name}</span>
                {unlocked && <span className="text-accent-success">✓</span>}
              </motion.div>
            );
          })}
        </div>

        {showBadges && unlockedBadgeIds.length < BADGES.length && (
          <button type="button" onClick={() => setShowBadges(false)} className="w-full btn btn-secondary mt-4">
            Show less
          </button>
        )}
      </GlassCard>
    </div>
  );
};

export default ProgressSection;
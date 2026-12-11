/* ==========================================================================
   Sleep Section
   ============================================================================ */

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../../utils/cn';
import { Moon, Sun, Plus, TrendingUp, TrendingDown, Target, Clock, Bed, Coffee, Zap } from 'lucide-react';
import { useSleepStore } from '../../../stores/useSleepStore';
import { useProfileStore } from '../../../stores/useProfileStore';
import { GlassCard } from '../../ui/GlassCard';
import { ProgressRing } from '../../ui/ProgressRing';
import { BigButton } from '../../ui/BigButton';
import { Badge } from '../../ui/Badge';
import { Modal } from '../../ui/Modal';
import { SLEEP_QUALITY } from '../../../data/constants';

interface SleepSectionProps {
  className?: string;
}

export const SleepSection = ({ className }: SleepSectionProps) => {
  const { t } = useTranslation();
  const { profile, sleepGoalHours } = useProfileStore();
  const { logs, goalHours, addLog, getLogsByDateRange } = useSleepStore();

  const [showLogModal, setShowLogModal] = useState(false);
  const [bedtime, setBedtime] = useState('22:30');
  const [wakeTime, setWakeTime] = useState('06:30');
  const [quality, setQuality] = useState<'poor' | 'okay' | 'good'>('good');
  const [notes, setNotes] = useState('');

  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  const lastNightLog = useSleepStore.getState().logs.find(l => l.date === yesterday);
  const weekLogs = getLogsByDateRange(
    new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0],
    today
  );

  const avgSleep = weekLogs.length > 0
    ? weekLogs.reduce((sum, log) => sum + log.durationMinutes, 0) / weekLogs.length / 60
    : 0;

  const avgQuality = weekLogs.length > 0
    ? weekLogs.filter(l => l.quality === 'good').length / weekLogs.length * 100
    : 0;

  const handleLogSleep = () => {
    const bedtimeDate = new Date(`${yesterday}T${bedtime}`);
    const wakeDate = new Date(`${today}T${wakeTime}`);
    if (wakeDate <= bedtimeDate) wakeDate.setDate(wakeDate.getDate() + 1);
    const durationMinutes = Math.round((wakeDate.getTime() - bedtimeDate.getTime()) / 60000);

    useSleepStore.getState().addLog({
      date: yesterday,
      bedtime,
      wakeTime,
      durationMinutes,
      quality,
      notes,
    });
    setShowLogModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-primary glass-text-wrapper">Sleep</h2>
          <p className="text-muted glass-text-wrapper">Track your rest and recovery</p>
        </div>
        <button type="button" onClick={() => setShowLogModal(true)} className="btn btn-primary">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Log Sleep
        </button>
      </div>

      {/* Last Night Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <GlassCard className="p-5 text-center">
          <div className="text-3xl font-bold font-mono text-primary glass-text-wrapper mb-1">
            {lastNightLog ? (lastNightLog.durationMinutes / 60).toFixed(1) : '--'}h
          </div>
          <p className="text-sm text-muted glass-text-wrapper">Last Night</p>
          <div className="mt-2 flex items-center justify-center gap-2">
            {lastNightLog && SLEEP_QUALITY.map(q => (
              <button
                key={q.value}
                type="button"
                className={cn(
                  'px-2 py-1 rounded-lg text-xs font-medium transition-colors',
                  quality === q.value ? `bg-${q.color}/20 text-${q.color}` : 'text-muted hover:text-primary'
                )}
              >
                {q.emoji}
              </button>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-5 text-center">
          <div className="text-3xl font-bold font-mono text-primary glass-text-wrapper mb-1">
            {avgSleep.toFixed(1)}h
          </div>
          <p className="text-sm text-muted glass-text-wrapper">Avg This Week</p>
          <ProgressRing progress={Math.min(100, (avgSleep / goalHours) * 100)} size={60} strokeWidth={6} color="water" showPercentage />
        </GlassCard>

        <GlassCard className="p-5 text-center">
          <div className="text-3xl font-bold font-mono text-primary glass-text-wrapper mb-1">
            {Math.round(avgQuality)}%
          </div>
          <p className="text-sm text-muted glass-text-wrapper">Quality Score</p>
          <div className="mt-2 flex items-center justify-center gap-1">
            {SLEEP_QUALITY.map(q => (
              <span key={q.value} className={cn('px-2 py-0.5 rounded-full text-xs font-medium', qualityPercent(q.value) > 50 ? `bg-${q.color}/20 text-${q.color}` : 'text-muted')}>
                {q.emoji} {Math.round(qualityPercent(q.value))}%
              </span>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-5 text-center">
          <div className="text-3xl font-bold font-mono text-primary glass-text-wrapper mb-1">
            {goalHours}h
          </div>
          <p className="text-sm text-muted glass-text-wrapper">Daily Goal</p>
          <ProgressRing progress={Math.min(100, (avgSleep / goalHours) * 100)} size={60} strokeWidth={6} color="water" showPercentage />
        </GlassCard>
      </div>

      {/* Weekly Chart */}
      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Weekly Sleep</h3>
        <div className="h-64 flex items-end justify-around px-4">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
            const dayLog = weekLogs.find(l => new Date(l.date).getDay() === (i + 1) % 7);
            const hours = dayLog ? dayLog.durationMinutes / 60 : 0;
            return (
              <div key={day} className="flex-1 flex flex-col items-center">
                <div className="flex-1 w-10 bg-accent-water/20 rounded-t transition-all hover:bg-accent-water/40" style={{ height: `${Math.min(100, (hours / goalHours) * 100)}%` }} />
                <span className="text-xs text-muted mt-2">{day}</span>
                <span className="text-xs font-mono text-primary mt-1">{hours.toFixed(1)}h</span>
              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* Sleep Quality Distribution */}
      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Quality This Week</h3>
        <div className="grid grid-cols-3 gap-4">
          {SLEEP_QUALITY.map(q => {
            const count = weekLogs.filter(l => l.quality === q.value).length;
            const percent = weekLogs.length > 0 ? (count / weekLogs.length * 100) : 0;
            return (
              <GlassCard key={q.value} className="p-4 text-center">
                <div className="text-3xl mb-2">{q.emoji}</div>
                <div className="font-semibold text-primary glass-text-wrapper capitalize">{q.label}</div>
                <div className="text-2xl font-bold font-mono text-primary glass-text-wrapper">{count}</div>
                <div className="text-sm text-muted glass-text-wrapper">{percent.toFixed(0)}%</div>
                <div className="h-2 bg-glass-bg rounded-full overflow-hidden mt-2">
                  <div className="h-full rounded-full" style={{ backgroundColor: q.color, width: `${percent}%` }} />
                </div>
              </GlassCard>
            );
          })}
        </div>
      </GlassCard>

      {/* Log Sleep Modal */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="glass-card max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-glass-border sticky top-0 bg-glass-bg/95 backdrop-blur z-10">
              <h3 className="font-semibold text-primary glass-text-wrapper">Log Sleep</h3>
              <button type="button" onClick={() => setShowLogModal(false)} className="p-2 rounded-lg text-muted hover:text-primary hover:bg-glass-bg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Bedtime</label>
                <input type="time" value={bedtime} onChange={e => setBedtime(e.target.value)} className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Wake Time</label>
                <input type="time" value={wakeTime} onChange={e => setWakeTime(e.target.value)} className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Quality</label>
                <div className="flex gap-2">
                  {SLEEP_QUALITY.map(q => (
                    <button
                      key={q.value}
                      type="button"
                      onClick={() => setQuality(q.value)}
                      className={cn(
                        'flex-1 flex flex-col items-center gap-2 p-3 rounded-xl transition-all',
                        'border-2',
                        quality === q.value
                          ? `border-${q.color} bg-${q.color}/10 text-${q.color}`
                          : 'border-glass-border text-muted hover:border-accent-water/50'
                      )}
                    >
                      <span className="text-2xl">{q.emoji}</span>
                      <span className="font-medium capitalize glass-text-wrapper">{q.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Notes (optional)</label>
                <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} className="input" placeholder="How did you sleep?" />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setShowLogModal(false)} className="btn btn-secondary flex-1">Cancel</button>
                <button type="button" onClick={handleLogSleep} className="btn btn-primary flex-1">Save Sleep Log</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function qualityPercent(value: string) {
  // This would need access to weekLogs - simplified for now
  return 0;
}

export default SleepSection;
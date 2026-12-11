/* ==========================================================================
   Mood Section
   ============================================================================ */

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../../utils/cn';
import { Smile, Plus, Heart, BarChart2, Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import { useMoodStore } from '../../../stores/useMoodStore';
import { GlassCard } from '../../ui/GlassCard';
import { ProgressRing } from '../../ui/ProgressRing';
import { BigButton } from '../../ui/BigButton';
import { Badge } from '../../ui/Badge';
import { Modal } from '../../ui/Modal';
import { MOOD_VALUES } from '../../../data/constants';

interface MoodSectionProps {
  className?: string;
}

export const MoodSection = ({ className }: MoodSectionProps) => {
  const { t } = useTranslation();
  const { logs, addLog, getLogByDate, getLogsByDateRange } = useMoodStore();

  const [showLogModal, setShowLogModal] = useState(false);
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [notes, setNotes] = useState('');

  const today = new Date().toISOString().split('T')[0];
  const todayLog = getLogByDate(today);
  const weekLogs = getLogsByDateRange(
    new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0],
    today
  );

  const avgMood = weekLogs.length > 0
    ? weekLogs.reduce((sum, log) => sum + log.value, 0) / weekLogs.length
    : 0;

  const moodTrend = weekLogs.length > 3 ? (() => {
    const sorted = [...weekLogs].sort((a, b) => a.date.localeCompare(b.date));
    const mid = Math.floor(sorted.length / 2);
    const first = sorted.slice(0, mid).reduce((s, l) => s + l.value, 0) / mid;
    const second = sorted.slice(mid).reduce((s, l) => s + l.value, 0) / (sorted.length - mid);
    return second > first ? 'up' : second < first ? 'down' : 'stable';
  })() : 'stable';

  const handleLogMood = () => {
    if (selectedMood) {
      useMoodStore.getState().addLog({
        date: today,
        value: selectedMood,
        notes,
      });
      setShowLogModal(false);
      setSelectedMood(null);
      setNotes('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-primary glass-text-wrapper">Mood</h2>
          <p className="text-muted glass-text-wrapper">Track your emotional wellbeing</p>
        </div>
        <button type="button" onClick={() => { setSelectedMood(null); setNotes(''); setShowLogModal(true); }} className="btn btn-primary">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Log Mood
        </button>
      </div>

      {/* Today's Mood */}
      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-primary glass-text-wrapper">How are you feeling today?</h2>
            <p className="text-muted glass-text-wrapper">Tap a face to log your mood</p>
          </div>
          {todayLog && (
            <Badge variant="success" size="sm" dot>Logged</Badge>
          )}
        </div>

        <div className="flex justify-center gap-3">
          {MOOD_VALUES.map(mood => (
            <button
              key={mood.value}
              type="button"
              onClick={() => setSelectedMood(mood.value)}
              className={cn(
                'mood-button flex flex-col items-center gap-2 p-4 rounded-2xl transition-all',
                'border-2',
                selectedMood === mood.value
                  ? 'border-accent-water bg-accent-water/10 ring-2 ring-accent-water/20'
                  : 'border-glass-border hover:border-accent-water/50 bg-glass-bg'
              )}
            >
              <span className="text-4xl">{mood.emoji}</span>
              <span className="font-medium text-primary glass-text-wrapper">{mood.label}</span>
            </button>
          ))}
        </div>

        {selectedMood !== null && (
          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Notes (optional)</label>
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                rows={3}
                className="input"
                placeholder="What's on your mind?"
              />
            </div>
            <button type="button" onClick={handleLogMood} className="btn btn-primary w-full py-3">
              Save Mood
            </button>
          </div>
        )}
      </GlassCard>

      {/* Weekly Mood Chart */}
      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Weekly Mood</h3>
        <div className="h-64 flex items-end justify-around px-4">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
            const dayLog = weekLogs.find(l => new Date(l.date).getDay() === (i + 1) % 7);
            const mood = dayLog?.value || 3;
            return (
              <div key={day} className="flex-1 flex flex-col items-center">
                <div className="flex-1 w-10 bg-accent-water/20 rounded-t transition-all hover:bg-accent-water/40" style={{ height: `${(mood / 5) * 100}%` }} />
                <span className="text-xs text-muted mt-2">{day}</span>
                <span className="text-2xl mt-1">{MOOD_VALUES.find(m => m.value === mood)?.emoji}</span>
              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* Mood Distribution */}
      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">This Week</h3>
        <div className="grid grid-cols-5 gap-3">
          {MOOD_VALUES.map(mood => {
            const count = weekLogs.filter(l => l.value === mood.value).length;
            const percent = weekLogs.length > 0 ? (count / weekLogs.length * 100) : 0;
            return (
              <GlassCard key={mood.value} className="p-4 text-center">
                <div className="text-3xl mb-1">{mood.emoji}</div>
                <div className="font-semibold text-primary glass-text-wrapper">{mood.label}</div>
                <div className="text-2xl font-bold font-mono text-primary glass-text-wrapper">{count}</div>
                <div className="text-sm text-muted glass-text-wrapper">{percent.toFixed(0)}%</div>
                <div className="h-2 bg-glass-bg rounded-full overflow-hidden mt-2">
                  <div className="h-full rounded-full" style={{ backgroundColor: mood.color, width: `${percent}%` }} />
                </div>
              </GlassCard>
            );
          })}
        </div>
      </GlassCard>

      {/* Mood Trend */}
      <GlassCard className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-primary glass-text-wrapper">Average Mood</h3>
            <p className="text-3xl font-bold font-mono text-primary glass-text-wrapper">{avgMood.toFixed(1)} / 5</p>
          </div>
          <div className="flex items-center gap-2">
            {moodTrend === 'up' && <TrendingUp className="w-6 h-6 text-accent-success" />}
            {moodTrend === 'down' && <TrendingDown className="w-6 h-6 text-accent-alert" />}
            {moodTrend === 'stable' && <Minus className="w-6 h-6 text-muted" />}
            <span className="font-medium capitalize text-primary glass-text-wrapper">{moodTrend}</span>
          </div>
        </div>
      </GlassCard>

      {/* Log Mood Modal */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="glass-card max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-glass-border sticky top-0 bg-glass-bg/95 backdrop-blur z-10">
              <h3 className="font-semibold text-primary glass-text-wrapper">Log Mood</h3>
              <button type="button" onClick={() => { setShowLogModal(false); setSelectedMood(null); setNotes(''); }} className="p-2 rounded-lg text-muted hover:text-primary hover:bg-glass-bg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="flex justify-center gap-3">
                {MOOD_VALUES.map(mood => (
                  <button
                    key={mood.value}
                    type="button"
                    onClick={() => setSelectedMood(mood.value)}
                    className={cn(
                      'mood-button flex flex-col items-center gap-2 p-4 rounded-2xl transition-all',
                      'border-2',
                      selectedMood === mood.value
                        ? 'border-accent-water bg-accent-water/10 ring-2 ring-accent-water/20'
                        : 'border-glass-border hover:border-accent-water/50 bg-glass-bg'
                    )}
                  >
                    <span className="text-4xl">{mood.emoji}</span>
                    <span className="font-medium text-primary glass-text-wrapper">{mood.label}</span>
                  </button>
                ))}
              </div>

              {selectedMood !== null && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Notes (optional)</label>
                    <textarea
                      value={notes}
                      onChange={e => setNotes(e.target.value)}
                      rows={3}
                      className="input"
                      placeholder="What's on your mind?"
                    />
                  </div>
                  <button type="button" onClick={handleLogMood} className="btn btn-primary w-full py-3">
                    Save Mood
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MoodSection;
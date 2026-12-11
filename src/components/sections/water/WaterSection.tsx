/* ==========================================================================
   Water Section
   ============================================================================ */

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../../utils/cn';
import { Droplet, Plus, Minus, Target, CheckCircle, Bell, Clock, Settings } from 'lucide-react';
import { useWaterStore } from '../../../stores/useWaterStore';
import { useProfileStore } from '../../../stores/useProfileStore';
import { GlassCard } from '../../ui/GlassCard';
import { ProgressRing } from '../../ui/ProgressRing';
import { BigButton } from '../../ui/BigButton';
import { Badge } from '../../ui/Badge';
import { Modal } from '../../ui/Modal';
import { WATER_GLASS_SIZES } from '../../../data/constants';

interface WaterSectionProps {
  className?: string;
}

export const WaterSection = ({ className }: WaterSectionProps) => {
  const { t } = useTranslation();
  const { profile, dailyWaterGoal } = useProfileStore();
  const {
    logs,
    goalMl,
    reminders,
    addLog,
    getDailySummary,
    setGoal,
    setReminders,
  } = useWaterStore();

  const [showCustomAmount, setShowCustomAmount] = useState(false);
  const [showReminders, setShowReminders] = useState(false);
  const [customAmount, setCustomAmount] = useState('');
  const [celebrate, setCelebrate] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const dailySummary = getDailySummary(today);
  const waterProgress = dailySummary.percentage;
  const remainingMl = dailySummary.remainingMl;
  const glassesToday = dailySummary.glassesCount;

  const handleAddWater = (amount: number) => {
    useWaterStore.getState().addLog(amount, 'quick-add');
    if (dailySummary.totalMl + amount >= dailySummary.goalMl && !celebrate) {
      setCelebrate(true);
      setTimeout(() => setCelebrate(false), 3000);
    }
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
  };

  const handleCustomAmount = () => {
    const ml = parseInt(customAmount, 10);
    if (ml > 0 && ml <= 5000) {
      handleAddWater(ml);
      setCustomAmount('');
      setShowCustomAmount(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-primary glass-text-wrapper">Hydration</h2>
          <p className="text-muted glass-text-wrapper">{dailySummary.totalMl.toLocaleString()} / {goalMl.toLocaleString()} ml</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="water" size="sm" dot>{waterProgress}%</Badge>
        </div>
      </div>

      {/* Main Water Glass */}
      <div className="relative">
        <div className="relative flex flex-col items-center mb-6">
          <div className="relative w-64 h-96 mx-auto">
            {/* Glass Container */}
            <div className="relative w-full h-full">
              {/* Glass Background */}
              <div className="absolute inset-0 flex items-end justify-center">
                <div className="w-full h-full rounded-xl bg-gradient-to-t from-teal-500/10 via-transparent to-transparent border-2 border-teal-500/30 rounded-b-xl" />
              </div>

              {/* Water Fill Animation */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] rounded-b-xl water-glass-fill"
                style={{
                  background: 'linear-gradient(to top, var(--accent-water), var(--accent-water)/60)',
                  boxShadow: '0 -4px 20px var(--accent-water)/30',
                  height: `${waterProgress}%`,
                  transition: 'height 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}>
                {/* Wave Effect */}
                <div className="absolute top-0 left-0 right-0 h-4 bg-white/20 rounded-t-xl">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-wave" />
                </div>
              </div>

              {/* Glass Rim */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[92%] h-3 border-2 border-teal-500/50 rounded-t-xl" />

              {/* Measurement Marks */}
              <div className="absolute left-0 top-0 bottom-0 w-4 flex flex-col justify-between px-1">
                {[100, 75, 50, 25].map((pct) => (
                  <div
                    key={pct}
                    className="relative h-1/4 flex items-end"
                    style={{ bottom: `${pct}%` }}
                  >
                    <div className="absolute -right-2 w-3 h-px bg-teal-500/50" />
                    <span className="absolute -left-16 text-[10px] text-teal-500/70 font-mono whitespace-nowrap">
                      {Math.round((goalMl * pct) / 100)}ml
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Goal Met Indicator */}
            {waterProgress >= 100 && (
              <motion.div
                initial={{ scale: 0, opacity: 0, rotate: -180 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0, opacity: 0, rotate: 180 }}
                transition={{ type: 'spring', stiffness: 260, damping: 12 }}
                className="absolute top-2 right-2 flex items-center gap-1 px-3 py-1 bg-accent-success text-white rounded-full text-sm font-medium shadow-lg"
              >
                <CheckCircle size={16} />
                <span className="font-medium">Goal Met!</span>
              </motion.div>
            )}
          </div>
        </div>

        {/* Info Panel */}
        <div className="w-full max-w-xs text-center">
          <div className="glass-card p-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-3xl font-bold font-mono text-primary glass-text-wrapper">{dailySummary.totalMl.toLocaleString()}</p>
                <p className="text-xs text-muted glass-text-wrapper">Current</p>
              </div>
              <div>
                <p className="text-3xl font-bold font-mono text-primary glass-text-wrapper">{goalMl.toLocaleString()}</p>
                <p className="text-xs text-muted glass-text-wrapper">Goal</p>
              </div>
              <div>
                <p className="text-3xl font-bold font-mono text-primary glass-text-wrapper">{waterProgress}%</p>
                <p className="text-xs text-muted glass-text-wrapper">Complete</p>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-glass-border">
              <p className="text-sm text-muted glass-text-wrapper">
                {waterProgress >= 100
                  ? '🎉 Goal achieved! Great job!'
                  : `${Math.ceil((goalMl - dailySummary.totalMl) / 250)} more glasses to go`}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Add Controls */}
        <div className="w-full max-w-xs">
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-primary mb-3 glass-text-wrapper">Quick Add</h3>
            
            <div className="grid grid-cols-3 gap-2 mb-3">
              {WATER_GLASS_SIZES.slice(0, 3).map((size) => (
                <button
                  key={size.id}
                  type="button"
                  onClick={() => handleAddWater(size.ml)}
                  className="btn btn-secondary py-2 px-3 text-sm min-h-[44px]"
                >
                  {size.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleAddWater(250)}
              className="btn btn-primary w-full py-3"
            >
              <Droplet size={18} className="mr-2" />
              Add Glass (250ml)
            </button>

            <button
              type="button"
              onClick={() => handleAddWater(500)}
              className="btn btn-secondary w-full py-2 mt-2"
            >
              Add Bottle (500ml)
            </button>
          </div>
        </div>

        {/* Custom Amount */}
        <div className="w-full max-w-xs">
          <div className="glass-card p-4">
            <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Custom Amount (ml)</label>
            <form onSubmit={(e) => { e.preventDefault(); handleCustomAmount(); }} className="flex gap-2">
              <input
                type="number"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                placeholder="e.g., 300"
                className="input flex-1 text-center min-h-[48px]"
                min="1"
                max="5000"
                aria-label="Water amount in milliliters"
              />
              <button
                type="submit"
                className="btn btn-primary px-4 min-w-[80px]"
                disabled={!customAmount || parseInt(customAmount) <= 0}
              >
                Add
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterSection;
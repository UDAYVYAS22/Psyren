/* ==========================================================================
   WaterGlass Component
   ============================================================================ */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import { Droplet, CheckCircle, Target } from 'lucide-react';

interface WaterGlassProps {
  progress: number; // 0-100
  currentMl: number;
  goalMl: number;
  onAddWater?: (amount: number) => void;
  glassSize?: number; // ml per glass
  showControls?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animate?: boolean;
  className?: string;
}

const sizeMap = {
  sm: { width: 80, height: 120, fontSize: 'text-2xl' },
  md: { width: 120, height: 180, fontSize: 'text-3xl' },
  lg: { width: 160, height: 240, fontSize: 'text-4xl' },
  xl: { width: 200, height: 300, fontSize: 'text-5xl' },
};

const quickAddSizes = [100, 200, 250, 350, 500];

export const WaterGlass = ({
  progress,
  currentMl,
  goalMl,
  onAddWater,
  glassSize = 250,
  showControls = true,
  size = 'lg',
  animate = true,
  className,
}: WaterGlassProps) => {
  const [displayProgress, setDisplayProgress] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const glassRef = useRef<HTMLDivElement>(null);
  const { width, height, fontSize } = sizeMap[size];

  // Animate progress on mount/change
  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => {
        setDisplayProgress(Math.min(progress, 100));
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setDisplayProgress(Math.min(progress, 100));
    }
  }, [progress, animate]);

  // Celebration animation
  useEffect(() => {
    if (progress >= 100 && !celebrate) {
      setCelebrate(true);
      const timer = setTimeout(() => setCelebrate(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [progress, celebrate]);

  const handleAddWater = (amount: number) => {
    onAddWater?.(amount);
    // Haptic feedback
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
  };

  const remainingMl = Math.max(0, goalMl - currentMl);
  const remainingGlasses = Math.ceil(remainingMl / glassSize);
  const isGoalMet = progress >= 100;

  return (
    <div className={cn('relative flex flex-col items-center', className)}>
      {/* Main Glass */}
      <motion.div
        ref={glassRef}
        className="relative flex flex-col items-center"
        style={{ width, height }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Glass Container */}
        <div className="relative w-full h-full">
          {/* Glass Background */}
          <div className="absolute inset-0 flex items-end justify-center">
            <div className="w-full h-full rounded-xl bg-gradient-to-t from-teal-500/10 via-transparent to-transparent border-2 border-teal-500/30 rounded-b-xl" />
          </div>

          {/* Water Fill Animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={displayProgress}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] rounded-b-xl water-glass-fill"
              style={{
                background: 'linear-gradient(to top, var(--accent-water), var(--accent-water)/60)',
                boxShadow: '0 -4px 20px var(--accent-water)/30',
              }}
              initial={{ clipPath: 'inset(100% 0 0 0)', opacity: 0 }}
              animate={{ clipPath: `inset(${100 - displayProgress}% 0 0 0)`, opacity: 1 }}
              exit={{ clipPath: 'inset(100% 0 0 0)', opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
            >
              {/* Wave Effect */}
              <div className="absolute top-0 left-0 right-0 h-4 bg-white/20 rounded-t-xl">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-wave" />
              </div>
            </motion.div>
          </AnimatePresence>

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
        <AnimatePresence>
          {isGoalMet && (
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
        </AnimatePresence>

        {/* Celebration Particles */}
        <AnimatePresence>
          {celebrate && (
            <ConfettiBurst containerRef={glassRef} />
          )}
        </AnimatePresence>
      </motion.div>

      {/* Info Panel */}
      <div className="mt-4 w-full max-w-xs text-center">
        <div className="glass-card p-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className={cn(fontSize, 'font-bold font-mono text-primary glass-text-wrapper')}>
                {currentMl.toLocaleString()}
              </p>
              <p className="text-xs text-muted glass-text-wrapper">Current</p>
            </div>
            <div>
              <p className={cn(fontSize, 'font-bold font-mono text-primary glass-text-wrapper')}>
                {goalMl.toLocaleString()}
              </p>
              <p className="text-xs text-muted glass-text-wrapper">Goal</p>
            </div>
            <div>
              <p className={cn(fontSize, 'font-bold font-mono text-primary glass-text-wrapper')}>
                {Math.round(displayProgress)}%
              </p>
              <p className="text-xs text-muted glass-text-wrapper">Complete</p>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-glass-border">
            <p className="text-sm text-muted glass-text-wrapper">
              {isGoalMet
                ? '🎉 Goal achieved! Great job!'
                : `${remainingGlasses} more glass${remainingGlasses !== 1 ? 'es' : ''} to go`}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Add Controls */}
      {showControls && onAddWater && (
        <div className="mt-4 w-full max-w-xs">
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-primary mb-3 glass-text-wrapper">Quick Add</h3>
            
            <div className="grid grid-cols-3 gap-2 mb-3">
              {quickAddSizes.map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => handleAddWater(amount)}
                  className="btn btn-secondary py-2 px-3 text-sm min-h-[44px]"
                  aria-label={`Add ${amount}ml`}
                >
                  {amount >= 1000 ? `${amount / 1000}L` : `${amount}ml`}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleAddWater(glassSize)}
              className="btn btn-primary w-full py-3"
            >
              <Droplet size={18} className="mr-2" />
              Add Glass ({glassSize}ml)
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
      )}

      {/* Custom Amount */}
      {showControls && onAddWater && (
        <div className="mt-3 w-full max-w-xs">
          <CustomWaterAmount onAdd={onAddWater} />
        </div>
      )}
    </div>
  );
};

/* ==========================================================================
   Confetti Burst
   ============================================================================ */

interface ConfettiBurstProps {
  containerRef: React.RefObject<HTMLDivElement>;
  count?: number;
}

const ConfettiBurst = ({ containerRef, count = 30 }: ConfettiBurstProps) => {
  const colors = [
    'var(--accent-water)',
    'var(--accent-calories)',
    'var(--accent-workout)',
    'var(--accent-success)',
    '#FBBF24',
    '#EC4899',
  ];

  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <ConfettiPiece
          key={i}
          color={colors[i % colors.length]}
          delay={i * 0.02}
          containerRef={containerRef}
        />
      ))}
    </>
  );
};

const ConfettiPiece = ({
  color,
  delay,
  containerRef,
}: { color: string; delay: number; containerRef: React.RefObject<HTMLDivElement> }) => {
  const [style, setStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;
    
    const angle = Math.random() * Math.PI * 2;
    const velocity = 100 + Math.random() * 200;
    const endX = startX + Math.cos(angle) * velocity;
    const endY = startY + Math.sin(angle) * velocity - 200;

    setStyle({
      position: 'fixed',
      left: startX,
      top: startY,
      width: 8 + Math.random() * 6,
      height: 8 + Math.random() * 6,
      backgroundColor: color,
      borderRadius: Math.random() > 0.5 ? '50%' : '0',
      transform: 'rotate(0deg)',
      zIndex: 9999,
      pointerEvents: 'none',
      opacity: 1,
      transition: `all ${0.8 + Math.random() * 0.4}s cubic-bezier(0.34, 1.56, 0.64, 1)`,
    });

    // Trigger animation
    requestAnimationFrame(() => {
      setStyle(prev => ({
        ...prev,
        left: endX,
        top: endY,
        opacity: 0,
        transform: `rotate(${Math.random() * 720}deg)`,
      }));
    });

    return () => {};
  }, [color, containerRef]);

  return <div style={style} className="confetti-particle" />;
};

/* ==========================================================================
   Custom Water Amount Modal/Input
   ============================================================================ */

interface CustomWaterAmountProps {
  onAdd: (amount: number) => void;
  maxAmount?: number;
}

const CustomWaterAmount = ({ onAdd, maxAmount = 5000 }: CustomWaterAmountProps) => {
  const [amount, setAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ml = parseInt(amount, 10);
    if (ml > 0 && ml <= maxAmount) {
      onAdd(ml);
      setAmount('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card p-4">
      <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">
        Custom Amount (ml)
      </label>
      <div className="flex gap-2">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="e.g., 300"
          className="input flex-1 text-center min-h-[48px]"
          min="1"
          max={maxAmount}
          aria-label="Water amount in milliliters"
        />
        <button
          type="submit"
          className="btn btn-primary px-4 min-w-[80px]"
          disabled={!amount || parseInt(amount) <= 0}
        >
          Add
        </button>
      </div>
    </form>
  );
};

export default WaterGlass;
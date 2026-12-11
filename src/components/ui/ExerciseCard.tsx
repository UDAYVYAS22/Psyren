/* ==========================================================================
   ExerciseCard Component
   ============================================================================ */

import { forwardRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import { ChevronDown, ChevronUp, PlayCircle, PauseCircle, Clock, Dumbbell, Flame, Target, Edit, Copy, CheckCircle } from 'lucide-react';
import type { Exercise, LoggedExercise, WorkoutSet } from '../../types';

interface ExerciseCardProps {
  exercise: LoggedExercise | Exercise;
  sets?: WorkoutSet[];
  onStartSet?: (exerciseId: string, setNumber: number) => void;
  onCompleteSet?: (exerciseId: string, setNumber: number, reps: number, weight?: number) => void;
  onEdit?: (exercise: Exercise) => void;
  onReplace?: (exerciseId: string) => void;
  isActive?: boolean;
  isCompleted?: boolean;
  showDetails?: boolean;
  compact?: boolean;
  showTimer?: boolean;
  className?: string;
}

export const ExerciseCard = forwardRef<HTMLDivElement, ExerciseCardProps>(
  ({
    exercise,
    sets = [],
    onStartSet,
    onCompleteSet,
    onEdit,
    onReplace,
    isActive = false,
    isCompleted = false,
    showDetails = true,
    compact = false,
    showTimer = false,
    className,
  }, ref) => {
    const [expanded, setExpanded] = useState(!compact);
    const [activeSet, setActiveSet] = useState<number | null>(null);

    const completedSets = sets.filter(s => s.completed).length;
    const totalSets = sets.length || exercise.defaultSets || 3;
    const progress = totalSets > 0 ? (completedSets / totalSets) * 100 : 0;

    const isLoggedExercise = 'sets' in exercise;
    const exerciseData = isLoggedExercise ? exercise : exercise;
    const exerciseSets = isLoggedExercise ? sets : exerciseData.defaultSets ? Array.from({ length: exerciseData.defaultSets }, (_, i) => ({
      setNumber: i + 1,
      reps: 0,
      weight: undefined,
      completed: false,
    })) : [];

    const handleStartSet = (setNumber: number) => {
      setActiveSet(setNumber);
      onStartSet?.(exerciseData.id, setNumber);
    };

    const handleCompleteSet = (setNumber: number, reps: number, weight?: number) => {
      onCompleteSet?.(exerciseData.id, setNumber, reps, weight);
      setActiveSet(null);
    };

    const getSetDisplay = (set: WorkoutSet) => {
      if (set.durationSeconds) {
        return `${Math.floor(set.durationSeconds / 60)}:${(set.durationSeconds % 60).toString().padStart(2, '0')}`;
      }
      return `${set.reps}${set.weight ? ` × ${set.weight}kg` : ''}`;
    };

    return (
      <motion.div
        ref={ref}
        className={cn(
          'exercise-card glass-card overflow-hidden transition-all duration-200',
          compact && 'p-3',
          !compact && 'p-4',
          isActive && 'ring-2 ring-accent-workout',
          isCompleted && 'opacity-75',
          className
        )}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        layout
      >
        <div className="flex items-start gap-3">
          {/* Exercise Icon/Category */}
          <div
            className={cn(
              'flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center',
              isActive
                ? 'bg-accent-workout/20 ring-2 ring-accent-workout'
                : 'bg-accent-workout/15'
            )}
            aria-hidden="true"
          >
            <Dumbbell className={cn('w-6 h-6', isActive ? 'text-accent-workout' : 'text-accent-workout/70')} />
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-primary truncate glass-text-wrapper">
                  {exerciseData.name}
                </h4>
                <p className="text-sm text-muted glass-text-wrapper">
                  {exerciseData.defaultReps ? `${exerciseData.defaultSets} sets × ${exerciseData.defaultReps}` : 'Custom sets'}
                  {exerciseData.defaultRestSeconds && ` • ${exerciseData.defaultRestSeconds}s rest`}
                </p>
              </div>
              
              <div className="flex items-center gap-1">
                {showDetails && !compact && (
                  <button
                    type="button"
                    onClick={() => setExpanded(!expanded)}
                    className="p-1.5 rounded-lg text-muted hover:text-primary hover:bg-glass-bg transition-colors"
                    aria-label={expanded ? 'Collapse' : 'Expand'}
                    aria-expanded={expanded}
                  >
                    {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                )}
                
                {onEdit && (
                  <button
                    type="button"
                    onClick={() => onEdit?.(exerciseData as Exercise)}
                    className="p-1.5 rounded-lg text-muted hover:text-primary hover:bg-glass-bg transition-colors"
                    aria-label="Edit exercise"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                )}
                
                {onReplace && (
                  <button
                    type="button"
                    onClick={() => onReplace?.(exerciseData.id)}
                    className="p-1.5 rounded-lg text-muted hover:text-primary hover:bg-glass-bg transition-colors"
                    aria-label="Replace exercise"
                  >
                    <Copy className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-2 flex items-center gap-3">
              <div className="flex-1 h-2 bg-glass-bg rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-accent-workout rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                />
              </div>
              <span className="text-sm font-mono font-medium text-primary glass-text-wrapper w-12 text-right">
                {completedSets}/{totalSets}
              </span>
            </div>

            {/* Sets */}
            <AnimatePresence>
              {expanded && !compact && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 space-y-2"
                >
                  {exerciseSets.map((set, index) => {
                    const isActiveSet = activeSet === index + 1;
                    const isCompletedSet = set.completed;
                    const setData = exerciseSets[index] as WorkoutSet;

                    return (
                      <motion.div
                        key={index}
                        layout
                        className={cn(
                          'set-row flex items-center gap-3 p-3 rounded-xl transition-all',
                          isActiveSet && 'bg-accent-workout/10 ring-1 ring-accent-workout',
                          isCompletedSet && 'bg-accent-success/10'
                        )}
                      >
                        <span className="flex-shrink-0 w-8 text-center text-sm font-medium text-muted glass-text-wrapper">
                          Set {index + 1}
                        </span>
                        
                        {isCompletedSet ? (
                          <div className="flex-1 flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-accent-success flex-shrink-0" />
                            <span className="font-mono font-medium text-primary glass-text-wrapper">
                              {getSetDisplay(setData)}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCompleteSet(index + 1, 0)} // Reset
                              className="p-1.5 rounded-lg text-muted hover:text-primary hover:bg-glass-bg"
                              aria-label="Reset set"
                            >
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                                <path d="M3 3v5h5" />
                              </svg>
                            </button>
                          </div>
                        ) : isActiveSet ? (
                          <ActiveSetInput
                            setNumber={index + 1}
                            defaultReps={exerciseData.defaultReps as number}
                            defaultWeight={exerciseData.defaultWeight}
                            onComplete={(reps, weight) => handleCompleteSet(index + 1, reps, weight)}
                            onCancel={() => setActiveSet(null)}
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleStartSet(index + 1)}
                            className="btn btn-secondary px-4 py-2 text-sm min-h-[44px]"
                          >
                            Start Set
                          </button>
                        )}
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 ml-15">
            {isActive && !compact && (
              <button
                type="button"
                className="btn btn-secondary px-3 py-1.5 text-sm min-h-[36px]"
                onClick={() => setActiveSet(null)}
                disabled={activeSet !== null}
              >
                Pause
              </button>
            )}
            
            {showTimer && exerciseData.defaultRestSeconds && !compact && (
              <RestTimer
                duration={exerciseData.defaultRestSeconds}
                autoStart={activeSet !== null}
              />
            )}
          </div>
        </div>
      </motion.div>
    );
  }
);

ExerciseCard.displayName = 'ExerciseCard';

/* ==========================================================================
   ActiveSetInput (inline set completion)
   ============================================================================ */

interface ActiveSetInputProps {
  setNumber: number;
  defaultReps: number;
  defaultWeight?: number;
  onComplete: (reps: number, weight?: number) => void;
  onCancel: () => void;
}

const ActiveSetInput = ({ setNumber, defaultReps, defaultWeight, onComplete, onCancel }: ActiveSetInputProps) => {
  const [reps, setReps] = useState(defaultReps);
  const [weight, setWeight] = useState(defaultWeight || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const w = weight ? parseFloat(weight) : undefined;
    onComplete(reps, w);
  };

  return (
    <form onSubmit={handleSubmit} className="flex-1 flex items-center gap-2">
      <input
        type="number"
        value={reps}
        onChange={(e) => setReps(Math.max(0, parseInt(e.target.value) || 0))}
        className="input w-16 text-center text-base min-h-[44px]"
        min="0"
        max="100"
        aria-label="Reps"
        autoFocus
      />
      <span className="text-muted">×</span>
      <input
        type="number"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        placeholder="kg"
        className="input w-20 text-center text-base min-h-[44px]"
        min="0"
        max="500"
        step="0.5"
        aria-label="Weight in kg"
      />
      <button
        type="submit"
        className="btn btn-primary px-3 py-1.5 min-h-[44px]"
      >
        <CheckCircle className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={onCancel}
        className="btn btn-ghost px-3 py-1.5 min-h-[44px]"
        aria-label="Cancel"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </form>
  );
};

/* ==========================================================================
   RestTimer Component
   ============================================================================ */

interface RestTimerProps {
  duration: number; // seconds
  autoStart?: boolean;
  onComplete?: () => void;
  className?: string;
}

const RestTimer = ({ duration, autoStart = false, onComplete, className }: RestTimerProps) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isRunning, setIsRunning] = useState(autoStart);
  const [isComplete, setIsComplete] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsComplete(true);
            onComplete?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, timeLeft, onComplete]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    if (isComplete) {
      setTimeLeft(duration);
      setIsComplete(false);
    }
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(duration);
    setIsComplete(false);
  };

  return (
    <div className={cn('rest-timer flex items-center gap-2', className)}>
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-glass-bg border border-glass-border">
        <span className="font-mono text-lg font-semibold text-primary glass-text-wrapper tabular-nums">
          {formatTime(timeLeft)}
        </span>
        
        <button
          type="button"
          onClick={toggleTimer}
          className="p-1.5 rounded-lg text-muted hover:text-primary hover:bg-glass-bg transition-colors"
          aria-label={isRunning ? 'Pause timer' : isComplete ? 'Restart timer' : 'Start timer'}
        >
          {isRunning ? (
            <PauseCircle className="w-5 h-5" />
          ) : isComplete ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          ) : (
            <PlayCircle className="w-5 h-5" />
          )}
        </button>
        
        {!isRunning && !isComplete && timeLeft !== duration && (
          <button
            type="button"
            onClick={resetTimer}
            className="p-1.5 rounded-lg text-muted hover:text-primary hover:bg-glass-bg"
            aria-label="Reset timer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>
        )}
      </div>

      {isComplete && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-sm font-medium text-accent-success glass-text-wrapper animate-pulse"
        >
          Rest complete! ✨
        </motion.span>
      )}
    </div>
  );
};

export { RestTimer };

/* ==========================================================================
   WorkoutSummary Card
   ============================================================================ */

interface WorkoutSummaryProps {
  totalExercises: number;
  completedExercises: number;
  totalSets: number;
  completedSets: number;
  totalReps: number;
  totalVolume: number; // weight × reps
  durationMinutes: number;
  caloriesBurned: number;
  onFinish?: () => void;
}

export const WorkoutSummary = ({
  totalExercises,
  completedExercises,
  totalSets,
  completedSets,
  totalReps,
  totalVolume,
  durationMinutes,
  caloriesBurned,
  onFinish,
}: WorkoutSummaryProps) => {
  return (
    <motion.div
      className="glass-card p-6"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <h2 className="text-xl font-bold text-primary mb-6 glass-text-wrapper text-center">
        Workout Complete! 💪
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Exercises"
          value={`${completedExercises}/${totalExercises}`}
          icon={<Target className="w-6 h-6" />}
          color="accent-workout"
        />
        <StatCard
          label="Sets"
          value={`${completedSets}/${totalSets}`}
          icon={<Dumbbell className="w-6 h-6" />}
          color="accent-calories"
        />
        <StatCard
          label="Reps"
          value={totalReps.toLocaleString()}
          icon={<ChevronDown className="w-6 h-6 rotate-180" />}
          color="accent-water"
        />
        <StatCard
          label="Volume"
          value={`${Math.round(totalVolume).toLocaleString()}kg`}
          icon={<Flame className="w-6 h-6" />}
          color="accent-success"
        />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <StatCard
          label="Duration"
          value={`${durationMinutes} min`}
          icon={<Clock className="w-6 h-6" />}
          color="accent-calories"
        />
        <StatCard
          label="Calories"
          value={`${caloriesBurned} kcal`}
          icon={<Flame className="w-6 h-6" />}
          color="accent-alert"
        />
      </div>

      {onFinish && (
        <button
          type="button"
          onClick={onFinish}
          className="btn btn-primary w-full py-4 text-lg"
        >
          Finish Workout
        </button>
      )}
    </motion.div>
  );
};

const StatCard = ({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: 'accent-workout' | 'accent-calories' | 'accent-water' | 'accent-success' | 'accent-alert';
}) => {
  const colorMap = {
    'accent-workout': 'text-accent-workout',
    'accent-calories': 'text-accent-calories',
    'accent-water': 'text-accent-water',
    'accent-success': 'text-accent-success',
    'accent-alert': 'text-accent-alert',
  };

  return (
    <div className="glass-card p-4 text-center">
      <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2', `${colorMap[color]}/20`)} aria-hidden="true">
        <Icon className={cn('w-5 h-5', colorMap[color])} />
      </div>
      <p className="text-2xl font-bold font-mono text-primary glass-text-wrapper">{value}</p>
      <p className="text-sm text-muted glass-text-wrapper">{label}</p>
    </div>
  );
};

export default ExerciseCard;
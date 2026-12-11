/* ==========================================================================
   Workout Section
   ============================================================================ */

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../../utils/cn';
import { Dumbbell, PlayCircle, PauseCircle, Clock, Target, Trophy, Plus, ChevronDown, ChevronUp, Filter, Settings, Zap, Heart, User, Dumbbell as DumbbellIcon } from 'lucide-react';
import { useWorkoutStore } from '../../../stores/useWorkoutStore';
import { useProfileStore } from '../../../stores/useProfileStore';
import { WORKOUT_PLANS, EXERCISE_LIBRARY, getPlanById } from '../../../data/workoutPlans';
import { GlassCard } from '../../ui/GlassCard';
import { ProgressRing } from '../../ui/ProgressRing';
import { BigButton } from '../../ui/BigButton';
import { Badge } from '../../ui/Badge';
import { Chip } from '../../ui/Chip';
import { Modal } from '../../ui/Modal';
import { ExerciseCard, RestTimer, WorkoutSummary } from '../../ui/ExerciseCard';
import { WORKOUT_CATEGORIES } from '../../../data/constants';

interface WorkoutSectionProps {
  className?: string;
}

export const WorkoutSection = ({ className }: WorkoutSectionProps) => {
  const { t } = useTranslation();
  const { profile } = useProfileStore();
  const {
    sessions,
    currentPlanId,
    currentWeek,
    weeklySchedules,
    startSession,
    completeSession,
    setCurrentPlan,
    advanceWeek,
    getCurrentPlan,
    getCurrentWeekSchedule,
    markDayComplete,
  } = useWorkoutStore();

  const [showPlanSelector, setShowPlanSelector] = useState(false);
  const [showSession, setShowSession] = useState(false);
  const [activeSession, setActiveSession] = useState<string | null>(null);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [showTimer, setShowTimer] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  const currentPlan = getCurrentPlan();
  const currentSchedule = getCurrentWeekSchedule();
  const today = new Date().getDay(); // 0 = Sunday
  const todayWorkouts = currentSchedule?.days.find(d => d.day === today)?.exercises || [];

  const currentSession = activeSession ? useWorkoutStore.getState().sessions.find(s => s.id === activeSession) : null;
  const completedToday = currentSchedule?.completedDays[today] || false;

  const handleStartWorkout = (planId?: string, dayId?: string) => {
    const sessionId = useWorkoutStore.getState().startSession(planId, dayId);
    setActiveSession(sessionId);
    setShowSession(true);
  };

  const handleCompleteWorkout = () => {
    if (activeSession) {
      useWorkoutStore.getState().completeSession(activeSession);
      if (currentSchedule) {
        markDayComplete(today);
      }
      setShowSession(false);
      setActiveSession(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Plan Selector */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-primary glass-text-wrapper">Workout</h2>
          <p className="text-muted glass-text-wrapper">
            {currentPlan ? `${currentPlan.name} • Week ${currentWeek}` : 'No plan selected'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setShowPlanSelector(true)} className="btn btn-secondary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2">
              <rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="14" width="7" height="9" rx="1"/><rect x="3" y="14" width="7" height="5" rx="1"/>
            </svg>
            Plan
          </button>
          <button type="button" onClick={() => handleStartWorkout()} className="btn btn-primary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            Start Workout
          </button>
        </div>
      </div>

      {/* Current Plan Card */}
      {currentPlan && (
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-primary glass-text-wrapper">{currentPlan.name}</h3>
              <p className="text-sm text-muted glass-text-wrapper">Week {currentWeek} of {currentPlan.durationWeeks} • {currentPlan.daysPerWeek} days/week</p>
            </div>
            <div className="flex items-center gap-2">
              <ProgressRing progress={(currentWeek / currentPlan.durationWeeks) * 100} size={50} strokeWidth={6} color="workout" showPercentage />
            </div>
          </div>

          {/* Weekly Schedule */}
          <div className="space-y-2">
            {currentPlan.days.map((day) => {
              const isToday = day.day === new Date().getDay();
              const isCompleted = useWorkoutStore.getState().weeklySchedules[0]?.completedDays[day.day] || false;
              const dayExercises = day.exercises.length;

              return (
                <button
                  type="button"
                  className={cn(
                    'w-full flex items-center justify-between p-4 rounded-xl transition-all',
                    'hover:bg-glass-bg-hover transition-colors',
                    'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-workout',
                    isToday ? 'ring-2 ring-accent-workout bg-accent-workout/10' : 'hover:bg-glass-bg-hover',
                    day.isRestDay ? 'opacity-70' : ''
                  )}
                  disabled={day.isRestDay}
                  onClick={() => !day.isRestDay && handleStartWorkout(currentPlan.id, day.id)}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className={cn(
                      'w-10 h-10 rounded-xl flex items-center justify-center font-semibold',
                      isToday ? 'bg-accent-workout/20 text-accent-workout' : 'bg-glass-bg text-muted'
                    )}>
                      {day.day === 0 ? 'Su' : day.day === 1 ? 'Mo' : day.day === 2 ? 'Tu' : day.day === 3 ? 'We' : day.day === 4 ? 'Th' : day.day === 5 ? 'Fr' : 'Sa'}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-primary glass-text-wrapper">{day.name}</p>
                      <p className="text-sm text-muted glass-text-wrapper">
                        {day.isRestDay ? 'Rest Day' : `${dayExercises} exercises • ~${day.exercises.reduce((sum, ex) => sum + (ex.sets * 2), 0)} min`}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {isCompleted && (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-success">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      )}
                      {isToday && !day.isRestDay && !isCompleted && (
                        <Badge variant="workout" size="sm">Today</Badge>
                      )}
                      <ChevronRight className="w-5 h-5 text-muted" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </GlassCard>
      )}

      {/* Quick Start Options */}
      <GlassCard className="p-4">
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Quick Start</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <QuickWorkoutCard
            icon={Zap}
            label="HIIT (15 min)"
            duration="15 min"
            color="calories"
            onClick={() => handleStartWorkout()}
          />
          <QuickWorkoutCard
            icon={DumbbellIcon}
            label="Strength (30 min)"
            duration="30 min"
            color="workout"
            onClick={() => handleStartWorkout()}
          />
          <QuickWorkoutCard
            icon={Heart}
            label="Cardio (20 min)"
            duration="20 min"
            color="calories"
            onClick={() => handleStartWorkout()}
          />
          <QuickWorkoutCard
            icon={User}
            label="Yoga (25 min)"
            duration="25 min"
            color="success"
            onClick={() => handleStartWorkout()}
          />
        </div>
      </GlassCard>

      {/* Active Session */}
      {activeSession && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-glass-border sticky top-0 bg-glass-bg/95 backdrop-blur z-10">
              <h3 className="font-semibold text-primary glass-text-wrapper">Workout in Progress</h3>
              <div className="flex items-center gap-2">
                <RestTimer duration={60} autoStart={true} />
                <button type="button" onClick={() => { setShowSession(false); setActiveSession(null); }} className="p-2 rounded-lg text-muted hover:text-primary hover:bg-glass-bg">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              </div>
            </div>

            <div className="p-4 max-h-[70vh] overflow-y-auto">
              {/* Session exercises would render here */}
              <div className="space-y-4">
                <p className="text-muted glass-text-wrapper text-center py-8">Workout exercises would render here</p>
                <button type="button" onClick={handleCompleteWorkout} className="btn btn-primary w-full py-4 mt-4">
                  Finish Workout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Plan Selector Modal */}
      {showPlanSelector && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-glass-border sticky top-0 bg-glass-bg/95 backdrop-blur z-10">
              <h3 className="font-semibold text-primary glass-text-wrapper">Choose Workout Plan</h3>
              <button type="button" onClick={() => setShowPlanSelector(false)} className="p-2 rounded-lg text-muted hover:text-primary hover:bg-glass-bg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="flex gap-2 mb-4">
                <Select
                  value={filterCategory}
                  onChange={setFilterCategory}
                  options={[{value: 'all', label: 'All'}, ...WORKOUT_CATEGORIES.map(c => ({value: c.id, label: c.label}))]}
                  placeholder="Filter by category"
                  size="sm"
                  className="w-40"
                />
              </div>

              <div className="space-y-3">
                {WORKOUT_PLANS
                  .filter(p => filterCategory === 'all' || p.goal === filterCategory)
                  .map(plan => (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => { setSelectedPlanId(plan.id); setCurrentPlan(plan.id); setShowPlanSelector(false); }}
                      className="w-full text-left p-4 rounded-xl glass-card hover:bg-glass-bg-hover transition-colors text-left"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h4 className="font-semibold text-primary glass-text-wrapper">{plan.name}</h4>
                          <p className="text-sm text-muted glass-text-wrapper">{plan.description}</p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <Badge variant={plan.goal === 'weight-loss' ? 'calories' : plan.goal === 'muscle-gain' ? 'workout' : 'success'} size="sm">
                              {plan.goal}
                            </Badge>
                            <Badge variant="secondary" size="sm">{plan.level}</Badge>
                            <Badge variant="secondary" size="sm">{plan.durationWeeks} weeks</Badge>
                            <Badge variant="secondary" size="sm">{plan.daysPerWeek} days/week</Badge>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted flex-shrink-0 mt-1" />
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const QuickWorkoutCard = ({
  icon,
  label,
  duration,
  color,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  duration: string;
  color: 'water' | 'calories' | 'workout' | 'success';
  onClick: () => void;
}) => {
  const colorMap = {
    water: 'bg-accent-water/20 text-accent-water border-accent-water/30',
    calories: 'bg-accent-calories/20 text-accent-calories border-accent-calories/30',
    workout: 'bg-accent-workout/20 text-accent-workout border-accent-workout/30',
    success: 'bg-accent-success/20 text-accent-success border-accent-success/30',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'quick-workout-card glass-card p-4 text-center transition-all',
        'hover:scale-[1.02] hover:shadow-lg',
        'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
        colorMap[color]
      )}
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" aria-hidden="true">
        {icon}
      </div>
      <p className="font-semibold text-primary glass-text-wrapper">{label}</p>
      <p className="text-sm text-muted glass-text-wrapper">{duration}</p>
    </button>
  );
};

export default WorkoutSection;
/* ==========================================================================
   Workout Store
   ============================================================================ */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { WorkoutSession, WorkoutPlan, WeeklyWorkoutSchedule, LoggedExercise } from '../types';
import { WORKOUT_PLANS, getPlanById } from '../data/workoutPlans';

interface WorkoutState {
  sessions: WorkoutSession[];
  currentPlanId: string | null;
  currentWeek: number;
  weeklySchedules: WeeklyWorkoutSchedule[];
  planProgress: Record<string, { completedDays: number; totalDays: number }>;

  // Actions - Sessions
  startSession: (planId?: string, planDayId?: string, name?: string) => WorkoutSession;
  completeSession: (sessionId: string) => void;
  updateSession: (id: string, updates: Partial<WorkoutSession>) => void;
  deleteSession: (id: string) => void;
  getSessionsByDateRange: (start: string, end: string) => WorkoutSession[];
  getRecentSessions: (count?: number) => WorkoutSession[];

  // Actions - Exercises within session
  addExerciseToSession: (sessionId: string, exercise: Omit<LoggedExercise, 'startedAt'>) => void;
  updateExerciseInSession: (sessionId: string, exerciseId: string, updates: Partial<LoggedExercise>) => void;
  removeExerciseFromSession: (sessionId: string, exerciseId: string) => void;
  completeExerciseSet: (sessionId: string, exerciseId: string, setNumber: number, reps: number, weight?: number) => void;

  // Actions - Plans
  setCurrentPlan: (planId: string) => void;
  advanceWeek: () => void;
  getCurrentPlan: () => WorkoutPlan | null;
  getCurrentWeekSchedule: () => WeeklyWorkoutSchedule | null;
  markDayComplete: (dayIndex: number) => void;
  getPlanProgress: (planId: string) => { completedDays: number; totalDays: number };

  // Actions - Schedule
  generateWeeklySchedule: (planId: string, weekStart: string) => WeeklyWorkoutSchedule;

  // Bulk
  importSessions: (sessions: WorkoutSession[]) => void;
  exportSessions: () => WorkoutSession[];
  reset: () => void;
}

const initialState: Omit<WorkoutState, keyof WorkoutState & keyof {
  startSession: any; completeSession: any; updateSession: any; deleteSession: any;
  getSessionsByDateRange: any; getRecentSessions: any; addExerciseToSession: any;
  updateExerciseInSession: any; removeExerciseFromSession: any; completeExerciseSet: any;
  setCurrentPlan: any; advanceWeek: any; getCurrentPlan: any; getCurrentWeekSchedule: any;
  markDayComplete: any; getPlanProgress: any; generateWeeklySchedule: any;
  importSessions: any; exportSessions: any; reset: any;
}> = {
  sessions: [],
  currentPlanId: null,
  currentWeek: 1,
  weeklySchedules: [],
  planProgress: {},
};

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set, get) => ({
      ...initialState,

      // ========================================================================
      // Sessions
      // ========================================================================

      startSession: (planId, planDayId, name) => {
        const newSession: WorkoutSession = {
          id: crypto.randomUUID(),
          planId,
          planDayId,
          name: name || 'Custom Workout',
          exercises: [],
          startedAt: new Date().toISOString(),
          isCustom: !planId,
        };

        set((state) => ({
          sessions: [newSession, ...state.sessions],
        }));

        return newSession;
      },

      completeSession: (sessionId) => {
        const session = get().sessions.find(s => s.id === sessionId);
        if (!session) return;

        const completedAt = new Date().toISOString();
        const startedAt = new Date(session.startedAt);
        const durationMinutes = Math.round((new Date(completedAt).getTime() - startedAt.getTime()) / 60000);

        let totalCaloriesBurned = 0;
        session.exercises.forEach(ex => {
          if (ex.caloriesBurned) totalCaloriesBurned += ex.caloriesBurned;
        });

        set((state) => ({
          sessions: state.sessions.map((s) =>
            s.id === sessionId
              ? { ...s, completedAt, durationMinutes, totalCaloriesBurned }
              : s
          ),
        }));

        // Mark day complete if part of plan
        if (session.planDayId && session.planId) {
          get().markDayComplete(parseInt(session.planDayId.split('-').pop() || '0') - 1);
        }
      },

      updateSession: (id, updates) => {
        set((state) => ({
          sessions: state.sessions.map((s) => (s.id === id ? { ...s, ...updates } : s)),
        }));
      },

      deleteSession: (id) => {
        set((state) => ({
          sessions: state.sessions.filter((s) => s.id !== id),
        }));
      },

      getSessionsByDateRange: (start: string, end: string) => {
        return get().sessions.filter((s) => {
          const sessionDate = s.startedAt.split('T')[0];
          return sessionDate >= start && sessionDate <= end;
        });
      },

      getRecentSessions: (count = 10) => {
        return get().sessions
          .filter(s => s.completedAt)
          .sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime())
          .slice(0, count);
      },

      // ========================================================================
      // Exercises in Session
      // ========================================================================

      addExerciseToSession: (sessionId, exerciseData) => {
        set((state) => ({
          sessions: state.sessions.map((s) =>
            s.id === sessionId
              ? {
                  ...s,
                  exercises: [
                    ...s.exercises,
                    { ...exerciseData, startedAt: new Date().toISOString() },
                  ],
                }
              : s
          ),
        }));
      },

      updateExerciseInSession: (sessionId, exerciseId, updates) => {
        set((state) => ({
          sessions: state.sessions.map((s) =>
            s.id === sessionId
              ? {
                  ...s,
                  exercises: s.exercises.map((ex) =>
                    ex.exerciseId === exerciseId ? { ...ex, ...updates } : ex
                  ),
                }
              : s
          ),
        }));
      },

      removeExerciseFromSession: (sessionId, exerciseId) => {
        set((state) => ({
          sessions: state.sessions.map((s) =>
            s.id === sessionId
              ? { ...s, exercises: s.exercises.filter((ex) => ex.exerciseId !== exerciseId) }
              : s
          ),
        }));
      },

      completeExerciseSet: (sessionId, exerciseId, setNumber, reps, weight) => {
        set((state) => ({
          sessions: state.sessions.map((s) =>
            s.id === sessionId
              ? {
                  ...s,
                  exercises: s.exercises.map((ex) =>
                    ex.exerciseId === exerciseId
                      ? {
                          ...ex,
                          sets: ex.sets.map((set, i) =>
                            i === setNumber - 1 ? { ...set, completed: true, reps, weight, completedAt: new Date().toISOString() } : set
                          ),
                        }
                      : ex
                  ),
                }
              : s
          ),
        }));
      },

      // ========================================================================
      // Plans
      // ========================================================================

      setCurrentPlan: (planId) => {
        const plan = getPlanById(planId);
        if (!plan) return;

        set({ currentPlanId: planId, currentWeek: 1 });

        // Generate first week schedule
        const weekStart = getWeekStartDate(new Date());
        get().generateWeeklySchedule(planId, weekStart);
      },

      advanceWeek: () => {
        set((state) => ({
          currentWeek: state.currentWeek + 1,
        }));

        // Generate next week schedule
        const { currentPlanId } = get();
        if (currentPlanId) {
          const plan = getPlanById(currentPlanId);
          if (plan && get().currentWeek <= plan.durationWeeks) {
            const weekStart = getWeekStartDate(new Date(), get().currentWeek - 1);
            get().generateWeeklySchedule(currentPlanId, weekStart);
          }
        }
      },

      getCurrentPlan: () => {
        const { currentPlanId } = get();
        return currentPlanId ? getPlanById(currentPlanId) || null : null;
      },

      getCurrentWeekSchedule: () => {
        const { currentPlanId, currentWeek, weeklySchedules } = get();
        if (!currentPlanId) return null;
        return weeklySchedules.find(s => s.planId === currentPlanId && s.currentWeek === currentWeek) || null;
      },

      markDayComplete: (dayIndex: number) => {
        const { currentPlanId, currentWeek, weeklySchedules } = get();
        if (!currentPlanId) return;

        set((state) => ({
          weeklySchedules: state.weeklySchedules.map((s) =>
            s.planId === currentPlanId && s.currentWeek === currentWeek
              ? { ...s, completedDays: { ...s.completedDays, [dayIndex]: true } }
              : s
          ),
          planProgress: {
            ...state.planProgress,
            [currentPlanId]: {
              completedDays: Object.values(
                state.weeklySchedules.find(s => s.planId === currentPlanId && s.currentWeek === currentWeek)?.completedDays || {}
              ).filter(Boolean).length,
              totalDays: getPlanById(currentPlanId)?.days.filter(d => !d.isRestDay).length || 0,
            },
          },
        }));
      },

      getPlanProgress: (planId: string) => {
        return get().planProgress[planId] || { completedDays: 0, totalDays: 0 };
      },

      // ========================================================================
      // Schedule Generation
      // ========================================================================

      generateWeeklySchedule: (planId: string, weekStart: string) => {
        const plan = getPlanById(planId);
        if (!plan) return;

        const existingIndex = get().weeklySchedules.findIndex(
          s => s.planId === planId && s.weekStart === weekStart
        );

        const newSchedule: WeeklyWorkoutSchedule = {
          weekStart,
          planId,
          currentWeek: get().currentWeek,
          completedDays: {},
          sessions: [],
        };

        set((state) => {
          const schedules = [...state.weeklySchedules];
          if (existingIndex >= 0) {
            schedules[existingIndex] = newSchedule;
          } else {
            schedules.push(newSchedule);
          }
          return { weeklySchedules: schedules };
        });
      },

      // ========================================================================
      // Bulk
      // ========================================================================

      importSessions: (sessions) => {
        set((state) => ({ sessions: [...sessions, ...state.sessions] }));
      },

      exportSessions: () => {
        return [...get().sessions].sort((a, b) => b.startedAt.localeCompare(a.startedAt));
      },

      reset: () => {
        set(initialState);
      },
    }),
    {
      name: 'psyren-workout',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);

// ============================================================================
// Selectors
// ============================================================================

export const selectWorkoutSessions = (state: WorkoutState) => state.sessions;
export const selectCurrentPlanId = (state: WorkoutState) => state.currentPlanId;
export const selectCurrentWeek = (state: WorkoutState) => state.currentWeek;
export const selectWeeklySchedules = (state: WorkoutState) => state.weeklySchedules;
export const selectPlanProgress = (state: WorkoutState) => state.planProgress;

// ============================================================================
// Computed Selectors
// ============================================================================

export const selectCompletedSessions = (state: WorkoutState) =>
  state.sessions.filter(s => s.completedAt);

export const selectTotalWorkouts = (state: WorkoutState) =>
  state.sessions.filter(s => s.completedAt).length;

export const selectTotalWorkoutMinutes = (state: WorkoutState) =>
  state.sessions
    .filter(s => s.completedAt && s.durationMinutes)
    .reduce((sum, s) => sum + (s.durationMinutes || 0), 0);

export const selectTotalCaloriesBurned = (state: WorkoutState) =>
  state.sessions
    .filter(s => s.completedAt && s.totalCaloriesBurned)
    .reduce((sum, s) => sum + (s.totalCaloriesBurned || 0), 0);

export const selectWorkoutsThisWeek = (state: WorkoutState) => {
  const weekStart = getWeekStartDate(new Date());
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6);
  return get().getSessionsByDateRange(weekStart, weekEnd.toISOString().split('T')[0]).length;
};

export const selectCurrentWorkoutPlan = (state: WorkoutState) => {
  const { currentPlanId } = state;
  return currentPlanId ? getPlanById(currentPlanId) || null : null;
};

export const selectTodayWorkout = (state: WorkoutState) => {
  const today = new Date().toISOString().split('T')[0];
  return state.sessions.find(s => s.startedAt.split('T')[0] === today && !s.completedAt) || null;
};

// ============================================================================
// Helpers
// ============================================================================

function getWeekStartDate(date: Date, weekOffset: number = 0): string {
  const d = new Date(date);
  d.setDate(d.getDate() + weekOffset * 7);
  const day = d.getDay(); // 0 = Sunday
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday as start
  d.setDate(diff);
  return d.toISOString().split('T')[0];
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}

export function getWorkoutStreak(sessions: WorkoutSession[]): number {
  const completed = sessions
    .filter(s => s.completedAt)
    .map(s => s.startedAt.split('T')[0])
    .sort()
    .reverse();

  if (completed.length === 0) return 0;

  let streak = 1;
  let lastDate = completed[0];

  for (let i = 1; i < completed.length; i++) {
    const current = new Date(completed[i]);
    const prev = new Date(lastDate);
    const diffDays = Math.floor((prev.getTime() - current.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      streak++;
      lastDate = completed[i];
    } else if (diffDays > 1) {
      break;
    }
  }

  return streak;
}
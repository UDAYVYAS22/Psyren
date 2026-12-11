/* ==========================================================================
   Medicine Store
   ============================================================================ */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Medicine, MedicineLog, MedicineReminder } from '../types';

interface MedicineState {
  medicines: Medicine[];
  logs: MedicineLog[];

  // Actions - Medicines
  addMedicine: (medicine: Omit<Medicine, 'id' | 'createdAt' | 'updatedAt'>) => Medicine;
  updateMedicine: (id: string, updates: Partial<Medicine>) => void;
  deleteMedicine: (id: string) => void;
  getMedicineById: (id: string) => Medicine | null;
  getActiveMedicines: () => Medicine[];
  getMedicinesForDate: (date: string) => Medicine[];

  // Actions - Logs
  logMedicineTaken: (medicineId: string, date: string, time: string, taken: boolean, note?: string) => MedicineLog;
  updateLog: (id: string, updates: Partial<MedicineLog>) => void;
  getLogsByDate: (date: string) => MedicineLog[];
  getLogsByMedicine: (medicineId: string) => MedicineLog[];
  getTodaysLogs: () => MedicineLog[];
  getMissedDoses: (date: string) => MedicineLog[];

  // Actions - Reminders
  getTodaysReminders: () => MedicineReminder[];
  getUpcomingReminders: (hours?: number) => MedicineReminder[];
  markReminderNotified: (medicineId: string, time: string, date: string) => void;

  // Bulk
  importMedicines: (medicines: Medicine[]) => void;
  importLogs: (logs: MedicineLog[]) => void;
  exportMedicines: () => Medicine[];
  exportLogs: () => MedicineLog[];
  reset: () => void;
}

const initialState: Omit<MedicineState, keyof MedicineState & keyof {
  addMedicine: any; updateMedicine: any; deleteMedicine: any; getMedicineById: any;
  getActiveMedicines: any; getMedicinesForDate: any; logMedicineTaken: any;
  updateLog: any; getLogsByDate: any; getLogsByMedicine: any; getTodaysLogs: any;
  getMissedDoses: any; getTodaysReminders: any; getUpcomingReminders: any;
  markReminderNotified: any; importMedicines: any; importLogs: any;
  exportMedicines: any; exportLogs: any; reset: any;
}> = {
  medicines: [],
  logs: [],
};

export const useMedicineStore = create<MedicineState>()(
  persist(
    (set, get) => ({
      ...initialState,

      // ========================================================================
      // Medicines
      // ========================================================================

      addMedicine: (medicineData) => {
        const now = new Date().toISOString();
        const newMedicine: Medicine = {
          ...medicineData,
          id: crypto.randomUUID(),
          createdAt: now,
          updatedAt: now,
        };

        set((state) => ({
          medicines: [newMedicine, ...state.medicines],
        }));

        return newMedicine;
      },

      updateMedicine: (id, updates) => {
        set((state) => ({
          medicines: state.medicines.map((med) =>
            med.id === id ? { ...med, ...updates, updatedAt: new Date().toISOString() } : med
          ),
        }));
      },

      deleteMedicine: (id) => {
        set((state) => ({
          medicines: state.medicines.filter((med) => med.id !== id),
          logs: state.logs.filter((log) => log.medicineId !== id),
        }));
      },

      getMedicineById: (id) => {
        return get().medicines.find((med) => med.id === id) || null;
      },

      getActiveMedicines: () => {
        const today = new Date().toISOString().split('T')[0];
        return get().medicines.filter((med) => {
          if (!med.isActive) return false;
          if (med.endDate && med.endDate < today) return false;
          return med.startDate <= today;
        });
      },

      getMedicinesForDate: (date: string) => {
        return get().medicines.filter((med) => {
          if (!med.isActive) return false;
          if (med.startDate > date) return false;
          if (med.endDate && med.endDate < date) return false;

          // Check day of week for weekly frequency
          if (med.frequency === 'weekly' && med.daysOfWeek) {
            const dayOfWeek = new Date(date).getDay();
            return med.daysOfWeek.includes(dayOfWeek);
          }

          return true;
        });
      },

      // ========================================================================
      // Logs
      // ========================================================================

      logMedicineTaken: (medicineId, date, time, taken, note) => {
        // Check if log already exists for this medicine/date/time
        const existing = get().logs.find(
          log => log.medicineId === medicineId && log.date === date && log.time === time
        );

        if (existing) {
          get().updateLog(existing.id, { taken, takenAt: taken ? new Date().toISOString() : undefined, note });
          return existing;
        }

        const newLog: MedicineLog = {
          id: crypto.randomUUID(),
          medicineId,
          date,
          time,
          taken,
          takenAt: taken ? new Date().toISOString() : undefined,
          skipped: !taken,
          note,
        };

        set((state) => ({
          logs: [newLog, ...state.logs],
        }));

        return newLog;
      },

      updateLog: (id, updates) => {
        set((state) => ({
          logs: state.logs.map((log) =>
            log.id === id ? { ...log, ...updates } : log
          ),
        }));
      },

      getLogsByDate: (date: string) => {
        return get().logs.filter((log) => log.date === date);
      },

      getLogsByMedicine: (medicineId: string) => {
        return get().logs.filter((log) => log.medicineId === medicineId);
      },

      getTodaysLogs: () => {
        const today = new Date().toISOString().split('T')[0];
        return get().getLogsByDate(today);
      },

      getMissedDoses: (date: string) => {
        const dayMeds = get().getMedicinesForDate(date);
        const dayLogs = get().getLogsByDate(date);

        return dayMeds
          .flatMap(med => med.times.map(time => {
            const log = dayLogs.find(l => l.medicineId === med.id && l.time === time);
            if (!log || !log.taken) {
              return {
                medicineId: med.id,
                medicineName: med.name,
                dosage: med.dosage,
                time,
                date,
                taken: false,
                skipped: true,
                note: 'Missed dose',
              } as MedicineLog;
            }
            return null;
          }))
          .filter((l): l is MedicineLog => l !== null);
      },

      // ========================================================================
      // Reminders
      // ========================================================================

      getTodaysReminders: () => {
        const today = new Date().toISOString().split('T')[0];
        const dayMeds = get().getMedicinesForDate(today);
        const dayLogs = get().getLogsByDate(today);

        return dayMeds
          .filter(med => med.reminderEnabled)
          .flatMap(med => med.times.map(time => {
            const log = dayLogs.find(l => l.medicineId === med.id && l.time === time);
            return {
              medicineId: med.id,
              medicineName: med.name,
              dosage: med.dosage,
              time,
              date: today,
              notificationId: `${med.id}-${time}-${today}`,
              taken: log?.taken || false,
            } as MedicineReminder;
          }));
      },

      getUpcomingReminders: (hours = 2) => {
        const now = new Date();
        const cutoff = new Date(now.getTime() + hours * 60 * 60 * 1000);
        const today = now.toISOString().split('T')[0];

        return get().getTodaysReminders()
          .filter(reminder => {
            const [reminderHours, reminderMinutes] = reminder.time.split(':').map(Number);
            const reminderTime = new Date(today);
            reminderTime.setHours(reminderHours, reminderMinutes, 0, 0);
            return reminderTime > now && reminderTime <= cutoff && !reminder.taken;
          });
      },

      markReminderNotified: (medicineId, time, date) => {
        // This would integrate with notification system
        console.log(`Reminder notified: ${medicineId} at ${time} on ${date}`);
      },

      // ========================================================================
      // Bulk
      // ========================================================================

      importMedicines: (medicines) => {
        set((state) => ({ medicines: [...medicines, ...state.medicines] }));
      },

      importLogs: (logs) => {
        set((state) => ({ logs: [...logs, ...state.logs] }));
      },

      exportMedicines: () => {
        return [...get().medicines];
      },

      exportLogs: () => {
        return [...get().logs].sort((a, b) => b.date.localeCompare(a.date));
      },

      reset: () => {
        set(initialState);
      },
    }),
    {
      name: 'psyren-medicine',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);

// ============================================================================
// Selectors
// ============================================================================

export const selectMedicines = (state: MedicineState) => state.medicines;
export const selectMedicineLogs = (state: MedicineState) => state.logs;

// ============================================================================
// Computed Selectors
// ============================================================================

export const selectActiveMedicines = (state: MedicineState) => {
  const today = new Date().toISOString().split('T')[0];
  return state.medicines.filter(med => {
    if (!med.isActive) return false;
    if (med.endDate && med.endDate < today) return false;
    return med.startDate <= today;
  });
};

export const selectTodaysMedicines = (state: MedicineState) => {
  const today = new Date().toISOString().split('T')[0];
  return get().getMedicinesForDate(today);
};

export const selectTodaysMedicineLogs = (state: MedicineState) => {
  const today = new Date().toISOString().split('T')[0];
  return state.logs.filter(log => log.date === today);
};

export const selectMedicineAdherence = (state: MedicineState, days = 7): number => {
  const endDate = new Date();
  const startDate = new Date(endDate.getTime() - days * 86400000);

  let totalDoses = 0;
  let takenDoses = 0;

  for (let d = startDate; d <= endDate; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split('T')[0];
    const dayMeds = get().getMedicinesForDate(dateStr);
    const dayLogs = state.logs.filter(log => log.date === dateStr);

    dayMeds.forEach(med => {
      med.times.forEach(time => {
        totalDoses++;
        const log = dayLogs.find(l => l.medicineId === med.id && l.time === time);
        if (log?.taken) takenDoses++;
      });
    });
  }

  return totalDoses > 0 ? takenDoses / totalDoses : 1;
};

export const selectUpcomingDoses = (state: MedicineState, hours = 4) => {
  return get().getUpcomingReminders(hours);
};
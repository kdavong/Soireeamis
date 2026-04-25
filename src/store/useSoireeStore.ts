import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Soiree, Friend, Activity, Expense } from '../types';

interface SoireeStore {
  soirees: Soiree[];
  addSoiree: (soiree: Omit<Soiree, 'id' | 'createdAt'>) => string;
  updateSoiree: (id: string, updates: Partial<Soiree>) => void;
  deleteSoiree: (id: string) => void;
  addParticipant: (soireeId: string, friend: Omit<Friend, 'id'>) => void;
  removeParticipant: (soireeId: string, friendId: string) => void;
  addActivity: (soireeId: string, activity: Omit<Activity, 'id'>) => void;
  updateActivity: (soireeId: string, activityId: string, updates: Partial<Activity>) => void;
  removeActivity: (soireeId: string, activityId: string) => void;
  addExpense: (soireeId: string, expense: Omit<Expense, 'id'>) => void;
  removeExpense: (soireeId: string, expenseId: string) => void;
}

function uid(): string {
  return crypto.randomUUID();
}

export const useSoireeStore = create<SoireeStore>()(
  persist(
    (set) => ({
      soirees: [],

      addSoiree: (data) => {
        const id = uid();
        set((state) => ({
          soirees: [
            ...state.soirees,
            { ...data, id, createdAt: new Date().toISOString() },
          ],
        }));
        return id;
      },

      updateSoiree: (id, updates) => {
        set((state) => ({
          soirees: state.soirees.map((s) => (s.id === id ? { ...s, ...updates } : s)),
        }));
      },

      deleteSoiree: (id) => {
        set((state) => ({
          soirees: state.soirees.filter((s) => s.id !== id),
        }));
      },

      addParticipant: (soireeId, friendData) => {
        const friend: Friend = { ...friendData, id: uid() };
        set((state) => ({
          soirees: state.soirees.map((s) =>
            s.id === soireeId
              ? { ...s, participants: [...s.participants, friend] }
              : s,
          ),
        }));
      },

      removeParticipant: (soireeId, friendId) => {
        set((state) => ({
          soirees: state.soirees.map((s) =>
            s.id === soireeId
              ? {
                  ...s,
                  participants: s.participants.filter((p) => p.id !== friendId),
                  depenses: s.depenses.map((d) => ({
                    ...d,
                    repartiEntre: d.repartiEntre.filter((id) => id !== friendId),
                  })),
                }
              : s,
          ),
        }));
      },

      addActivity: (soireeId, activityData) => {
        const activity: Activity = { ...activityData, id: uid() };
        set((state) => ({
          soirees: state.soirees.map((s) =>
            s.id === soireeId
              ? { ...s, activites: [...s.activites, activity] }
              : s,
          ),
        }));
      },

      updateActivity: (soireeId, activityId, updates) => {
        set((state) => ({
          soirees: state.soirees.map((s) =>
            s.id === soireeId
              ? {
                  ...s,
                  activites: s.activites.map((a) =>
                    a.id === activityId ? { ...a, ...updates } : a,
                  ),
                }
              : s,
          ),
        }));
      },

      removeActivity: (soireeId, activityId) => {
        set((state) => ({
          soirees: state.soirees.map((s) =>
            s.id === soireeId
              ? { ...s, activites: s.activites.filter((a) => a.id !== activityId) }
              : s,
          ),
        }));
      },

      addExpense: (soireeId, expenseData) => {
        const expense: Expense = { ...expenseData, id: uid() };
        set((state) => ({
          soirees: state.soirees.map((s) =>
            s.id === soireeId
              ? { ...s, depenses: [...s.depenses, expense] }
              : s,
          ),
        }));
      },

      removeExpense: (soireeId, expenseId) => {
        set((state) => ({
          soirees: state.soirees.map((s) =>
            s.id === soireeId
              ? { ...s, depenses: s.depenses.filter((d) => d.id !== expenseId) }
              : s,
          ),
        }));
      },
    }),
    {
      name: 'soireeamis-storage',
    },
  ),
);

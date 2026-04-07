import { useCallback, useState } from "react";
import {
  type Habit,
  type HabitCompletion,
  type User,
  getHabitCompletions,
  getHabits,
  saveHabitCompletions,
  saveHabits,
} from "../lib/storage";

const todayStr = () => new Date().toISOString().split("T")[0];

export function useHabits(user: User) {
  const [habits, setHabits] = useState<Habit[]>(() =>
    getHabits().filter((h) => h.userId === user.id),
  );
  const [completions, setCompletions] = useState<HabitCompletion[]>(() =>
    getHabitCompletions(),
  );

  const today = todayStr();

  const todayCompletions = completions.filter(
    (c) => c.userId === user.id && c.date === today,
  );
  const completedIds = new Set(todayCompletions.map((c) => c.habitId));

  const toggleHabit = useCallback(
    (habitId: string) => {
      const all = getHabitCompletions();
      const exists = all.find(
        (c) =>
          c.habitId === habitId &&
          c.userId === user.id &&
          c.date === todayStr(),
      );
      let updated: HabitCompletion[];
      if (exists) {
        updated = all.filter(
          (c) =>
            !(
              c.habitId === habitId &&
              c.userId === user.id &&
              c.date === todayStr()
            ),
        );
      } else {
        updated = [...all, { habitId, userId: user.id, date: todayStr() }];
      }
      saveHabitCompletions(updated);
      setCompletions(updated);
    },
    [user.id],
  );

  const addHabit = useCallback(
    (name: string) => {
      const all = getHabits();
      const newHabit: Habit = {
        id: crypto.randomUUID(),
        userId: user.id,
        name,
        isCustom: true,
        createdAt: new Date().toISOString(),
      };
      const updated = [...all, newHabit];
      saveHabits(updated);
      setHabits(updated.filter((h) => h.userId === user.id));
    },
    [user.id],
  );

  const removeHabit = useCallback(
    (id: string) => {
      const all = getHabits();
      const updated = all.filter((h) => h.id !== id);
      saveHabits(updated);
      setHabits(updated.filter((h) => h.userId === user.id));
    },
    [user.id],
  );

  function getStreak(habitId: string): number {
    const userCompletions = completions.filter(
      (c) => c.habitId === habitId && c.userId === user.id,
    );
    const dates = new Set(userCompletions.map((c) => c.date));
    let streak = 0;
    const d = new Date();
    while (true) {
      const ds = d.toISOString().split("T")[0];
      if (dates.has(ds)) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  return {
    habits,
    completedIds,
    toggleHabit,
    addHabit,
    removeHabit,
    getStreak,
  };
}

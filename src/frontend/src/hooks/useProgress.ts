import { useCallback } from "react";
import { CATEGORIES } from "../lib/data";
import {
  type User,
  getFitnessCompletions,
  getHabitCompletions,
  getHabits,
  getSteps,
  saveFitnessCompletions,
  saveHabitCompletions,
  saveSteps,
} from "../lib/storage";

export interface DayProgress {
  day: string;
  habitPct: number;
  fitnessPct: number;
  overall: number;
}

export function useProgress(user: User) {
  const habits = getHabits().filter((h) => h.userId === user.id);
  const habitCompletions = getHabitCompletions().filter(
    (c) => c.userId === user.id,
  );
  const fitnessCompletions = getFitnessCompletions().filter(
    (c) => c.userId === user.id,
  );
  const totalExercises = CATEGORIES.reduce(
    (sum, cat) => sum + cat.exercises.length,
    0,
  );

  const today = new Date().toISOString().split("T")[0];

  const todayHabitDone = habitCompletions.filter(
    (c) => c.date === today,
  ).length;
  const todayHabitPct =
    habits.length > 0 ? Math.round((todayHabitDone / habits.length) * 100) : 0;
  const todayFitnessDone = fitnessCompletions.filter(
    (c) => c.date === today,
  ).length;
  const todayFitnessPct =
    totalExercises > 0
      ? Math.round((todayFitnessDone / totalExercises) * 100)
      : 0;

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const weeklyData: DayProgress[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const ds = d.toISOString().split("T")[0];
    const dayOfWeek = weekDays[d.getDay() === 0 ? 6 : d.getDay() - 1];
    const hDone = habitCompletions.filter((c) => c.date === ds).length;
    const hPct =
      habits.length > 0 ? Math.round((hDone / habits.length) * 100) : 0;
    const fDone = fitnessCompletions.filter((c) => c.date === ds).length;
    const fPct =
      totalExercises > 0 ? Math.round((fDone / totalExercises) * 100) : 0;
    weeklyData.push({
      day: dayOfWeek,
      habitPct: hPct,
      fitnessPct: fPct,
      overall: Math.round((hPct + fPct) / 2),
    });
  }

  function calcStreak(): number {
    let streak = 0;
    const d = new Date();
    while (true) {
      const ds = d.toISOString().split("T")[0];
      const hDone = habitCompletions.filter((c) => c.date === ds).length;
      const fDone = fitnessCompletions.filter((c) => c.date === ds).length;
      if (hDone > 0 || fDone > 0) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function calcLongestStreak(): number {
    const allDates = new Set([
      ...habitCompletions.map((c) => c.date),
      ...fitnessCompletions.map((c) => c.date),
    ]);
    const sorted = Array.from(allDates).sort();
    let longest = 0;
    let current = 0;
    let prev: string | null = null;
    for (const ds of sorted) {
      if (prev) {
        const prevD = new Date(prev);
        const currD = new Date(ds);
        const diff =
          (currD.getTime() - prevD.getTime()) / (1000 * 60 * 60 * 24);
        if (diff === 1) {
          current++;
        } else {
          current = 1;
        }
      } else {
        current = 1;
      }
      longest = Math.max(longest, current);
      prev = ds;
    }
    return longest;
  }

  function calcConsistency(): number {
    let goodDays = 0;
    for (let i = 0; i < 30; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const ds = d.toISOString().split("T")[0];
      const hDone = habitCompletions.filter((c) => c.date === ds).length;
      const fDone = fitnessCompletions.filter((c) => c.date === ds).length;
      const hPct = habits.length > 0 ? (hDone / habits.length) * 100 : 0;
      const fPct = totalExercises > 0 ? (fDone / totalExercises) * 100 : 0;
      if ((hPct + fPct) / 2 > 50) goodDays++;
    }
    return Math.round((goodDays / 30) * 100);
  }

  const resetProgress = useCallback(() => {
    const allHC = getHabitCompletions().filter((c) => c.userId !== user.id);
    saveHabitCompletions(allHC);
    const allFC = getFitnessCompletions().filter((c) => c.userId !== user.id);
    saveFitnessCompletions(allFC);
    const allSteps = getSteps().filter((s) => s.userId !== user.id);
    saveSteps(allSteps);
    window.location.reload();
  }, [user.id]);

  return {
    todayHabitPct,
    todayFitnessPct,
    todayHabitDone,
    todayFitnessDone,
    habits,
    totalExercises,
    weeklyData,
    currentStreak: calcStreak(),
    longestStreak: calcLongestStreak(),
    consistencyScore: calcConsistency(),
    resetProgress,
  };
}

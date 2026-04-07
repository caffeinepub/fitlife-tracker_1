import { useCallback, useState } from "react";
import { CATEGORIES } from "../lib/data";
import {
  type FitnessCompletion,
  type StepEntry,
  type User,
  getFitnessCompletions,
  getSteps,
  saveFitnessCompletions,
  saveSteps,
} from "../lib/storage";

const todayStr = () => new Date().toISOString().split("T")[0];

export function useFitness(user: User) {
  const [completions, setCompletions] = useState<FitnessCompletion[]>(() =>
    getFitnessCompletions(),
  );
  const [stepsData, setStepsData] = useState<StepEntry[]>(() => getSteps());

  const today = todayStr();
  const todayCompletions = completions.filter(
    (c) => c.userId === user.id && c.date === today,
  );
  const completedExercises = new Set(todayCompletions.map((c) => c.exerciseId));

  const totalExercises = CATEGORIES.reduce(
    (sum, cat) => sum + cat.exercises.length,
    0,
  );

  const todaySteps =
    stepsData.find((s) => s.userId === user.id && s.date === today)?.steps ?? 0;

  const toggleExercise = useCallback(
    (exerciseId: string) => {
      const all = getFitnessCompletions();
      const t = todayStr();
      const exists = all.find(
        (c) =>
          c.exerciseId === exerciseId && c.userId === user.id && c.date === t,
      );
      let updated: FitnessCompletion[];
      if (exists) {
        updated = all.filter(
          (c) =>
            !(
              c.exerciseId === exerciseId &&
              c.userId === user.id &&
              c.date === t
            ),
        );
      } else {
        updated = [...all, { exerciseId, userId: user.id, date: t }];
      }
      saveFitnessCompletions(updated);
      setCompletions(updated);
    },
    [user.id],
  );

  const updateSteps = useCallback(
    (steps: number) => {
      const all = getSteps();
      const t = todayStr();
      const filtered = all.filter(
        (s) => !(s.userId === user.id && s.date === t),
      );
      const updated = [...filtered, { userId: user.id, date: t, steps }];
      saveSteps(updated);
      setStepsData(updated);
    },
    [user.id],
  );

  return {
    completedExercises,
    completedCount: completedExercises.size,
    totalExercises,
    todaySteps,
    toggleExercise,
    updateSteps,
  };
}

export interface User {
  id: string;
  username: string;
  email?: string;
  passwordHash: string;
  createdAt: string;
}

export interface Habit {
  id: string;
  userId: string;
  name: string;
  icon?: string;
  isCustom: boolean;
  createdAt: string;
}

export interface HabitCompletion {
  habitId: string;
  userId: string;
  date: string;
}

export interface FitnessCompletion {
  exerciseId: string;
  userId: string;
  date: string;
}

export interface StepEntry {
  userId: string;
  date: string;
  steps: number;
}

const KEYS = {
  USERS: "fitlife_users",
  CURRENT_USER: "fitlife_current_user",
  HABITS: "fitlife_habits",
  HABIT_COMPLETIONS: "fitlife_habit_completions",
  FITNESS_COMPLETIONS: "fitlife_fitness_completions",
  STEPS: "fitlife_steps",
  DARK_MODE: "fitlife_dark_mode",
};

function read<T>(key: string, fallback: T): T {
  try {
    const val = localStorage.getItem(key);
    return val ? (JSON.parse(val) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export function simpleHash(s: string): string {
  return btoa(`${s.split("").reverse().join("")}fitlife_salt`);
}

export const getUsers = (): User[] => read<User[]>(KEYS.USERS, []);
export const saveUsers = (users: User[]): void => write(KEYS.USERS, users);

export const getCurrentUser = (): User | null =>
  read<User | null>(KEYS.CURRENT_USER, null);
export const setCurrentUser = (user: User): void =>
  write(KEYS.CURRENT_USER, user);
export const clearCurrentUser = (): void =>
  localStorage.removeItem(KEYS.CURRENT_USER);

export const getHabits = (): Habit[] => read<Habit[]>(KEYS.HABITS, []);
export const saveHabits = (habits: Habit[]): void => write(KEYS.HABITS, habits);

export const getHabitCompletions = (): HabitCompletion[] =>
  read<HabitCompletion[]>(KEYS.HABIT_COMPLETIONS, []);
export const saveHabitCompletions = (c: HabitCompletion[]): void =>
  write(KEYS.HABIT_COMPLETIONS, c);

export const getFitnessCompletions = (): FitnessCompletion[] =>
  read<FitnessCompletion[]>(KEYS.FITNESS_COMPLETIONS, []);
export const saveFitnessCompletions = (c: FitnessCompletion[]): void =>
  write(KEYS.FITNESS_COMPLETIONS, c);

export const getSteps = (): StepEntry[] => read<StepEntry[]>(KEYS.STEPS, []);
export const saveSteps = (steps: StepEntry[]): void => write(KEYS.STEPS, steps);

export const getDarkMode = (): boolean => read<boolean>(KEYS.DARK_MODE, false);
export const saveDarkMode = (dark: boolean): void =>
  write(KEYS.DARK_MODE, dark);

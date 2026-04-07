import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Flame, RefreshCw, Target, Trophy } from "lucide-react";
import { useState } from "react";
import { WeeklyBarChart } from "../components/WeeklyBarChart";
import { useHabits } from "../hooks/useHabits";
import { useProgress } from "../hooks/useProgress";
import type { User } from "../lib/storage";

interface Props {
  user: User;
}

export function ProgressPage({ user }: Props) {
  const {
    todayHabitPct,
    todayFitnessPct,
    todayHabitDone,
    todayFitnessDone,
    habits,
    totalExercises,
    weeklyData,
    currentStreak,
    longestStreak,
    consistencyScore,
    resetProgress,
  } = useProgress(user);
  const { getStreak } = useHabits(user);
  const [resetOpen, setResetOpen] = useState(false);

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          {
            label: "Current Streak",
            value: `${currentStreak}d`,
            icon: <Flame size={20} className="text-orange-500" />,
            iconBg: "bg-orange-50 dark:bg-orange-500/10",
          },
          {
            label: "Longest Streak",
            value: `${longestStreak}d`,
            icon: <Trophy size={20} className="text-green-fit" />,
            iconBg: "bg-green-fit/10",
          },
          {
            label: "Consistency",
            value: `${consistencyScore}%`,
            icon: <Target size={20} className="text-violet-500" />,
            iconBg: "bg-violet-50 dark:bg-violet-500/10",
          },
        ].map(({ label, value, icon, iconBg }) => (
          <div
            key={label}
            className="bg-card rounded-2xl p-5 border border-border shadow-card flex flex-col items-center text-center gap-3"
          >
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center ${iconBg}`}
            >
              {icon}
            </div>
            <div className="font-bold text-foreground text-2xl font-display">
              {value}
            </div>
            <div className="text-muted-foreground text-xs">{label}</div>
          </div>
        ))}
      </div>

      {/* Daily progress */}
      <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
        <h3 className="font-semibold text-foreground mb-5">
          Today&apos;s Progress
        </h3>
        <div className="space-y-5">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Habits</span>
              <span className="text-foreground font-medium">
                {todayHabitDone}/{habits.length}{" "}
                <span className="text-muted-foreground">
                  ({todayHabitPct}%)
                </span>
              </span>
            </div>
            <div className="h-2.5 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-green-fit rounded-full transition-all duration-500"
                style={{ width: `${todayHabitPct}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Fitness</span>
              <span className="text-foreground font-medium">
                {todayFitnessDone}/{totalExercises}{" "}
                <span className="text-muted-foreground">
                  ({todayFitnessPct}%)
                </span>
              </span>
            </div>
            <div className="h-2.5 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-green-fit rounded-full transition-all duration-500"
                style={{ width: `${todayFitnessPct}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Overall</span>
              <span className="font-medium text-green-fit">
                {Math.round((todayHabitPct + todayFitnessPct) / 2)}%
              </span>
            </div>
            <div className="h-2.5 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-green-fit rounded-full transition-all duration-500"
                style={{
                  width: `${Math.round((todayHabitPct + todayFitnessPct) / 2)}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Weekly chart */}
      <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
        <h3 className="font-semibold text-foreground mb-5">Weekly Overview</h3>
        <WeeklyBarChart data={weeklyData} height={180} />
      </div>

      {/* Per-habit streaks */}
      {habits.length > 0 && (
        <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
          <h3 className="font-semibold text-foreground mb-4">Habit Streaks</h3>
          <div className="space-y-3">
            {habits.map((habit) => {
              const streak = getStreak(habit.id);
              return (
                <div
                  key={habit.id}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-foreground">
                    {habit.icon && <span className="mr-1.5">{habit.icon}</span>}
                    {habit.name}
                  </span>
                  {streak > 0 ? (
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-50 dark:bg-orange-500/10 text-orange-500 text-xs font-semibold">
                      <Flame size={10} /> {streak} day{streak !== 1 ? "s" : ""}
                    </div>
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      No streak
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Reset */}
      <div className="bg-card rounded-2xl p-5 border border-destructive/20 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-foreground">Reset Progress</h3>
            <p className="text-muted-foreground text-xs mt-1">
              Clear all completions. Your habits and exercises will be kept.
            </p>
          </div>
          <AlertDialog open={resetOpen} onOpenChange={setResetOpen}>
            <AlertDialogTrigger asChild>
              <Button
                data-ocid="progress.reset.open_modal_button"
                variant="outline"
                className="border-destructive/30 text-destructive hover:bg-destructive/10 gap-2"
              >
                <RefreshCw size={14} /> Reset
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent data-ocid="progress.reset.dialog">
              <AlertDialogHeader>
                <AlertDialogTitle>Reset all progress?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete all your habit completions,
                  exercise logs, and step records. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel data-ocid="progress.reset.cancel_button">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  data-ocid="progress.reset.confirm_button"
                  onClick={resetProgress}
                  className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                >
                  Yes, reset everything
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
}

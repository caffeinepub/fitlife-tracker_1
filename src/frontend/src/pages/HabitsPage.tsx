import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, Flame, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useHabits } from "../hooks/useHabits";
import type { User } from "../lib/storage";

interface Props {
  user: User;
}

export function HabitsPage({ user }: Props) {
  const {
    habits,
    completedIds,
    toggleHabit,
    addHabit,
    removeHabit,
    getStreak,
  } = useHabits(user);
  const [newHabit, setNewHabit] = useState("");

  const handleAdd = () => {
    const trimmed = newHabit.trim();
    if (!trimmed) return;
    addHabit(trimmed);
    setNewHabit("");
  };

  const pct =
    habits.length > 0
      ? Math.round((completedIds.size / habits.length) * 100)
      : 0;
  const predefined = habits.filter((h) => !h.isCustom);
  const custom = habits.filter((h) => h.isCustom);

  return (
    <div className="space-y-5 max-w-2xl mx-auto">
      {/* Header stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Total Habits", value: habits.length },
          { label: "Completed Today", value: completedIds.size },
          { label: "Completion Rate", value: `${pct}%` },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="bg-card rounded-2xl p-4 border border-border shadow-card text-center"
          >
            <div className="text-xl font-bold text-foreground font-display">
              {value}
            </div>
            <div className="text-muted-foreground text-xs mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Add habit */}
      <div className="bg-card rounded-2xl p-4 border border-border shadow-card flex gap-3">
        <Input
          data-ocid="habits.add.input"
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Add a custom habit..."
          className="flex-1"
        />
        <Button
          type="button"
          data-ocid="habits.add.button"
          onClick={handleAdd}
          className="bg-green-fit hover:bg-green-dark text-white rounded-xl gap-1.5"
        >
          <Plus size={16} /> Add
        </Button>
      </div>

      {/* Predefined habits */}
      {predefined.length > 0 && (
        <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <CheckCircle2 size={17} className="text-green-fit" />
            Daily Habits
          </h3>
          <div className="space-y-1">
            {predefined.map((habit, idx) => {
              const done = completedIds.has(habit.id);
              const streak = getStreak(habit.id);
              return (
                <div
                  key={habit.id}
                  data-ocid={`habits.item.${idx + 1}`}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                    done ? "bg-green-fit/5" : "hover:bg-muted/50"
                  }`}
                >
                  <button
                    type="button"
                    data-ocid={`habits.checkbox.${idx + 1}`}
                    onClick={() => toggleHabit(habit.id)}
                    aria-label={`Toggle ${habit.name}`}
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                      done
                        ? "bg-green-fit border-green-fit"
                        : "border-border hover:border-green-fit"
                    }`}
                  >
                    {done && (
                      <svg
                        role="img"
                        aria-label="Completed"
                        width="10"
                        height="8"
                        viewBox="0 0 10 8"
                        fill="none"
                      >
                        <path
                          d="M1 4l3 3 5-6"
                          stroke="white"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                  <span className="text-base mr-1">{habit.icon ?? "📌"}</span>
                  <span
                    className={`flex-1 text-sm ${
                      done
                        ? "line-through text-muted-foreground"
                        : "text-foreground"
                    }`}
                  >
                    {habit.name}
                  </span>
                  {streak > 0 && (
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-500/10 text-orange-500 text-xs font-semibold">
                      <Flame size={10} /> {streak}d
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Custom habits */}
      {custom.length > 0 && (
        <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
          <h3 className="font-semibold text-foreground mb-4">Custom Habits</h3>
          <div className="space-y-1">
            {custom.map((habit, idx) => {
              const done = completedIds.has(habit.id);
              const streak = getStreak(habit.id);
              return (
                <div
                  key={habit.id}
                  data-ocid={`habits.custom.item.${idx + 1}`}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                    done ? "bg-green-fit/5" : "hover:bg-muted/50"
                  }`}
                >
                  <button
                    type="button"
                    data-ocid={`habits.custom.checkbox.${idx + 1}`}
                    onClick={() => toggleHabit(habit.id)}
                    aria-label={`Toggle ${habit.name}`}
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                      done
                        ? "bg-green-fit border-green-fit"
                        : "border-border hover:border-green-fit"
                    }`}
                  >
                    {done && (
                      <svg
                        role="img"
                        aria-label="Completed"
                        width="10"
                        height="8"
                        viewBox="0 0 10 8"
                        fill="none"
                      >
                        <path
                          d="M1 4l3 3 5-6"
                          stroke="white"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                  <span
                    className={`flex-1 text-sm ${
                      done
                        ? "line-through text-muted-foreground"
                        : "text-foreground"
                    }`}
                  >
                    {habit.name}
                  </span>
                  {streak > 0 && (
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-500/10 text-orange-500 text-xs font-semibold">
                      <Flame size={10} /> {streak}d
                    </div>
                  )}
                  <button
                    type="button"
                    data-ocid={`habits.custom.delete_button.${idx + 1}`}
                    onClick={() => removeHabit(habit.id)}
                    className="p-1.5 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
                    aria-label={`Delete ${habit.name}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Overall progress */}
      <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
        <div className="flex justify-between text-sm mb-3">
          <span className="text-muted-foreground font-medium">
            Today&apos;s Overall Progress
          </span>
          <span className="font-bold text-foreground">
            {completedIds.size}/{habits.length} habits
          </span>
        </div>
        <div className="h-2.5 bg-border rounded-full overflow-hidden">
          <div
            className="h-full bg-green-fit rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="text-muted-foreground text-xs mt-2">{pct}% complete</p>
      </div>
    </div>
  );
}

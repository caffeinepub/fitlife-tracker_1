import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, Flame, Footprints, Heart, Wind, Zap } from "lucide-react";
import { useState } from "react";
import { useFitness } from "../hooks/useFitness";
import { CATEGORIES } from "../lib/data";
import type { User } from "../lib/storage";

interface Props {
  user: User;
}

const CATEGORY_ICONS: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  "belly-fat": Flame,
  abs: Zap,
  cardio: Heart,
  yoga: Wind,
};

const CATEGORY_COLORS: Record<string, string> = {
  "belly-fat": "text-orange-500",
  abs: "text-green-fit",
  cardio: "text-red-500",
  yoga: "text-violet-500",
};

const CATEGORY_BG: Record<string, string> = {
  "belly-fat": "bg-orange-50 dark:bg-orange-500/10",
  abs: "bg-green-fit/10",
  cardio: "bg-red-50 dark:bg-red-500/10",
  yoga: "bg-violet-50 dark:bg-violet-500/10",
};

export function FitnessPage({ user }: Props) {
  const {
    completedExercises,
    completedCount,
    totalExercises,
    todaySteps,
    toggleExercise,
    updateSteps,
  } = useFitness(user);
  const [activeTab, setActiveTab] = useState("belly-fat");
  const [stepInput, setStepInput] = useState(String(todaySteps));

  const activeCategory = CATEGORIES.find((c) => c.id === activeTab)!;
  const catDone = activeCategory.exercises.filter((e) =>
    completedExercises.has(e.id),
  ).length;
  const fitnessPct =
    totalExercises > 0
      ? Math.round((completedCount / totalExercises) * 100)
      : 0;

  const handleStepSave = () => {
    const val = Number.parseInt(stepInput, 10);
    if (!Number.isNaN(val) && val >= 0) updateSteps(val);
  };

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        {[
          {
            label: "Exercises Done",
            value: `${completedCount}/${totalExercises}`,
            cls: "text-foreground",
          },
          {
            label: "Completion",
            value: `${fitnessPct}%`,
            cls: "text-green-fit",
          },
          {
            label: "Steps Today",
            value: todaySteps.toLocaleString(),
            cls: "text-foreground",
          },
        ].map(({ label, value, cls }) => (
          <div
            key={label}
            className="bg-card rounded-2xl p-4 border border-border shadow-card text-center"
          >
            <div className={`text-xl font-bold font-display ${cls}`}>
              {value}
            </div>
            <div className="text-muted-foreground text-xs mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Step Tracker */}
      <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
        <div className="flex items-center gap-2 mb-4">
          <Footprints size={18} className="text-green-fit" />
          <h3 className="font-semibold text-foreground">Step Tracker</h3>
          <span className="text-muted-foreground text-xs ml-auto">
            Goal: 10,000 steps
          </span>
        </div>
        <div className="flex gap-3 mb-4">
          <Input
            data-ocid="fitness.steps.input"
            type="number"
            value={stepInput}
            onChange={(e) => setStepInput(e.target.value)}
            placeholder="Enter steps"
            className="flex-1"
          />
          <Button
            type="button"
            data-ocid="fitness.steps.save_button"
            onClick={handleStepSave}
            className="bg-green-fit hover:bg-green-dark text-white rounded-xl"
          >
            Save
          </Button>
        </div>
        <div>
          <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
            <span>{todaySteps.toLocaleString()} steps</span>
            <span>
              {Math.min(100, Math.round((todaySteps / 10000) * 100))}%
            </span>
          </div>
          <div className="h-2.5 bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-green-fit rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(100, (todaySteps / 10000) * 100)}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="bg-card rounded-2xl border border-border shadow-card overflow-hidden">
        <div className="flex overflow-x-auto border-b border-border">
          {CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const colorCls = CATEGORY_COLORS[cat.id];
            const isActive = activeTab === cat.id;
            const done = cat.exercises.filter((e) =>
              completedExercises.has(e.id),
            ).length;
            return (
              <button
                key={cat.id}
                type="button"
                data-ocid={`fitness.${cat.id}.tab`}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 border-b-2 ${
                  isActive
                    ? `border-b-2 ${colorCls} border-current bg-muted/30`
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {Icon && (
                  <Icon size={14} className={isActive ? colorCls : ""} />
                )}
                {cat.name}
                <span
                  className={`px-1.5 py-0.5 rounded-full text-xs ${
                    isActive
                      ? `${CATEGORY_BG[cat.id]} ${colorCls}`
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {done}/{cat.exercises.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Exercises */}
        <div className="p-5 space-y-2">
          <p className="text-muted-foreground text-sm mb-3">
            {catDone}/{activeCategory.exercises.length} completed
          </p>
          {activeCategory.exercises.map((exercise, idx) => {
            const done = completedExercises.has(exercise.id);
            const colorCls = CATEGORY_COLORS[exercise.category];
            const bgCls = CATEGORY_BG[exercise.category];
            return (
              <button
                key={exercise.id}
                type="button"
                data-ocid={`fitness.exercise.item.${idx + 1}`}
                className={`flex items-center gap-4 p-4 rounded-xl transition-all cursor-pointer w-full text-left border ${
                  done
                    ? "border-green-fit/20 bg-green-fit/5"
                    : "border-border hover:border-border hover:bg-muted/30"
                }`}
                onClick={() => toggleExercise(exercise.id)}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                    done ? "bg-green-fit" : bgCls
                  }`}
                >
                  {done ? (
                    <Check size={16} className="text-white" />
                  ) : (
                    <span className={`text-xs font-bold ${colorCls}`}>
                      {idx + 1}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div
                    className={`text-sm font-medium ${
                      done
                        ? "line-through text-muted-foreground"
                        : "text-foreground"
                    }`}
                  >
                    {exercise.name}
                  </div>
                  <div className="text-muted-foreground text-xs mt-0.5 truncate">
                    {exercise.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

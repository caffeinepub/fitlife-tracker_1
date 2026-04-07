import {
  ArrowRight,
  Bell,
  CheckSquare,
  Dumbbell,
  Flame,
  Quote,
  TrendingUp,
} from "lucide-react";
import { useMemo } from "react";
import type { Page } from "../App";
import { WeeklyBarChart } from "../components/WeeklyBarChart";
import { useFitness } from "../hooks/useFitness";
import { useHabits } from "../hooks/useHabits";
import { useProgress } from "../hooks/useProgress";
import { MOTIVATIONAL_QUOTES } from "../lib/data";
import type { User } from "../lib/storage";

interface Props {
  user: User;
  onNavigate: (p: Page) => void;
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
}

function getDailyQuote() {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
      86400000,
  );
  return MOTIVATIONAL_QUOTES[dayOfYear % MOTIVATIONAL_QUOTES.length];
}

export function DashboardPage({ user, onNavigate }: Props) {
  const { habits, completedIds, toggleHabit } = useHabits(user);
  const { completedCount, totalExercises, todaySteps } = useFitness(user);
  const { currentStreak, weeklyData, todayFitnessPct } = useProgress(user);

  const quote = useMemo(() => getDailyQuote(), []);

  const dateStr = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const habitPct =
    habits.length > 0
      ? Math.round((completedIds.size / habits.length) * 100)
      : 0;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Greeting */}
      <div>
        <h2 className="text-2xl lg:text-3xl font-bold text-foreground font-display">
          {getGreeting()}, {user.username}! 💪
        </h2>
        <p className="text-muted-foreground text-sm mt-1">{dateStr}</p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-3 gap-3 lg:gap-4">
        {[
          {
            label: "Active Streak",
            value: `${currentStreak}d`,
            icon: <Flame size={18} className="text-orange-500" />,
            iconBg: "bg-orange-50 dark:bg-orange-500/10",
          },
          {
            label: "Habits Today",
            value: `${completedIds.size}/${habits.length}`,
            icon: <CheckSquare size={18} className="text-green-fit" />,
            iconBg: "bg-green-fit/10",
          },
          {
            label: "Steps Today",
            value: todaySteps.toLocaleString(),
            icon: <TrendingUp size={18} className="text-blue-500" />,
            iconBg: "bg-blue-50 dark:bg-blue-500/10",
          },
        ].map(({ label, value, icon, iconBg }) => (
          <div
            key={label}
            className="bg-card rounded-2xl p-4 border border-border shadow-card flex flex-col items-center text-center gap-2"
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${iconBg}`}
            >
              {icon}
            </div>
            <div className="font-bold text-foreground text-xl lg:text-2xl font-display">
              {value}
            </div>
            <div className="text-muted-foreground text-xs">{label}</div>
          </div>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Today's Habits */}
        <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">
              Today&apos;s Habits
            </h3>
            <button
              type="button"
              data-ocid="dashboard.habits.link"
              onClick={() => onNavigate("habits")}
              className="flex items-center gap-1 text-xs text-green-fit hover:text-green-dark transition-colors"
            >
              View All <ArrowRight size={12} />
            </button>
          </div>
          <div className="space-y-3 mb-4">
            {habits.slice(0, 3).map((habit, idx) => {
              const done = completedIds.has(habit.id);
              return (
                <div key={habit.id} className="flex items-center gap-3">
                  <button
                    type="button"
                    data-ocid={`dashboard.habit.checkbox.${idx + 1}`}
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
                    className={`text-sm ${
                      done
                        ? "line-through text-muted-foreground"
                        : "text-foreground"
                    }`}
                  >
                    {habit.icon && <span className="mr-1.5">{habit.icon}</span>}
                    {habit.name}
                  </span>
                </div>
              );
            })}
          </div>
          <div>
            <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
              <span>Progress</span>
              <span>{habitPct}%</span>
            </div>
            <div className="h-1.5 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-green-fit rounded-full transition-all duration-500"
                style={{ width: `${habitPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Fitness Summary */}
        <div className="bg-card rounded-2xl p-5 border border-border shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Fitness Summary</h3>
            <Dumbbell size={16} className="text-green-fit" />
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground text-sm">
                Exercises completed
              </span>
              <span className="font-bold text-foreground">
                {completedCount}/{totalExercises}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground text-sm">Steps today</span>
              <span className="font-bold text-foreground">
                {todaySteps.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground text-sm">
                Fitness progress
              </span>
              <span className="font-bold text-green-fit">
                {todayFitnessPct}%
              </span>
            </div>
          </div>
          <div className="mt-4 h-1.5 bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-green-fit rounded-full transition-all duration-500"
              style={{ width: `${todayFitnessPct}%` }}
            />
          </div>
          <button
            type="button"
            data-ocid="dashboard.fitness.link"
            onClick={() => onNavigate("fitness")}
            className="mt-4 flex items-center gap-1 text-xs text-green-fit hover:text-green-dark transition-colors"
          >
            Go to Fitness <ArrowRight size={12} />
          </button>
        </div>

        {/* Streak Card */}
        <div className="bg-card rounded-2xl p-5 border border-border shadow-card flex flex-col items-center justify-center text-center">
          <div className="text-5xl mb-2">🔥</div>
          <div className="font-bold text-foreground text-4xl font-display">
            {currentStreak}
          </div>
          <div className="text-muted-foreground text-sm mt-1">Day Streak</div>
          <div className="mt-2 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-500/10 text-orange-500 text-xs font-semibold">
            {currentStreak > 0 ? "Keep it up!" : "Start today!"}
          </div>
        </div>

        {/* Weekly Progress Chart */}
        <div className="bg-card rounded-2xl p-5 border border-border shadow-card md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Weekly Progress</h3>
            <TrendingUp size={16} className="text-green-fit" />
          </div>
          <WeeklyBarChart data={weeklyData} />
        </div>

        {/* Motivational Quote */}
        <div className="bg-navy dark:bg-navy-deep rounded-2xl p-5 border border-navy-light shadow-navy">
          <div className="flex items-center gap-2 mb-3">
            <Quote size={16} className="text-green-fit" />
            <span className="font-semibold text-white text-sm">
              Daily Motivation
            </span>
          </div>
          <p className="text-white/70 text-sm italic leading-relaxed">
            &ldquo;{quote}&rdquo;
          </p>
          <p className="text-white/30 text-xs mt-3">&mdash; FitLife</p>
        </div>
      </div>

      {/* Reminder banner */}
      <div className="bg-green-fit/5 border border-green-fit/20 rounded-2xl p-4 flex items-center gap-4">
        <Bell size={18} className="text-green-fit flex-shrink-0" />
        <div>
          <p className="text-foreground text-sm font-medium">Daily Reminder</p>
          <p className="text-muted-foreground text-xs">
            Don&apos;t forget to log your habits and exercises today.
            Consistency is the key to success!
          </p>
        </div>
      </div>

      <footer className="text-center text-muted-foreground text-xs py-4">
        &copy; {new Date().getFullYear()}. Built with{" "}
        <span className="text-green-fit">&hearts;</span> using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-fit hover:underline"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}

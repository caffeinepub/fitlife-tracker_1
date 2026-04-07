import { Button } from "@/components/ui/button";
import { Calendar, CheckSquare, Dumbbell, Flame, LogOut } from "lucide-react";
import { useProgress } from "../hooks/useProgress";
import {
  type User,
  getFitnessCompletions,
  getHabitCompletions,
} from "../lib/storage";

interface Props {
  user: User;
  onLogout: () => void;
}

export function ProfilePage({ user, onLogout }: Props) {
  const { currentStreak, longestStreak } = useProgress(user);
  const totalHabitCompletions = getHabitCompletions().filter(
    (c) => c.userId === user.id,
  ).length;
  const totalFitnessCompletions = getFitnessCompletions().filter(
    (c) => c.userId === user.id,
  ).length;

  const memberSince = new Date(user.createdAt).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-5 max-w-md mx-auto">
      {/* Avatar card */}
      <div className="bg-card rounded-2xl p-8 border border-border shadow-card flex flex-col items-center text-center">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-fit to-green-dark flex items-center justify-center text-3xl font-bold text-white mb-4 font-display">
          {user.username.charAt(0).toUpperCase()}
        </div>
        <h2 className="text-xl font-bold text-foreground font-display">
          {user.username}
        </h2>
        {user.email && (
          <p className="text-muted-foreground text-sm mt-0.5">{user.email}</p>
        )}
        <div className="flex items-center gap-1.5 mt-2 text-muted-foreground text-sm">
          <Calendar size={13} />
          <span>Member since {memberSince}</span>
        </div>
        <div className="mt-3 px-3 py-1 rounded-full bg-green-fit/10 text-green-fit text-xs font-semibold">
          Active Tracker
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        {[
          {
            label: "Total Habits Done",
            value: totalHabitCompletions,
            icon: <CheckSquare size={18} className="text-green-fit" />,
          },
          {
            label: "Total Exercises",
            value: totalFitnessCompletions,
            icon: <Dumbbell size={18} className="text-green-fit" />,
          },
          {
            label: "Current Streak",
            value: `${currentStreak}d`,
            icon: <Flame size={18} className="text-orange-500" />,
          },
          {
            label: "Best Streak",
            value: `${longestStreak}d`,
            icon: <Flame size={18} className="text-orange-500" />,
          },
        ].map(({ label, value, icon }) => (
          <div
            key={label}
            className="bg-card rounded-2xl p-4 border border-border shadow-card flex flex-col items-center text-center gap-2"
          >
            {icon}
            <div className="font-bold text-foreground text-xl font-display">
              {value}
            </div>
            <div className="text-muted-foreground text-xs">{label}</div>
          </div>
        ))}
      </div>

      {/* Logout */}
      <Button
        type="button"
        data-ocid="profile.logout.button"
        onClick={onLogout}
        variant="outline"
        className="w-full border-destructive/30 text-destructive hover:bg-destructive/10 gap-2"
      >
        <LogOut size={16} /> Sign Out
      </Button>

      <footer className="text-center text-muted-foreground text-xs py-2">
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

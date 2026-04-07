import { Menu, Moon, Sun } from "lucide-react";
import type { User } from "../lib/storage";

interface Props {
  title: string;
  user: User;
  dark: boolean;
  toggleDark: () => void;
  onMenuClick: () => void;
}

export function AppHeader({
  title,
  user,
  dark,
  toggleDark,
  onMenuClick,
}: Props) {
  return (
    <header className="flex items-center justify-between px-4 lg:px-6 py-3.5 bg-navy dark:bg-navy-deep border-b border-navy-light">
      <div className="flex items-center gap-3">
        <button
          type="button"
          data-ocid="header.menu.button"
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <h1 className="font-semibold text-white text-lg">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-white/60 text-sm hidden sm:block">Dark Mode</span>
        <button
          type="button"
          data-ocid="header.darkmode.toggle"
          onClick={toggleDark}
          aria-label="Toggle dark mode"
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            dark ? "bg-green-fit" : "bg-white/20"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
              dark ? "translate-x-6" : "translate-x-1"
            }`}
          />
          <span className="sr-only">{dark ? "Light mode" : "Dark mode"}</span>
        </button>
        {dark ? (
          <Moon size={15} className="text-white/60" />
        ) : (
          <Sun size={15} className="text-white/60" />
        )}
        <div className="flex items-center gap-2 ml-1">
          <div className="w-8 h-8 rounded-full bg-green-fit flex items-center justify-center font-bold text-sm text-white">
            {user.username.charAt(0).toUpperCase()}
          </div>
          <span className="text-sm font-medium text-white hidden sm:block">
            {user.username}
          </span>
        </div>
      </div>
    </header>
  );
}

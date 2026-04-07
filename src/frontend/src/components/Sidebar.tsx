import {
  Activity,
  CheckSquare,
  Dumbbell,
  LayoutDashboard,
  LogOut,
  TrendingUp,
  User,
} from "lucide-react";
import type { Page } from "../App";
import type { User as UserType } from "../lib/storage";

type AppPage = Exclude<Page, "landing" | "auth">;

interface Props {
  currentPage: AppPage;
  setCurrentPage: (p: AppPage) => void;
  user: UserType;
  logout: () => void;
}

const navItems: {
  id: AppPage;
  label: string;
  Icon: React.ComponentType<{ size?: number }>;
}[] = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "habits", label: "My Habits", Icon: CheckSquare },
  { id: "fitness", label: "Fitness", Icon: Dumbbell },
  { id: "progress", label: "Progress", Icon: TrendingUp },
  { id: "profile", label: "Profile", Icon: User },
];

export function Sidebar({ currentPage, setCurrentPage, user, logout }: Props) {
  return (
    <div className="w-64 h-full flex flex-col bg-navy dark:bg-navy-deep border-r border-navy-light">
      {/* Brand */}
      <div className="p-5 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-green-fit/20 flex items-center justify-center">
          <Activity size={20} className="text-green-fit" />
        </div>
        <div>
          <div className="font-bold text-white text-base leading-tight font-display">
            FitLife
          </div>
          <div className="text-white/40 text-xs">Tracker</div>
        </div>
      </div>

      {/* User info */}
      <div className="mx-4 mb-4 p-3 rounded-xl bg-white/5 border border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-green-fit flex items-center justify-center font-bold text-sm text-white">
            {user.username.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="font-semibold text-white text-sm">
              {user.username}
            </div>
            <div className="text-white/40 text-xs">Active</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-0.5">
        {navItems.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            data-ocid={`nav.${id}.link`}
            onClick={() => setCurrentPage(id)}
            className={`nav-item${currentPage === id ? " active" : ""}`}
          >
            <Icon size={17} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-white/10">
        <button
          type="button"
          data-ocid="nav.logout.button"
          onClick={logout}
          className="nav-item w-full text-left text-red-400 hover:text-red-300"
        >
          <LogOut size={17} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}

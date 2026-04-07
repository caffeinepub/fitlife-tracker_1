import type { ReactNode } from "react";
import { useState } from "react";
import type { Page } from "../App";
import type { User } from "../lib/storage";
import { AppHeader } from "./AppHeader";
import { Sidebar } from "./Sidebar";

type AppPage = Exclude<Page, "landing" | "auth">;

interface Props {
  currentPage: AppPage;
  setCurrentPage: (p: AppPage) => void;
  user: User;
  logout: () => void;
  dark: boolean;
  toggleDark: () => void;
  children: ReactNode;
}

export function AppLayout({
  currentPage,
  setCurrentPage,
  user,
  logout,
  dark,
  toggleDark,
  children,
}: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pageTitle: Record<AppPage, string> = {
    dashboard: "Dashboard",
    habits: "My Habits",
    fitness: "Fitness Tracker",
    progress: "Progress",
    profile: "Profile",
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <button
          type="button"
          className="sidebar-overlay lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:relative z-50 h-full transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <Sidebar
          currentPage={currentPage}
          setCurrentPage={(p) => {
            setCurrentPage(p);
            setSidebarOpen(false);
          }}
          user={user}
          logout={logout}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <AppHeader
          title={pageTitle[currentPage]}
          user={user}
          dark={dark}
          toggleDark={toggleDark}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}

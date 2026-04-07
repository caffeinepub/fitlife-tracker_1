import { useState } from "react";
import { AppLayout } from "./components/AppLayout";
import { useAuth } from "./hooks/useAuth";
import { useDarkMode } from "./hooks/useDarkMode";
import { AuthPage } from "./pages/AuthPage";
import { DashboardPage } from "./pages/DashboardPage";
import { FitnessPage } from "./pages/FitnessPage";
import { HabitsPage } from "./pages/HabitsPage";
import { LandingPage } from "./pages/LandingPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ProgressPage } from "./pages/ProgressPage";

export type Page =
  | "landing"
  | "auth"
  | "dashboard"
  | "habits"
  | "fitness"
  | "progress"
  | "profile";

export default function App() {
  const { user, isLoading, login, signup, logout } = useAuth();
  const { dark, toggle: toggleDark } = useDarkMode();
  const [currentPage, setCurrentPage] = useState<Page>("landing");

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-primary text-xl font-semibold animate-pulse font-display">
          Loading FitLife...
        </div>
      </div>
    );
  }

  // Not logged in
  if (!user) {
    if (currentPage === "auth") {
      return (
        <AuthPage
          onLogin={login}
          onSignup={signup}
          onBack={() => setCurrentPage("landing")}
          dark={dark}
          toggleDark={toggleDark}
        />
      );
    }
    return (
      <LandingPage
        onGetStarted={() => setCurrentPage("auth")}
        dark={dark}
        toggleDark={toggleDark}
      />
    );
  }

  // Redirect landing/auth to dashboard when logged in
  const activePage =
    currentPage === "landing" || currentPage === "auth"
      ? "dashboard"
      : currentPage;

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return (
          <DashboardPage
            user={user}
            onNavigate={(p) => setCurrentPage(p as Page)}
          />
        );
      case "habits":
        return <HabitsPage user={user} />;
      case "fitness":
        return <FitnessPage user={user} />;
      case "progress":
        return <ProgressPage user={user} />;
      case "profile":
        return <ProfilePage user={user} onLogout={logout} />;
      default:
        return (
          <DashboardPage
            user={user}
            onNavigate={(p) => setCurrentPage(p as Page)}
          />
        );
    }
  };

  return (
    <AppLayout
      currentPage={activePage as Exclude<Page, "landing" | "auth">}
      setCurrentPage={(p) => setCurrentPage(p)}
      user={user}
      logout={logout}
      dark={dark}
      toggleDark={toggleDark}
    >
      {renderPage()}
    </AppLayout>
  );
}

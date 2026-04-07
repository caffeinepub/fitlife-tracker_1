import { useEffect, useState } from "react";
import { DEFAULT_HABITS } from "../lib/data";
import {
  type User,
  clearCurrentUser,
  getCurrentUser,
  getHabits,
  getUsers,
  saveHabits,
  saveUsers,
  setCurrentUser,
  simpleHash,
} from "../lib/storage";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = getCurrentUser();
    setUser(stored);
    setIsLoading(false);
  }, []);

  function login(usernameOrEmail: string, password: string): string | null {
    const users = getUsers();
    const found = users.find(
      (u) =>
        u.username.toLowerCase() === usernameOrEmail.toLowerCase() ||
        (u.email && u.email.toLowerCase() === usernameOrEmail.toLowerCase()),
    );
    if (!found) return "User not found";
    if (found.passwordHash !== simpleHash(password))
      return "Incorrect password";
    setCurrentUser(found);
    setUser(found);
    return null;
  }

  function signup(
    username: string,
    email: string,
    password: string,
  ): string | null {
    const users = getUsers();
    if (
      users.find((u) => u.username.toLowerCase() === username.toLowerCase())
    ) {
      return "Username already taken";
    }
    if (
      email &&
      users.find((u) => u.email?.toLowerCase() === email.toLowerCase())
    ) {
      return "Email already registered";
    }
    const newUser: User = {
      id: crypto.randomUUID(),
      username,
      email: email || undefined,
      passwordHash: simpleHash(password),
      createdAt: new Date().toISOString(),
    };
    saveUsers([...users, newUser]);
    // Seed default habits
    const habits = getHabits();
    const newHabits = DEFAULT_HABITS.map((h, i) => ({
      id: `${newUser.id}-habit-${i}`,
      userId: newUser.id,
      name: h.name,
      icon: h.icon,
      isCustom: false,
      createdAt: new Date().toISOString(),
    }));
    saveHabits([...habits, ...newHabits]);
    setCurrentUser(newUser);
    setUser(newUser);
    return null;
  }

  function logout() {
    clearCurrentUser();
    setUser(null);
  }

  return { user, isLoading, login, signup, logout };
}

import { useEffect, useState } from "react";
import { getDarkMode, saveDarkMode } from "../lib/storage";

export function useDarkMode() {
  const [dark, setDark] = useState<boolean>(() => getDarkMode());

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    saveDarkMode(dark);
  }, [dark]);

  function toggle() {
    setDark((prev) => !prev);
  }

  return { dark, toggle };
}

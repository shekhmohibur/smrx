import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon, Monitor } from "lucide-react";
import { cn } from "../utils/cn";

export const ThemeSwitcher = () => {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("dark");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as
      | "light"
      | "dark"
      | "system"
      | null;
    if (savedTheme) setTheme(savedTheme);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
      ? "dark"
      : "light";
    const activeTheme = theme === "system" ? systemTheme : theme;

    root.classList.remove("light", "dark");
    root.classList.add(activeTheme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const themes = [
    { name: "light", icon: <Sun size={14} /> },
    { name: "dark", icon: <Moon size={14} /> },
    { name: "system", icon: <Monitor size={14} /> },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-full border border-line hover:border-ink transition-colors flex items-center justify-center"
        aria-label="Toggle theme"
      >
        {theme === "light" ? (
          <Sun size={18} />
        ) : theme === "dark" ? (
          <Moon size={18} />
        ) : (
          <Monitor size={18} />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              className="absolute top-full right-0 mt-2 rounded-xl border border-line bg-card p-1 min-w-32 z-50 shadow-xl"
            >
              {themes.map((t) => (
                <button
                  key={t.name}
                  onClick={() => {
                    setTheme(t.name as any);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs capitalize transition-colors",
                    theme === t.name
                      ? "bg-ink text-paper font-semibold"
                      : "text-faint hover:text-ink hover:bg-muted",
                  )}
                >
                  {t.icon} {t.name}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

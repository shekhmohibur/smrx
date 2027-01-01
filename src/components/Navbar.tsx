import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Github, Menu, X } from "lucide-react";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { cn } from "../utils/cn";

const LINKS = ["About", "Skills", "Projects", "Contact"];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        scrolled || open
          ? "bg-paper/90 backdrop-blur-md border-b border-line"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
        <motion.a
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          href="#"
          className="font-display text-xl font-semibold tracking-tight"
        >
          SMR<span className="text-accent">.</span>
        </motion.a>

        <nav className="hidden md:flex gap-8 text-sm font-medium text-faint">
          {LINKS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-ink transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <a
            href="https://github.com/shekhmohibur"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full border border-line text-xs font-medium hover:border-ink transition-colors"
          >
            <Github size={14} /> GitHub
          </a>
          <a
            href="#contact"
            className="hidden md:inline-flex px-4 py-2 rounded-full bg-ink text-paper text-xs font-semibold hover:opacity-85 transition-opacity"
          >
            Let&rsquo;s talk
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-full border border-line flex items-center justify-center"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t border-line bg-paper"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {LINKS.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="py-3 text-lg font-display border-b border-line last:border-0"
                >
                  {item}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-3 px-5 py-3 rounded-full bg-ink text-paper text-sm font-semibold text-center"
              >
                Let&rsquo;s talk
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

import { ArrowUp, Github, Facebook, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-line px-6 py-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-sm text-faint text-center md:text-left">
          <span className="font-display text-base text-ink">
            Shekh Mohibur Rahman
          </span>
          <span className="mx-2 text-line">|</span>© 2027 · Founder &amp;
          CEO, Piccoit — Gazipur, Dhaka, Bangladesh
        </div>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/shekhmohibur"
            target="_blank"
            rel="noreferrer"
            className="text-faint hover:text-ink transition-colors"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://facebook.com/mdmohib01"
            target="_blank"
            rel="noreferrer"
            className="text-faint hover:text-ink transition-colors"
            aria-label="Facebook"
          >
            <Facebook size={18} />
          </a>
          <a
            href="mailto:mohibur.rahman2003@gmail.com"
            className="text-faint hover:text-ink transition-colors"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
          <a
            href="#"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold hover:border-ink transition-colors"
          >
            Back to top <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
};

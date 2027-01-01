import { motion } from "motion/react";
import { ArrowDown, ArrowRight, Download } from "lucide-react";

const AVATAR =
  "https://avatars.githubusercontent.com/u/119482264?s=400&u=528b8a3ab360e942989b48ebb5c448eabb6657ac&v=4";

const STATS = [
  { value: "4", label: "Live products" },
  { value: "1", label: "Client project" },
  { value: "2024", label: "Diploma in Engineering" },
];

export const HeroSection = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-28 md:pt-36 pb-16 md:pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent mb-6">
            <span
              className="inline-block h-px w-8 bg-accent"
              aria-hidden="true"
            />
            Founder &amp; CEO — Piccoit · Gazipur, Bangladesh
          </p>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight">
            Shekh Mohibur{" "}
            <em className="text-accent italic">Rahman</em>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-faint leading-relaxed max-w-xl">
            I build reliable web applications with Python, Django &amp;
            PostgreSQL — four products live, from anonymous chat to enterprise
            inventory.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-8">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-paper font-semibold rounded-full hover:opacity-85 transition-opacity"
            >
              View products <ArrowRight size={16} />
            </a>
            <a
              href="/smr-cv.pdf"
              download="smr-cv.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-line font-semibold hover:border-ink transition-colors"
            >
              <Download size={16} /> Download CV
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative max-w-sm w-full mx-auto lg:mx-0"
        >
          <div className="rounded-2xl overflow-hidden border border-line bg-card">
            <img
              src={AVATAR}
              alt="Shekh Mohibur Rahman"
              className="w-full aspect-[4/5] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute left-4 right-4 -bottom-5 rounded-xl border border-line bg-card px-4 py-3 flex items-center gap-3 shadow-lg">
            <span
              className="relative flex h-2.5 w-2.5 shrink-0"
              aria-hidden="true"
            >
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
            </span>
            <div className="min-w-0">
              <div className="font-semibold text-sm leading-tight truncate">
                Shekh Mohibur Rahman
              </div>
              <div className="text-xs text-faint leading-tight">
                Founder &amp; CEO, Piccoit — available for new projects
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.dl
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
        className="grid grid-cols-3 gap-6 mt-20 pt-8 border-t border-line"
      >
        {STATS.map((stat) => (
          <div key={stat.label}>
            <dt className="sr-only">{stat.label}</dt>
            <dd className="font-display text-3xl md:text-4xl leading-none">
              {stat.value}
            </dd>
            <dd className="mt-2 text-xs md:text-sm text-faint">
              {stat.label}
            </dd>
          </div>
        ))}
      </motion.dl>

      <div className="mt-14 flex justify-center text-faint">
        <ArrowDown size={20} className="animate-bounce" aria-hidden="true" />
      </div>
    </section>
  );
};

import { motion } from "motion/react";
import { SectionHeading } from "./SectionHeading";

const GROUPS = [
  {
    title: "Backend & Data",
    skills: ["Python", "Django", "PostgreSQL", "Flask"],
  },
  {
    title: "Frontend",
    skills: ["JavaScript", "HTML / CSS", "Tailwind CSS"],
  },
  {
    title: "Media & Infrastructure",
    skills: ["FFmpeg", "Git & GitHub", "Linux / VPS / Nginx"],
  },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 md:py-28 px-6 max-w-6xl mx-auto">
      <SectionHeading title="Tech stack" subtitle="Tools & technologies" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
        {GROUPS.map((group, gi) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: gi * 0.08 }}
          >
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-5">
              {group.title}
            </h3>
            <ul className="divide-y divide-[var(--line)] border-t border-b border-line">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-3 py-3.5 text-lg font-medium"
                >
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                    aria-hidden="true"
                  />
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

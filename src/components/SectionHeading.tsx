import { motion } from "motion/react";

export const SectionHeading = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) => (
  <div className="mb-10 md:mb-14">
    {subtitle && (
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent mb-4"
      >
        <span className="inline-block h-px w-8 bg-accent" aria-hidden="true" />
        {subtitle}
      </motion.p>
    )}
    <motion.h2
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="font-display text-4xl md:text-5xl leading-[1.05] tracking-tight"
    >
      {title}
    </motion.h2>
  </div>
);

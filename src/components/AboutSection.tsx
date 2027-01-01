import { motion } from "motion/react";
import { SectionHeading } from "./SectionHeading";

const FACTS = [
  { label: "Based in", value: "Gazipur, Dhaka, Bangladesh" },
  { label: "Company", value: "Piccoit — Founder & CEO" },
  {
    label: "Education",
    value: "Diploma in Engineering, Rangpur Polytechnic Institute (2024, CGPA 3.53)",
  },
  { label: "Stack", value: "Python · Django · PostgreSQL" },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 px-6 max-w-6xl mx-auto">
      <SectionHeading title="About me" subtitle="The journey" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-5 text-lg text-faint leading-relaxed"
        >
          <p>
            I&rsquo;m the Founder &amp; CEO of{" "}
            <a
              href="https://piccoit.com"
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:underline underline-offset-4"
            >
              Piccoit
            </a>
            , a software company based in Gazipur, Dhaka, Bangladesh. I hold a
            Diploma in Engineering from Rangpur Polytechnic Institute (2024,
            CGPA 3.53). My passion lies in bridging the gap between design
            and technology.
          </p>
          <p>
            I specialize in building responsive, accessible, and reliable web
            applications with Python, Django and PostgreSQL — from anonymous
            chat to enterprise inventory systems. I believe that every
            interaction should be meaningful and every pixel should have a
            purpose.
          </p>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-line bg-card divide-y divide-[var(--line)]"
        >
          {FACTS.map((fact) => (
            <div
              key={fact.label}
              className="grid grid-cols-[7rem_1fr] gap-4 px-6 py-5"
            >
              <dt className="font-mono text-xs uppercase tracking-[0.15em] text-faint pt-0.5">
                {fact.label}
              </dt>
              <dd className="font-medium leading-relaxed">{fact.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

import type { FC } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Github, MonitorPlay } from "lucide-react";
import { projects } from "../data/projectsData";
import { SectionHeading } from "./SectionHeading";

interface ProjectsProps {
  onPreview: (url: string, title: string) => void;
}

const products = projects.filter((p) => !p.client && !p.legacy);
const clientWork = projects.filter((p) => p.client);
const earlierWork = projects.filter((p) => p.legacy);

type Project = (typeof projects)[number];

interface ProductCardProps {
  project: Project;
  index: number;
  onPreview: (url: string, title: string) => void;
}

const ProductCard: FC<ProductCardProps> = ({
  project,
  index,
  onPreview,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 2) * 0.1 }}
      className="group flex flex-col rounded-2xl border border-line bg-card p-7 md:p-8 transition-colors hover:border-accent/60"
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 font-display text-2xl text-accent"
          aria-hidden="true"
        >
          {project.title.charAt(0)}
        </span>
        {project.client && (
          <span className="rounded-full border border-accent/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-accent whitespace-nowrap">
            Client project
          </span>
        )}
      </div>

      <h3 className="mt-6 font-display text-2xl leading-tight">
        {project.title}
      </h3>
      <p className="mt-3 text-faint leading-relaxed flex-1">
        {project.description}
      </p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-faint"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-7 flex items-center gap-5 border-t border-line pt-5">
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline underline-offset-4"
        >
          Visit site <ArrowUpRight size={15} />
        </a>
        <button
          onClick={() => onPreview(project.demoUrl, project.title)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-faint hover:text-ink transition-colors"
        >
          <MonitorPlay size={15} /> Live preview
        </button>
      </div>
    </motion.article>
  );
};

export const ProjectsSection = ({ onPreview }: ProjectsProps) => {
  return (
    <section id="projects" className="py-20 md:py-28 px-6 max-w-6xl mx-auto">
      <SectionHeading title="Featured projects" subtitle="Selected work" />

      <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-faint mb-6">
        Products
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {products.map((project, index) => (
          <ProductCard
            key={project.id}
            project={project}
            index={index}
            onPreview={onPreview}
          />
        ))}
      </div>

      <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-faint mt-16 mb-6">
        Client work
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {clientWork.map((project, index) => (
          <ProductCard
            key={project.id}
            project={project}
            index={index}
            onPreview={onPreview}
          />
        ))}
      </div>

      <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-faint mt-16 mb-2">
        Earlier work
      </h3>
      <p className="text-sm text-faint mb-6">
        Practice projects from when I was learning — kept here for the record.
      </p>
      <ul className="divide-y divide-[var(--line)] border-t border-b border-line">
        {earlierWork.map((project) => (
          <li key={project.id} className="py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-display text-xl">{project.title}</h4>
              <span className="flex items-center gap-4 text-sm">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-faint hover:text-ink transition-colors"
                  >
                    <Github size={15} /> Code
                  </a>
                )}
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-accent hover:underline underline-offset-4"
                >
                  Visit <ArrowUpRight size={15} />
                </a>
              </span>
            </div>
            <p className="mt-1.5 text-faint leading-relaxed max-w-2xl">
              {project.description}
            </p>
            <p className="mt-2 font-mono text-xs text-faint">
              {project.tags.join(" · ")}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};

import { ArrowUpRight, Star, GitFork } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

interface GitHubSectionProps {
  repos: any[];
}

export const GitHubSection = ({ repos }: GitHubSectionProps) => {
  return (
    <section id="github" className="py-20 md:py-28 px-6 max-w-6xl mx-auto">
      <SectionHeading title="GitHub activity" subtitle="Open source" />

      <div className="rounded-2xl border border-line bg-card p-7 md:p-9">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-7 border-b border-line">
          <div className="flex items-center gap-4">
            <img
              src="https://avatars.githubusercontent.com/u/119482264?s=80"
              alt="Shekh Mohibur Rahman on GitHub"
              className="h-14 w-14 rounded-full border border-line object-cover"
              referrerPolicy="no-referrer"
            />
            <div>
              <h3 className="font-display text-2xl leading-tight">
                shekhmohibur
              </h3>
              <p className="font-mono text-sm text-faint">
                github.com/shekhmohibur
              </p>
            </div>
          </div>
          <a
            href="https://github.com/shekhmohibur"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-line px-4 py-2 text-sm font-semibold hover:border-ink transition-colors"
          >
            Follow on GitHub <ArrowUpRight size={15} />
          </a>
        </div>

        {repos.length > 0 ? (
          <ul className="divide-y divide-[var(--line)]">
            {repos.map((repo) => (
              <li key={repo.name}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span className="min-w-0">
                    <span className="block font-semibold truncate group-hover:text-accent transition-colors">
                      {repo.name}
                    </span>
                    {repo.description && (
                      <span className="mt-0.5 block truncate text-sm text-faint">
                        {repo.description}
                      </span>
                    )}
                  </span>
                  <span className="flex shrink-0 items-center gap-4 font-mono text-xs text-faint">
                    {repo.language && <span>{repo.language}</span>}
                    <span className="inline-flex items-center gap-1">
                      <Star size={12} /> {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork size={12} /> {repo.forks_count}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="pt-7 text-faint">
            Recent repositories couldn&rsquo;t be loaded right now — see them
            all on{" "}
            <a
              href="https://github.com/shekhmohibur?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-accent hover:underline underline-offset-4"
            >
              GitHub
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
};

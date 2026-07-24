import Image from "next/image";
import type { Project } from "@/content/types";

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
      aria-hidden
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

function RepoIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden>
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.79 1.2 1.79 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.28 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z" />
    </svg>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { title, description, tags, role, links, image, year } = project;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-300 hover:border-accent/40">
      {image ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border">
          <Image
            src={image}
            alt={`${title} screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, 480px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-baseline justify-between gap-3">
          <h3 className="font-mono text-lg font-semibold tracking-tight text-foreground">
            {title}
          </h3>
          <span className="font-mono text-xs text-foreground/40">{year}</span>
        </div>

        {role ? (
          <p className="mb-3 text-xs font-medium uppercase tracking-wide text-accent/90">
            {role}
          </p>
        ) : null}

        <p className="mb-5 text-sm leading-relaxed text-foreground/70">
          {description}
        </p>

        <ul className="mb-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-foreground/60"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center gap-4 pt-2">
          {links.demo ? (
            <a
              href={links.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              Live <ArrowIcon />
            </a>
          ) : null}
          {links.repo ? (
            <a
              href={links.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/70 transition-colors hover:text-accent"
            >
              <RepoIcon /> Code
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

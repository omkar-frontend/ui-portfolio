import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { findProject } from "../../constants/projects";
import { techStack } from "../../constants/techStack";
import { track } from "../../lib/analytics";
import NotFound from "../NotFound";

function SectionTitle({ children }: { children: string }) {
  return <h2 className="text-xs font-semibold uppercase tracking-wider text-text/50">{children}</h2>;
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = findProject(slug);

  useEffect(() => {
    if (!project) return;
    document.title = `${project.name}: case study | Omkar Bokil`;
    track("case_study_opened", { project: project.slug });
  }, [project]);

  if (!project?.caseStudy) return <NotFound />;

  const { caseStudy } = project;

  return (
    <main className="min-h-screen bg-bg text-text lg:px-40 p-5 pb-20">
      <article className="mx-auto max-w-4xl flex flex-col gap-12">
        <Link
          to="/#projects"
          className="group inline-flex w-fit items-center gap-2 text-sm text-text/60 hover:text-text transition-colors"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          All projects
        </Link>

        <header className="flex flex-col gap-5">
          <p className="text-sm font-medium text-emerald-600">Case study</p>
          <h1 className="text-4xl font-semibold">
            {project.name}
            <span className="text-emerald-600 text-6xl">.</span>
          </h1>
          <p className="text-lg text-text/70">{project.tagline}</p>

          <div className="flex flex-wrap gap-3">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-700 transition-colors"
            >
              Live demo <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-text/15 px-4 py-2 text-xs font-medium text-text/80 hover:border-emerald-600 transition-colors"
              >
                <FaGithub className="h-3.5 w-3.5" /> Source code
              </a>
            )}
          </div>

          <dl className="grid sm:grid-cols-2 grid-cols-1 gap-3 pt-2">
            <div className="rounded-2xl bg-text/5 px-4 py-3">
              <dt className="text-xs text-text/50">Role</dt>
              <dd className="text-sm font-medium">{caseStudy.role}</dd>
            </div>
            <div className="rounded-2xl bg-text/5 px-4 py-3">
              <dt className="text-xs text-text/50">Stack</dt>
              <dd className="text-sm font-medium">{project.techStack.map((t) => techStack[t].label).join(", ")}</dd>
            </div>
          </dl>
        </header>

        {project.image && (
          <img
            src={project.image}
            alt={`${project.name} screenshot`}
            decoding="async"
            className="w-full rounded-2xl border border-text/10"
          />
        )}

        {caseStudy.screens && (
          <section className="grid sm:grid-cols-2 grid-cols-1 gap-4">
            {caseStudy.screens.map((screen) => (
              <figure key={screen.src} className="flex flex-col gap-2">
                <img
                  src={screen.src}
                  alt={screen.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[2/1] object-cover object-top rounded-2xl border border-text/10"
                />
                <figcaption className="text-xs text-text/50">{screen.caption}</figcaption>
              </figure>
            ))}
          </section>
        )}

        <section className="grid md:grid-cols-2 grid-cols-1 gap-8">
          <div className="flex flex-col gap-3">
            <SectionTitle>The problem</SectionTitle>
            <p className="text-sm leading-7 text-text/80">{caseStudy.problem}</p>
          </div>
          <div className="flex flex-col gap-3">
            <SectionTitle>The solution</SectionTitle>
            <p className="text-sm leading-7 text-text/80">{caseStudy.solution}</p>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <SectionTitle>Architecture</SectionTitle>
          <ol className="grid sm:grid-cols-2 grid-cols-1 gap-4">
            {caseStudy.architecture.map((part, index) => (
              <li key={part.title} className="rounded-2xl border border-text/10 p-5 flex flex-col gap-2">
                <span className="text-xs font-medium text-emerald-600">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-medium">{part.title}</h3>
                <p className="text-sm leading-6 text-text/70">{part.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col gap-4">
          <SectionTitle>Highlights</SectionTitle>
          <ul className="flex flex-wrap gap-3">
            {caseStudy.highlights.map((highlight) => (
              <li key={highlight} className="rounded-full border border-emerald-600/40 bg-emerald-600/5 px-3 py-1.5 text-xs text-text/80">
                {highlight}
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-4">
          <SectionTitle>Challenges</SectionTitle>
          <div className="flex flex-col gap-4">
            {caseStudy.challenges.map((challenge) => (
              <div key={challenge.title} className="rounded-2xl bg-text/5 p-6 flex flex-col gap-2">
                <h3 className="font-medium">{challenge.title}</h3>
                <p className="text-sm leading-7 text-text/70">{challenge.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {caseStudy.outcomes && caseStudy.outcomes.length > 0 && (
          <section className="flex flex-col gap-4">
            <SectionTitle>Outcomes</SectionTitle>
            <ul className="list-disc pl-5 text-sm leading-7 text-text/80">
              {caseStudy.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </main>
  );
}

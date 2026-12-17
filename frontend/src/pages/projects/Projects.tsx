import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects, type Project } from "../../constants/projects";
import { techStack } from "../../constants/techStack";

const linkButton =
    "inline-flex items-center gap-1.5 rounded-lg border border-text/15 px-2.5 py-2 text-xs font-medium text-text/80 hover:border-emerald-600 transition-colors duration-300";

function Screenshot({ project, className }: { project: Project; className: string }) {
    if (!project.image) {
        return <div aria-hidden className={`${className} bg-linear-to-br from-emerald-600/20 to-text/5`} />;
    }
    return (
        <img
            src={project.image}
            alt={`${project.name} screenshot`}
            loading="lazy"
            decoding="async"
            className={`${className} object-cover transition-transform duration-500 group-hover:scale-[1.03]`}
        />
    );
}

function TechIcons({ project }: { project: Project }) {
    return (
        <ul className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
                <li key={tech} title={techStack[tech].label} className="rounded-full border border-text/10 p-1.5">
                    <img src={techStack[tech].icon} alt={techStack[tech].label} className="w-4 h-4" />
                </li>
            ))}
        </ul>
    );
}

function ExternalLinks({ project }: { project: Project }) {
    return (
        <>
            <a href={project.live} target="_blank" rel="noopener noreferrer" className={linkButton}>
                Live <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            {project.repo && (
                <a href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} on GitHub`} className={linkButton}>
                    <FaGithub className="h-3.5 w-3.5" />
                </a>
            )}
        </>
    );
}

// One card per project. Only projects with a case study link to their own page.
function ProjectCard({ project }: { project: Project }) {
    return (
        <article className="group flex flex-col overflow-hidden rounded-2xl border border-text/10 bg-bg transition-colors duration-300 hover:border-emerald-600">
            <div className="overflow-hidden">
                <Screenshot project={project} className="w-full h-44" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="text-lg font-semibold">{project.name}</h3>
                {/* Always three lines tall so the cards line up. */}
                <p className="text-sm leading-6 text-text/70 line-clamp-3 min-h-18">{project.tagline}</p>
                <TechIcons project={project} />
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    {project.caseStudy && (
                        <Link
                            to={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-2 rounded-lg bg-text/10 px-2.5 py-2 text-xs font-medium text-text/80 hover:bg-emerald-600 hover:text-white transition-colors duration-300"
                        >
                            Case study
                        </Link>
                    )}
                    <ExternalLinks project={project} />
                </div>
            </div>
        </article>
    );
}

export default function Projects() {
    return (
        <div className="flex flex-col gap-8">
            <h2 className="text-3xl font-semibold text-text w-fit">
                Projects<span className="text-emerald-600 text-5xl">.</span>
            </h2>
            <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5">
                {projects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                ))}
            </div>
        </div>
    );
}

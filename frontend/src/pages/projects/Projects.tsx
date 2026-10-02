import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import HoverTitle from "../../components/HoverTitle";
import { projects } from "../../constants/projects";
import { techStack } from "../../constants/techStack";

function Badge({ children }: { children: string }) {
    return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-text/10 bg-bg px-2 py-0.5 text-[11px] font-medium text-text/70">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
            {children}
        </span>
    );
}

export default function Projects() {
  return (
    <div className="flex flex-col gap-8">
        {/* Title */}
        <div className="relative w-fit">
            <h2 className="text-3xl font-semibold text-text w-fit">Projects<span className="text-emerald-600 text-5xl">.</span></h2>
        </div>
        {/* Cards */}
        <div className="relative sm:p-10 p-2 overflow-hidden">
            <div
                aria-hidden
                className="pointer-events-none absolute -inset-px bg-[linear-gradient(to_right,var(--color-grid)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-grid)_1px,transparent_1px)] bg-size-[32px_32px]"
            />
            <div className="relative grid grid-cols-1 gap-12">
        {
            projects.map((project) => (
                <div key={project.slug} className="flex md:flex-row flex-col gap-5 items-center justify-between">
                    <Link to={`/projects/${project.slug}`} className="flex flex-col group md:w-[45%] w-full">
                        <HoverTitle
                            as="h3"
                            title={project.name}
                            className="justify-end"
                            titleClassName="text-xl font-semibold"
                        />
                        <img
                            src={project.image}
                            alt={`${project.name} screenshot`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-60 object-cover border border-text/10 rounded-2xl"
                        />
                    </Link>
                    <div className="flex flex-col gap-4 md:w-1/2 w-full">
                        <div className="flex flex-wrap gap-2">
                            <Badge>Live</Badge>
                            {project.repo && <Badge>Open source</Badge>}
                        </div>
                        <p className="text-sm text-text/70 w-full">{project.description}</p>
                        <div className="flex flex-wrap gap-3">
                        {
                            project.techStack.map((tech) => (
                                <div key={tech} className="flex items-center gap-1 border border-emerald-600 bg-bg rounded-full px-2 py-1">
                                    <img src={techStack[tech].icon} alt="" className="w-4 h-4" />
                                    <p className="text-xs text-text/70">{techStack[tech].label}</p>
                                </div>
                            ))
                        }
                        </div>
                        <div className="flex flex-wrap gap-3 pt-1">
                            <Link
                                to={`/projects/${project.slug}`}
                                className="inline-flex items-center gap-2 rounded-lg bg-text/10 px-3.5 py-2 text-xs font-medium text-text/80 hover:bg-emerald-600 hover:text-white transition-colors duration-300"
                            >
                                Read case study
                            </Link>
                            <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-text/15 px-3.5 py-2 text-xs font-medium text-text/80 hover:border-emerald-600 transition-colors duration-300"
                            >
                                Live demo <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                            {project.repo && (
                                <a
                                    href={project.repo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-text/15 px-3.5 py-2 text-xs font-medium text-text/80 hover:border-emerald-600 transition-colors duration-300"
                                >
                                    <FaGithub className="h-3.5 w-3.5" /> GitHub
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            ))
        }
            </div>
        </div>
    </div>
  )
}

import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import About from "./about/About";
import Experience from "./experience/Experience";
import Projects from "./projects/Projects";
import Designs from "./designs/Designs";
import Certifications from "./certifications/Certifications";
import Articles from "./articles/Articles";
import Connect from "./connect/Connect";
import Testimonials from "./testimonials/Testimonials";
import HoverTitle from "../components/HoverTitle";
import Reveal from "../components/Reveal";
import ShinyText from "../components/ShinyText";
import DecryptedText from "../components/DecryptedText";
import Magnet from "../components/Magnet";
import { cvUrl } from "../constants/cv";
import { profile } from "../constants/profile";
import { caseStudyProjects } from "../constants/projects";
import { testimonials } from "../constants/testimonials";
import { techStack, type TechStackKey } from "../constants/techStack";
import { track } from "../lib/analytics";
import { useIsDark } from "../lib/useIsDark";

const homeTechStack: TechStackKey[] = [
  "javascript",
  "react",
  "typescript",
  "redux",
  "node",
  "express",
  "sql",
  "tailwindcss",
  "figma",
  "wordpress",
  "git",
  "supabase",
  "llm",
];

type RecentWork = {
  key: string;
  name: string;
  type: string;
  // Internal paths open in the app; full URLs open in a new tab.
  link: string;
}

// Newest first: the latest case study, article and design.
const recentWork: RecentWork[] = [
  ...caseStudyProjects.slice(-1).map((project) => ({
    key: project.slug,
    name: project.name,
    type: "Case study",
    link: `/projects/${project.slug}`,
  })),
  {
    key: "junior-developer-article",
    name: "Junior Devs and AI",
    type: "Article",
    link: "https://medium.com/@omkar.frontenddev/is-ai-killing-the-junior-developer-role-or-just-the-on-ramp-7272efe852cf",
  },
  {
    key: "flowly",
    name: "Flowly",
    type: "Design",
    link: "https://www.figma.com/design/29c62NEBZvVMWjCor9IIGP/Flowly?node-id=2-336",
  },
];

const recentWorkClass = "flex items-center p-3 border border-text/10 rounded-xl justify-between gap-3 w-full cursor-pointer hover:border-emerald-600 transition-colors duration-500 group";

// Scrolls to the section in the URL hash, e.g. after arriving from a case study via "/#projects".
function useScrollToHash() {
  const { hash, key } = useLocation();
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);
}

export default function Home() {
  useScrollToHash();
  const dark = useIsDark();

  useEffect(() => {
    document.title = "Omkar Bokil, Software Developer";
  }, []);

  return (
    <>
      <main className="min-h-screen bg-bg text-text lg:px-40 p-5 grid grid-cols-1 gap-16">
          <div className="grid md:grid-cols-2 grid-cols-1 gap-10 min-h-[calc(70vh)] scroll-mt-20" id="home">
            {/* Name, Title & Summary */}
            <div className="h-full flex items-center justify-center">
              <div className="flex flex-col items-start gap-3">
                {profile.openToWork && (
                  <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-600/5 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    <span className="relative flex h-2 w-2" aria-hidden>
                      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <ShinyText
                      text="Open to opportunities"
                      color={dark ? "#34d399" : "#047857"}
                      shineColor={dark ? "#ffffff" : "#6ee7b7"}
                    />
                  </p>
                )}
                <p className="text-text/50">Hello,</p>
                <h1 className="text-4xl font-normal">I'm <DecryptedText text="Omkar Bokil" animateOn="view" sequential speed={60} className="font-semibold" /></h1>
                <p>Software Developer</p>
                <p className="text-text/90 mt-3 text-sm leading-6">
                with 3.5+ years of experience building scalable web applications using React, TypeScript, and Node.js. Proven track record of
                improving performance metrics, reducing load times, and delivering enterprise-grade solutions across ERP and accounts automation platforms
                </p>
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-3 mt-3">
                  {homeTechStack.map((key) => (
                    <div key={key} className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs border border-text/20 hover:border-emerald-600 transition-colors duration-500 cursor-default">
                      <img src={techStack[key].icon} alt="" className="w-4 h-4" />
                      <p className="text-xs">{techStack[key].label}</p>
                    </div>
                  ))}
                </div>
                {/* View CV */}
                <div className="flex items-center gap-2 mt-4">
                  <Magnet padding={40} maxOffset={10}>
                  <a
                    href={cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("cv_opened", { source: "hero" })}
                    className="px-4 py-2 rounded-lg text-text/80 text-xs bg-text/10 font-medium hover:bg-emerald-600 hover:text-white transition-colors duration-300"
                  >
                    View CV
                  </a>
                  </Magnet>
                </div>
              </div>
            </div>
            {/* Illustration */}
            <div className="h-full flex items-center md:justify-end justify-center w-full">
              <div className="flex flex-col md:items-end items-center gap-3 w-full">
                <h2 className="text-3xl font-semibold text-text/30">Recent Work</h2>
                <div className="sm:w-1/2 w-full flex flex-col gap-3">
                  {
                    recentWork.map((work) => (
                      work.link.startsWith("/") ? (
                        <Link key={work.key} to={work.link} className={recentWorkClass}>
                          <p className="text-sm font-medium">{work.name}</p>
                          <HoverTitle title={work.type} titleClassName="text-xs font-normal text-text/50" arrowClassName="text-text/50" />
                        </Link>
                      ) : (
                        <a key={work.key} href={work.link} target="_blank" rel="noopener noreferrer" className={recentWorkClass}>
                          <p className="text-sm font-medium">{work.name}</p>
                          <HoverTitle title={work.type} titleClassName="text-xs font-normal text-text/50" arrowClassName="text-text/50" />
                        </a>
                      )
                    ))
                  }
                </div>
              </div>
            </div>
          </div>
          {/* About */}
          <Reveal>
            <section id="about" className="scroll-mt-20">
              <About />
            </section>
          </Reveal>
          {/* Experience */}
          <Reveal>
            <section id="experience" className="scroll-mt-20">
              <Experience />
            </section>
          </Reveal>
          {/* Projects */}
          <Reveal>
            <section id="projects" className="scroll-mt-20">
              <Projects />
            </section>
          </Reveal>
          {/* Designs */}
          <Reveal>
            <section id="designs" className="scroll-mt-20">
              <Designs />
            </section>
          </Reveal>
          {/* Certifications */}
          <Reveal>
            <section id="certifications" className="scroll-mt-20">
              <Certifications />
            </section>
          </Reveal>
          {/* Testimonials, hidden until there are some */}
          {testimonials.length > 0 && (
            <Reveal>
              <section id="testimonials" className="scroll-mt-20">
                <Testimonials />
              </section>
            </Reveal>
          )}
          {/* Articles */}
          <Reveal>
            <section id="articles" className="scroll-mt-20">
              <Articles />
            </section>
          </Reveal>
          {/* Connect */}
          <Reveal>
            <section id="connect" className="scroll-mt-20">
              <Connect />
            </section>
          </Reveal>
      </main>
    </>
  )
}
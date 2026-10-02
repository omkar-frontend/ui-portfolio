import Experience from "./experience/Experience";
import Projects from "./projects/Projects";
import Designs from "./designs/Designs";
import Articles from "./articles/Articles";
import Connect from "./connect/Connect";
import HoverTitle from "../components/HoverTitle";
import { cvUrl } from "../constants/cv";
import { techStack, type TechStackKey } from "../constants/techStack";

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
  "gemini",
];

type RecentWork = {
  key: string;
  name: string;
  type: string;
  link: string;
}

const recentWork: RecentWork[] = [
  {
    key: "jobsBoard",
    name: "Jobs Board",
    type: "Project",
    link: "https://jobs-board-tracking.vercel.app/"
  },
  {
    key: "ShieldX",
    name: "ShieldX",
    type: "Project",
    link: "https://shieldx-protect.vercel.app/"
  },
  {
    key: "uiconsistency",
    name: "UI Consistency",
    type: "Article",
    link: "https://medium.com/@omkar.frontenddev/ui-consistency-c7b52377b691"
  }
]

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-bg text-text lg:px-40 p-5 grid grid-cols-1 gap-16">
          <div className="grid md:grid-cols-2 grid-cols-1 gap-10 min-h-[calc(70vh)] scroll-mt-20" id="home">
            {/* Name, Title & Summary */}
            <div className="h-full flex items-center justify-center">
              <div className="flex flex-col items-start gap-3">
                <p className="text-text/50">Hello,</p>
                <h1 className="text-4xl font-normal">I'm <span className="font-semibold">Omkar Bokil</span></h1>
                <p>Software Developer</p>
                <p className="text-text/90 mt-3 text-sm leading-6">
                with 3+ years of experience building scalable web applications using React, TypeScript, and Node.js. Proven track record of
                improving performance metrics, reducing load times, and delivering enterprise-grade solutions across ERP and automation platforms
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
                  <a
                    href={cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg text-neutral-700 text-xs bg-black/10 font-medium hover:bg-emerald-600 hover:text-white transition-colors duration-300"
                  >
                    View CV
                  </a>
                </div>
              </div>
            </div>
            {/* Illustration */}
            <div className="h-full flex items-center md:justify-end justify-center w-full">
              <div className="flex flex-col md:items-end items-center gap-3 w-full">
                <h2 className="text-3xl font-semibold text-black/30">Recent Work</h2>
                <div className="sm:w-1/2 w-full flex flex-col gap-3">
                  {
                    recentWork.map((work) => (
                      <a key={work.key} href={work.link} target="_blank" rel="noopener noreferrer" className="flex items-center p-3 border border-black/10 rounded-xl 
                      justify-between gap-3 w-full cursor-pointer hover:border-emerald-600 
                      transition-colors duration-500 group">
                        <p className="text-sm font-medium">{work.name}</p>
                        <HoverTitle title={work.type} titleClassName="text-xs font-normal text-text/50" arrowClassName="text-text/50" />
                      </a>
                    ))
                  }
                </div>
              </div>
            </div>
          </div>
          {/* Experience */}
          <div id="experience" className="scroll-mt-20">
            <Experience />
          </div>
          {/* Projects */}
          <div id="projects" className="scroll-mt-20">
            <Projects />
          </div>
          {/* Designs */}
          <div id="designs" className="scroll-mt-20">
            <Designs />
          </div>
          {/* Articles */}
          <div id="articles" className="scroll-mt-20">
            <Articles />
          </div>
          {/* Connect */}
          <div id="connect" className="scroll-mt-20">
            <Connect />
          </div>
      </main>
    </>
  )
}
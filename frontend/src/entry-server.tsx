import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router-dom";
import { routes } from "./routes";
import { caseStudyProjects } from "./constants/projects";

export type PageMeta = { title: string; description: string };

const defaultMeta: PageMeta = {
  title: "Omkar Bokil, Software Developer",
  description:
    "Omkar Bokil, Software Developer with 3.5+ years of experience building scalable web applications with React, TypeScript, and Node.js.",
};

// Every page that gets its own HTML file at build time.
export const pages: { path: string; meta: PageMeta }[] = [
  { path: "/", meta: defaultMeta },
  ...caseStudyProjects.map((project) => ({
    path: `/projects/${project.slug}`,
    meta: {
      title: `${project.name}: case study | Omkar Bokil`,
      description: `${project.tagline}. ${project.caseStudy?.solution ?? ""}`,
    },
  })),
  { path: "/404", meta: { title: "Page not found | Omkar Bokil", description: defaultMeta.description } },
];

export async function render(path: string): Promise<string> {
  const { query, dataRoutes } = createStaticHandler(routes);
  const context = await query(new Request(`http://localhost${path}`));
  if (context instanceof Response) throw new Error(`Unexpected redirect while rendering ${path}`);
  const router = createStaticRouter(dataRoutes, context);
  // hydrate={false}: no loaders, so the client router needs no serialized state.
  return renderToString(<StaticRouterProvider router={router} context={context} hydrate={false} />);
}

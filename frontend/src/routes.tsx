import type { RouteObject } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import ProjectDetail from "./pages/projects/ProjectDetail";
import NotFound from "./pages/NotFound";

// Shared by the browser router (main.tsx) and the pre-renderer (entry-server.tsx).
export const routes: RouteObject[] = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "projects/:slug", element: <ProjectDetail /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];

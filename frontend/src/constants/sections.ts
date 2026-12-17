// The home page sections, in page order. Used by the navbar and the command palette.
export const sections = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "designs", label: "Designs" },
  { id: "articles", label: "Articles" },
  { id: "connect", label: "Connect" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

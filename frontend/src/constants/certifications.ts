export type Certification = {
  title: string;
  // Shown under the title, e.g. who issued it and when.
  detail?: string;
  inProgress?: boolean;
  // Credential or course page. Leave out when there is none.
  link?: string;
};

// Taken from the CV. Add a link only where one exists.
export const certifications: Certification[] = [
  {
    title: "Claude 101",
    detail: "Claude Academy · Dec 2026",
    link: "https://academy.claude.com/verify/f991a11b4e966b31557906284262758c",
  },
  {
    title: "Claude Code 101",
    detail: "Claude Academy",
    inProgress: true,
    link: "https://academy.claude.com/courses/claude-code-101",
  },
  { title: "Web Development" },
  { title: "Core and Advanced Java" },
  { title: "Structured Query Language (SQL)" },
];

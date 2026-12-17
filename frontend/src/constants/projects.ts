import JobsBoard from "../assets/images/jobsBoard.webp";
import ShieldX from "../assets/images/shieldx.webp";
import Callback from "../assets/images/callback.webp";
import JobsBoardProviders from "../assets/images/jobs-board-providers.webp";
import JobsBoardCv from "../assets/images/jobs-board-cv-details.webp";
import ShieldXVault from "../assets/images/shieldx-vault.webp";
import ShieldXNotes from "../assets/images/shieldx-notes.webp";
import CallbackBoard from "../assets/images/callback-board.webp";
import CallbackInterviews from "../assets/images/callback-interviews.webp";
import type { TechStackKey } from "./techStack";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  // Missing images get a gradient placeholder.
  image?: string;
  live: string;
  repo?: string;
  techStack: TechStackKey[];
  // Projects with a case study get their own page; the rest show as cards only.
  caseStudy?: {
    role: string;
    problem: string;
    solution: string;
    architecture: { title: string; detail: string }[];
    highlights: string[];
    challenges: { title: string; detail: string }[];
    // Extra screenshots shown under the main image.
    screens?: { src: string; alt: string; caption: string }[];
    // Optional measurable results. Leave empty rather than guessing numbers.
    outcomes?: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "jobs-board",
    name: "Jobs Board",
    tagline: "Five job boards in one search, with a CV-based jobs feed, a resume tailored to each role, and a drag-and-drop builder to refine it",
    description:
      "Built a full-stack job platform with React, TypeScript, and Express that searches Adzuna, Google Jobs (SerpAPI), Himalayas, Remotive, and JSearch from one place, with filters specific to each portal. An LLM parses uploaded CVs to surface relevant jobs and writes resumes tailored to a chosen role, which users refine in a drag-and-drop resume builder. A secure Express proxy keeps every API key server-side, with caching, tiered rate limits, and Supabase auth.",
    image: JobsBoard,
    live: "https://jobs-board-tracking.vercel.app/",
    repo: "https://github.com/omkar-frontend/jb",
    techStack: ["react", "typescript", "express", "tailwindcss", "restapi", "supabase", "llm"],
    caseStudy: {
      role: "Solo project: design, frontend and backend",
      screens: [
        { src: JobsBoardProviders, alt: "Jobs Board results with a note that some providers could not be reached, above cards for each job provider", caption: "Results from several providers, with a note when one can't be reached" },
        { src: JobsBoardCv, alt: "Jobs Board CV details page with name, designation, contact and summary read from an uploaded CV", caption: "CV details read from an uploaded file, ready to edit" },
      ],
      outcomes: [
        "Five job providers searched from one place, with a sixth (LoopCV) marked as coming soon.",
        "If a provider is down, the feed still shows everything else and says which source was missed.",
      ],
      problem:
        "Job hunting means checking many boards, each with its own search, filters and format, then rewriting your resume for every role you apply to. It's slow, and good roles are easy to miss.",
      solution:
        "Jobs Board brings five providers into one app, each with filters for that portal. Uploading a CV lets an LLM extract your profile, which drives a 'Relevant jobs' feed across every provider at once. For any job, the LLM drafts a resume tailored to its description, which you can rearrange and restyle in a drag-and-drop builder and print to PDF.",
      architecture: [
        {
          title: "React client",
          detail: "React 19, TypeScript, Vite and Tailwind with shadcn components. Lazy-loaded routes and portals, 500 ms debounced filters, and a cancellable request for every fetch.",
        },
        {
          title: "Express proxy",
          detail: "16 routes that call each job provider, the LLM and Supabase. API keys are read only on the server, provider errors are logged but never forwarded, and responses are cached in memory for 5 to 30 minutes.",
        },
        {
          title: "Supabase",
          detail: "Email and password auth. The API verifies each JWT and queries Supabase as that user to store their CV profile.",
        },
        {
          title: "LLM integration",
          detail: "Three features: CV extraction to structured JSON, a resume tailored to a specific job, and one-click rewrites of a single bullet or the summary.",
        },
      ],
      highlights: [
        "Adzuna, Google Jobs, Himalayas, Remotive and JSearch in one app",
        "Filters specific to each portal",
        "CV parsing from PDF, DOC, DOCX or TXT",
        "Relevant jobs from all providers at once",
        "AI resume tailored to a job description",
        "Drag-and-drop resume builder that prints to PDF",
        "Six rate limiters with separate paid and free tiers",
        "Server-side response cache",
      ],
      challenges: [
        {
          title: "When some providers fail",
          detail: "The Relevant jobs feed queries all five providers in parallel with Promise.allSettled. If some are down, the feed still shows everything that came back and notes which sources couldn't be reached. It only shows an error when every provider fails.",
        },
        {
          title: "Working around Cloudflare",
          detail: "Remotive sits behind Cloudflare, which rejected the default request headers and blocked hotlinked company logos. The proxy sends browser-like headers, serves logos through its own endpoint with a 24-hour cache, and falls back in three steps when the category list can't be loaded.",
        },
        {
          title: "Keeping AI resumes truthful",
          detail: "Before calling the LLM, the job description is scored for its key terms without AI, so the model is steered towards what the role actually asks for. Every generated resume is then checked: if it drops or invents an employer, or adds a year that isn't in the CV, it's discarded and a rule-based resume built from the CV is used instead. Contact details always come from the CV, never from the model.",
        },
        {
          title: "Controlling paid API costs",
          detail: "Anonymous users get separate hourly limits for paid search (SerpAPI, JSearch) and free search, and signed-in users are limited per account for AI features, where failed requests don't count. Combined with server and client caching, this keeps API spend predictable on free tiers.",
        },
      ],
    },
  },
  {
    slug: "shieldx",
    name: "ShieldX",
    tagline: "A zero-knowledge password manager that encrypts in your browser with AES-256, with biometric unlock and encrypted export",
    description:
      "Developed a full-stack password manager with React 19, TypeScript, and Supabase, where every password and username is encrypted in the browser with AES-256-GCM using a key derived from the master password with PBKDF2 (600k iterations). Built vault CRUD with categories, trash, a password generator, encrypted import/export and biometric unlock via WebAuthn, with auto-lock and clipboard clearing to keep decrypted secrets short-lived.",
    image: ShieldX,
    live: "https://shieldx-protect.vercel.app/login",
    repo: "https://github.com/omkar-frontend/PasswordManager",
    techStack: ["react", "typescript", "express", "restapi", "supabase", "webcrypto", "tailwindcss"],
    caseStudy: {
      role: "Solo project: design, frontend, backend and security model",
      screens: [
        { src: ShieldXVault, alt: "ShieldX vault showing five categories with the number of items in each", caption: "The vault: categories with item counts, search and trash" },
        { src: ShieldXNotes, alt: "ShieldX secure notes list with an empty note panel", caption: "Secure notes, encrypted like passwords" },
      ],
      outcomes: [
        "A working vault holding 51 items across 5 categories, plus secure notes.",
        "The server only ever stores ciphertext for secrets, so a database leak shows ciphertext, not passwords.",
      ],
      problem:
        "A password manager has to store people's most sensitive data without the server ever being able to read it. Signing in to an account and unlocking the vault have to stay separate, so a stolen session alone can't expose any passwords.",
      solution:
        "ShieldX encrypts every password and username in the browser before it leaves the device. The key comes from a master password that is separate from the account login, and it's never sent to or stored on the server. The backend only ever sees ciphertext, and decrypted values are kept short-lived through auto-lock, on-demand reveal and automatic clipboard clearing.",
      architecture: [
        {
          title: "React 19 client",
          detail: "React 19, TypeScript, Vite and Tailwind with Radix/shadcn components. Auth and vault state live in two React contexts; a vault gate decides between creating a master password, unlocking, or showing the vault.",
        },
        {
          title: "Web Crypto layer",
          detail: "PBKDF2-SHA256 with 600,000 iterations and a 16-byte random salt derives a non-extractable AES-256-GCM key. Every encrypted value gets its own random 12-byte IV.",
        },
        {
          title: "Express API",
          detail: "14 REST routes for categories, items, trash and vault setup, behind helmet, CORS, rate limiting (300 requests per 15 minutes), a 100 kb body limit and hand-written validation on every field.",
        },
        {
          title: "Supabase",
          detail: "Email and password auth. The API verifies each JWT, then queries Supabase as that user, and also filters every query by user id, so a missing database policy still can't leak another user's data.",
        },
      ],
      highlights: [
        "AES-256-GCM with PBKDF2 at 600k iterations",
        "Server only stores ciphertext for secrets",
        "Biometric unlock with WebAuthn PRF",
        "15-minute idle lock, 8-hour session cap",
        "Clipboard cleared 30 seconds after copy",
        "Password generator without modulo bias",
        "Encrypted backups plus CSV import from Chrome, Bitwarden, 1Password, LastPass and Safari",
        "Trash with 30-day retention and restore",
        "Strict CSP checked at build time",
      ],
      challenges: [
        {
          title: "Verifying the master password without storing it",
          detail: "At setup, a fixed check value is encrypted with the derived key. Unlocking just tries to decrypt it; AES-GCM refuses with the wrong key, so a successful decrypt proves the password without the server ever holding it. An earlier version encrypted the master password itself as the check, which anyone with the key could recover, so the format was changed and old vaults are still accepted.",
        },
        {
          title: "Upgrading security without locking anyone out",
          detail: "Raising PBKDF2 from 100k to 600k iterations would break existing vaults, and the database didn't record which count each vault used. Unlock tries the new count first and falls back to the old one, so older vaults keep working.",
        },
        {
          title: "Keeping the key safe across reloads",
          detail: "The vault key originally sat in sessionStorage as raw bytes. It now lives in IndexedDB as a non-extractable CryptoKey, so scripts can use it but never read it, and the old storage is cleaned up automatically. Reloading the page can't extend the 8-hour session or skip the idle lock.",
        },
        {
          title: "Biometric unlock with no server involved",
          detail: "WebAuthn's PRF extension produces a device-bound secret, which is turned into a wrapping key with HKDF to encrypt the vault key on that device only. Most browsers return no PRF output at registration, so a second authentication call fetches it, and stale enrolments are detected and removed automatically.",
        },
        {
          title: "Clipboard clearing that actually works",
          detail: "Browsers only allow clipboard access while the page has focus, so the 30-second clear is retried when the tab regains focus. It only clears if the clipboard still holds the copied secret, so it never wipes something else the user copied.",
        },
      ],
    },
  },
  {
    slug: "callback",
    name: "Callback",
    tagline: "Job tracker with a kanban board, interview rounds, follow-up reminders and a dashboard showing which channels actually get replies",
    description:
      "Tracks every application from wishlist to offer on a drag-and-drop kanban board, with interview rounds and recruiter contacts per application, follow-up reminders, and a dashboard showing which channels actually get replies. An Express API verifies Supabase tokens and row-level security keeps each user's data private.",
    image: Callback,
    live: "https://callback-ui.vercel.app/",
    repo: "https://github.com/omkar-frontend/jobs-tracker",
    techStack: ["react", "typescript", "express", "tailwindcss", "supabase"],
    caseStudy: {
      role: "Solo project: design, frontend, backend and database",
      screens: [
        { src: CallbackBoard, alt: "Callback kanban board with Wishlist, Applied, Screening, Interview and Offer columns", caption: "The kanban board: 140 applications across the pipeline" },
        { src: CallbackInterviews, alt: "Callback interviews page with upcoming and past tabs", caption: "Every interview round in one place, in your own time zone" },
      ],
      outcomes: [
        "Used for my own job search: 140 applications tracked, 121 of them sent.",
        "Weekly goal, funnel and reply rate per source show where applications actually get answers.",
      ],
      problem:
        "Job hunting quickly turns into a pile of tabs and spreadsheet rows. It's easy to lose track of which applications are active, when an interview is coming up, whom you promised to follow up with, and, most importantly, which sources are actually getting replies.",
      solution:
        "Callback tracks every application from wishlist to offer on a kanban board you drag cards across. Each application holds its interview rounds, recruiter contacts, notes and next step, and a dashboard shows your weekly pace, funnel and reply rate per source. Reminders arrive as push notifications.",
      architecture: [
        {
          title: "React client",
          detail: "React 19, TypeScript, Vite and Tailwind v4 with shadcn/ui. Forms are validated in the app with zod, with errors shown under each field. The browser owns the Supabase session, but all data goes through the API.",
        },
        {
          title: "Express API",
          detail: "Verifies each bearer token with Supabase (cached for 60 seconds), then forwards the same token to PostgREST, so every query runs as the signed-in user. No service-role key is used in the process that answers browsers.",
        },
        {
          title: "Supabase Postgres",
          detail: "Its own job_tracker schema holds profiles, applications, status events, interviews and contacts. Grants plus row-level security policies enforce ownership, and a pipeline_stats function returns everything the dashboard draws in one call.",
        },
        {
          title: "Notification job",
          detail: "The API only stores which devices want notifications. A scheduled GitHub Actions job runs every 30 minutes and sends web push, so the service-role and VAPID private keys stay out of the web-facing process.",
        },
      ],
      highlights: [
        "Drag-and-drop kanban board with a Move to menu for touch screens",
        "Interview rounds, contacts and a status history per application",
        "Dashboard with weekly goal, funnel and reply rate per source",
        "Web push reminders with quiet hours",
        "Role and location suggestions while typing",
        "CSV export of all applications",
        "Light, dark and system themes without a flash on load",
        "Installable as an app, with a service worker",
      ],
      challenges: [
        {
          title: "Letting the database hold the line",
          detail: "If the API has a bug, the database still enforces ownership. Child tables reference an application by id and owner together, so even with your own user id you can't attach an interview to someone else's application. Status history can't be forged: rows are written only by a trigger when a status changes, so the funnel is something the database recorded.",
        },
        {
          title: "Reordering without rewriting the column",
          detail: "Each card has a position, and a move writes only that one row, using the midpoint between its new neighbours. Dragging a card across columns or reordering within one is a single update instead of renumbering everything.",
        },
        {
          title: "Reminders that respect sleep",
          detail: "An interview reminder goes out about 12 hours before the start, but never between 10 pm and 8 am in the person's own time zone. If the 12-hour mark falls in quiet hours, it goes at 10 pm the evening before. Moving an interview earns a fresh reminder, and cancelled ones get none. The rules live in SQL and were tested against fixed times.",
        },
        {
          title: "Searching 148,000 cities cheaply",
          detail: "Location suggestions come from a compact, pre-sorted city file searched on the server, so the data never reaches the browser bundle. The first search takes about 70 ms and later ones a few milliseconds, at roughly 13 MB of server memory.",
        },
      ],
    },
  },
];

export const caseStudyProjects = projects.filter((project) => project.caseStudy);

export function findProject(slug: string | undefined): Project | undefined {
  return caseStudyProjects.find((project) => project.slug === slug);
}

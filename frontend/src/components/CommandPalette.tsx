import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Award, Copy, FileText, Hash, Moon, Search } from "lucide-react";
import toast from "react-hot-toast";
import { contactLinks } from "../constants/contactLinks";
import { sections } from "../constants/sections";
import { caseStudyProjects } from "../constants/projects";
import { certifications } from "../constants/certifications";
import { profile } from "../constants/profile";
import { cvUrl } from "../constants/cv";
import { toggleTheme } from "../lib/theme";
import { track } from "../lib/analytics";

export const OPEN_COMMAND_PALETTE = "open-command-palette";

type Command = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: ComponentType<{ className?: string }>;
  run: () => void;
};

export default function CommandPalette() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const show = useCallback(() => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
    track("command_palette_opened");
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    returnFocusRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) close();
        else show();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_COMMAND_PALETTE, show);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_COMMAND_PALETTE, show);
    };
  }, [open, show, close]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const commands = useMemo<Command[]>(() => {
    const goToSection = (id: string) => {
      if (pathname === "/") {
        if (id === "home") window.scrollTo({ top: 0, behavior: "smooth" });
        else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate(id === "home" ? "/" : `/#${id}`);
      }
    };

    return [
      ...sections.map((section) => ({
        id: `section-${section.id}`,
        group: "Go to",
        label: section.label,
        icon: Hash,
        run: () => goToSection(section.id),
      })),
      // Certifications is not in the navbar, so it gets its own "Go to" entry here.
      {
        id: "section-certifications",
        group: "Go to",
        label: "Certifications",
        icon: Hash,
        run: () => goToSection("certifications"),
      },
      ...caseStudyProjects.map((project) => ({
        id: `project-${project.slug}`,
        group: "Case studies",
        label: project.name,
        hint: project.tagline,
        icon: ArrowRight,
        run: () => navigate(`/projects/${project.slug}`),
      })),
      ...certifications.map((cert) => ({
        id: `cert-${cert.title}`,
        group: "Certifications",
        label: cert.title,
        hint: cert.detail,
        icon: Award,
        // Linked ones open their credential page; the rest jump to the section.
        run: () =>
          cert.link ? window.open(cert.link, "_blank", "noopener,noreferrer") : goToSection("certifications"),
      })),
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: profile.email,
        icon: Copy,
        run: () => {
          navigator.clipboard
            .writeText(profile.email)
            .then(() => toast.success("Email copied", { position: "bottom-right" }))
            .catch(() => toast.error("Couldn't copy email", { position: "bottom-right" }));
        },
      },
      {
        id: "open-cv",
        group: "Actions",
        label: "Open CV",
        icon: FileText,
        run: () => {
          track("cv_opened", { source: "command_palette" });
          window.open(cvUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "toggle-theme",
        group: "Actions",
        label: "Toggle dark mode",
        icon: Moon,
        run: () => toggleTheme(),
      },
      ...contactLinks
        .filter((link) => link.label !== "Email")
        .map((link) => ({
          id: `link-${link.label}`,
          group: "Links",
          label: link.label,
          icon: link.icon,
          run: () => window.open(link.href, "_blank", "noopener,noreferrer"),
        })),
    ];
  }, [navigate, pathname]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.group} ${c.label} ${c.hint ?? ""}`.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${activeIndex}"]`)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  if (!open) return null;

  const runCommand = (command: Command) => {
    setOpen(false);
    command.run();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const command = filtered[activeIndex];
      if (command) runCommand(command);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      // The input is the only focusable element, so keep focus inside the dialog.
      e.preventDefault();
    }
  };

  return (
    <div className="fixed inset-0 z-200 flex items-start justify-center px-4 pt-[15vh]" onKeyDown={onKeyDown}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={close} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-text/10 bg-bg text-text shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-text/10 px-4">
          <Search className="h-4 w-4 shrink-0 text-text/40" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type a command or search…"
            aria-label="Search commands"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={filtered[activeIndex] ? `command-${filtered[activeIndex].id}` : undefined}
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-text/40"
          />
          <kbd className="shrink-0 rounded-md border border-text/15 px-1.5 py-0.5 text-[10px] text-text/50">Esc</kbd>
        </div>

        <ul id="command-list" ref={listRef} role="listbox" className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-text/50">No results</li>}
          {filtered.map((command, index) => {
            const showGroup = index === 0 || filtered[index - 1].group !== command.group;
            const active = index === activeIndex;
            return (
              <li key={command.id} role="presentation">
                {showGroup && (
                  <p className="px-3 pb-1 pt-3 text-[11px] font-medium uppercase tracking-wider text-text/40">
                    {command.group}
                  </p>
                )}
                <div
                  id={`command-${command.id}`}
                  role="option"
                  aria-selected={active}
                  data-index={index}
                  data-cursor="pointer"
                  onMouseMove={() => setActiveIndex(index)}
                  onClick={() => runCommand(command)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${active ? "bg-emerald-600 text-white" : "text-text/80"}`}
                >
                  <command.icon className={`h-4 w-4 shrink-0 ${active ? "text-white" : "text-text/40"}`} />
                  <span className="shrink-0">{command.label}</span>
                  {command.hint && (
                    <span className={`truncate text-xs ${active ? "text-white/70" : "text-text/40"}`}>{command.hint}</span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-4 border-t border-text/10 px-4 py-2 text-[11px] text-text/40">
          <span>↑↓ to navigate</span>
          <span>↵ to select</span>
        </div>
      </div>
    </div>
  );
}

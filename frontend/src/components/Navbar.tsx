import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { contactLinks } from "../constants/contactLinks";

function ActiveDot({ active }: { active: boolean }) {
  return (
    <span
      className={`h-1 w-1 rounded-full bg-current transition-opacity duration-200 ${active ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
      aria-hidden
    />
  );
}

function NavItem({
  active,
  href,
  children,
}: {
  active: boolean;
  href: string;
  children: string;
}) {
  return (
    <a
      href={href}
      aria-current={active ? "true" : undefined}
      className={`group flex flex-col items-center gap-1.5 text-sm transition-colors text-text`}
    >
      <span>{children}</span>
      <ActiveDot active={active} />
    </a>
  );
}

const navItems = [
  { id: "home", label: "Home", href: "/" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "designs", label: "Designs", href: "#designs" },
  { id: "articles", label: "Articles", href: "#articles" },
  { id: "connect", label: "Connect", href: "#connect" },
] as const;

type SectionId = (typeof navItems)[number]["id"];

// Tracks which section is in view so the nav highlights it while scrolling.
function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const visible = new Set<string>();
    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    const update = () => {
      // The last section is often too short to reach the band, so the bottom of the page counts as it.
      if (atBottom()) {
        setActive(navItems[navItems.length - 1].id);
        return;
      }
      // The last section in page order that is inside the band wins.
      const current = [...navItems].reverse().find((item) => visible.has(item.id));
      if (current) setActive(current.id);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        update();
      },
      // A thin band around 30% from the top of the viewport.
      { rootMargin: "-30% 0px -69% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return active;
}

export default function Navbar() {
  const activeSection = useActiveSection();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((open) => !open);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Stop the page behind the mobile menu from scrolling, and let Escape close it.
  useEffect(() => {
    if (!isMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <nav className="bg-bg text-text px-5 sm:py-6 py-3 sticky top-0 z-10" aria-label="Main">
      <div className="sm:flex hidden justify-center gap-16 text-sm">
        {navItems.map((item) =>
          item.id === "home" ? (
            <Link
              key={item.id}
              to="/"
              onClick={() => window.scrollTo({ top: 0 })}
              aria-current={activeSection === "home" ? "true" : undefined}
              className={`group flex flex-col items-center gap-1.5 text-sm transition-colors text-text`}
            >
              <span>{item.label}</span>
              <ActiveDot active={activeSection === "home"} />
            </Link>
          ) : (
            <NavItem key={item.id} active={activeSection === item.id} href={item.href}>
              {item.label}
            </NavItem>
          )
        )}
      </div>

      <div className="sm:hidden flex justify-end">
        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="p-1.5 bg-black/10 rounded-lg"
        >
          <Menu
            className={`w-5 h-5 text-neutral-700`}
          />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-100 sm:hidden transition-opacity duration-500 max-h-[calc(100dvh)] overflow-hidden ${isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
        inert={!isMenuOpen}
      >
        <div
          className={`absolute inset-0 flex w-full flex-col bg-bg px-5`}
        >
          <div className="flex justify-end py-3">
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="p-1.5 bg-black/10 rounded-lg"
            >
              <X className="w-5 h-5 text-neutral-700" />
            </button>
          </div>

          <div className="flex flex-col gap-6 pt-4">
            {navItems.map((item) => {
              const active = activeSection === item.id;

              if (item.id === "home") {
                return (
                  <Link
                    key={item.id}
                    to="/"
                    onClick={() => {
                      closeMenu();
                      window.scrollTo({ top: 0 });
                    }}
                    aria-current={active ? "true" : undefined}
                    className="group flex items-center gap-3 text-sm text-text transition-colors"
                  >
                    <ActiveDot active={active} />
                    <span>{item.label}</span>
                  </Link>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={active ? "true" : undefined}
                  className="group flex items-center gap-3 text-sm text-text transition-colors"
                >
                  <ActiveDot active={active} />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="mt-auto mb-20 flex gap-4 pt-10">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="flex items-center gap-2 rounded-lg border border-text/10 p-2.5 text-text/80 transition-colors duration-500 hover:bg-emerald-600 hover:text-white hover:border-emerald-600"
              >
                <link.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

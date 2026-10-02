import { profile } from "../../constants/profile";

const facts = [
  { label: "Based in", value: profile.location },
  { label: "Experience", value: "3+ years" },
  { label: "Currently", value: "Software Developer at Sapper" },
  { label: "Education", value: "B.Sc. Computer Science, SPPU" },
  ...(profile.workPreference ? [{ label: "Open to", value: profile.workPreference }] : []),
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

export default function About() {
  return (
    <div className="flex flex-col gap-8">
      <div className="relative w-fit">
        <h2 className="text-3xl font-semibold text-text w-fit">About<span className="text-emerald-600 text-5xl">.</span></h2>
      </div>

      <div className="grid md:grid-cols-[auto_1fr] grid-cols-1 gap-10 items-start">
        {profile.photo ? (
          <img
            src={profile.photo}
            alt={profile.name}
            width={176}
            height={176}
            loading="lazy"
            decoding="async"
            className="size-44 rounded-3xl object-cover border border-text/10"
          />
        ) : (
          <div
            aria-hidden
            className="size-44 rounded-3xl bg-text/5 border border-text/10 flex items-center justify-center font-forum text-6xl text-text/70"
          >
            {initials(profile.name)}
          </div>
        )}

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 text-sm leading-7 text-text/80 max-w-2xl">
            <p>
              I'm a software developer based in {profile.location.split(",")[0]} who enjoys the space where design meets
              engineering. Over the last 3+ years I've built ERP modules, client websites and, today, an accounts
              automation platform at Sapper, where I turn Figma designs into pixel-perfect React components, approval
              workflows and real-time dashboards.
            </p>
            <p>
              I care about interfaces that feel fast and consistent: lazy loading and code splitting for data-heavy
              views, careful form validation, and UI that behaves the same on every device. I also design in Figma and
              write about UI and development on Medium.
            </p>
          </div>

          <dl className="grid sm:grid-cols-2 grid-cols-1 gap-3 max-w-2xl">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-2xl bg-text/5 px-4 py-3">
                <dt className="text-xs text-text/50">{fact.label}</dt>
                <dd className="text-sm font-medium text-text">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}

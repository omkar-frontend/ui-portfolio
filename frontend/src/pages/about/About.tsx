import { useEffect, useState } from "react";
import { MapPin, Briefcase } from "lucide-react";
import DotField from "../../components/DotField";
import { currentTheme } from "../../lib/theme";
import { profile } from "../../constants/profile";

// Drop a photo named profile.webp (or .jpg/.png) into src/assets/images to show it here.
const photos = import.meta.glob<string>("../../assets/images/profile.{webp,jpg,jpeg,png}", {
  eager: true,
  import: "default",
});
const photo = Object.values(photos)[0];

// Professional summary from the CV.
const summary =
  "Frontend-focused full-stack developer with 3.5+ years of experience building responsive, high-performance web applications with React, TypeScript, Node.js, Express, and MySQL. Experienced in turning Figma designs into production-ready components, building data-heavy dashboards, developing REST APIs for ERP and accounts automation platforms, and working with LLM-based features.";

const stats = [
  { value: "3.5+", label: "years of experience" },
  { value: "40%", label: "faster front-end load times" },
  { value: "3", label: "products built end to end" },
];

// Follows the dark/light toggle, which changes a class on <html>.
function useIsDark() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const sync = () => setDark(currentTheme() === "dark");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return dark;
}

export default function About() {
  const dark = useIsDark();
  return (
    <div className="flex flex-col gap-8">
      <h2 className="text-3xl font-semibold text-text w-fit">
        About<span className="text-emerald-600 text-5xl">.</span>
      </h2>
      <div className="relative isolate overflow-hidden flex flex-col gap-6 rounded-2xl border border-transparent bg-text/5 p-6 transition-colors duration-500 hover:border-emerald-600/40 sm:p-8">
        {/* Small, faint dots inside the card; they bulge gently around the cursor. */}
        <div aria-hidden className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_100%)]">
          <DotField
            dotRadius={0.9}
            dotSpacing={14}
            gradientFrom={dark ? "#e5e7eb" : "#6b7280"}
            gradientTo={dark ? "#ffffff" : "#9ca3af"}
            baseOpacity={dark ? 0.18 : 0.25}
            cursorRadius={160}
            bulgeStrength={0.35}
            glowIntensity={0}
            waveAmplitude={0}
            intro={false}
            lightMode={!dark}
          />
        </div>
        <div className="flex sm:flex-row flex-col sm:items-center gap-6">
          {photo && (
            <img
              src={photo}
              alt={profile.name}
              decoding="async"
              className="h-28 w-28 shrink-0 rounded-2xl object-cover ring-2 ring-emerald-600/30 ring-offset-4 ring-offset-bg"
            />
          )}
          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-semibold">{profile.name}</h3>
            <p className="text-sm text-text/70">{profile.role}</p>
            <div className="mt-1 flex flex-wrap gap-2 text-xs text-text/70">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-text/15 px-3 py-1">
                <MapPin className="h-3 w-3" aria-hidden /> {profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-text/15 px-3 py-1">
                <Briefcase className="h-3 w-3" aria-hidden /> Sapper
              </span>
            </div>
          </div>
        </div>
        <p className="text-sm leading-7 text-text/80">{summary}</p>
        <dl className="grid grid-cols-3 gap-3 border-t border-text/10 pt-6">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <dt className="order-2 text-xs text-text/50">{stat.label}</dt>
              <dd className="order-1 text-2xl font-semibold text-emerald-600">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

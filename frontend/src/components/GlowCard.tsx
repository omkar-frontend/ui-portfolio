import type { ComponentProps, CSSProperties } from "react";
import SpotlightCard from "./SpotlightCard";
import { useIsDark } from "../lib/useIsDark";

// React Bits' SpotlightCard dressed in the site's colours: page background, thin border, green glow.
// Pass `p-0!` or `p-6!` in className to set the padding (the base card has its own).
export default function GlowCard({ className = "", style, ...props }: ComponentProps<typeof SpotlightCard>) {
  const dark = useIsDark();
  return (
    <SpotlightCard
      theme={dark ? "dark" : "light"}
      spotlightColor="#10b981"
      intensity={0.12}
      spotlightSize={260}
      className={`rounded-2xl! ${className}`}
      style={
        {
          "--spotlight-card-surface": "var(--color-bg)",
          "--spotlight-card-shadow": "none",
          "--spotlight-card-border": "color-mix(in srgb, var(--color-text) 10%, transparent)",
          ...style,
        } as CSSProperties
      }
      {...props}
    />
  );
}

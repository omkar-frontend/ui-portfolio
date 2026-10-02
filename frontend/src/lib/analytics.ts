// Privacy-friendly analytics via Umami (https://umami.is). Does nothing until VITE_UMAMI_WEBSITE_ID is set.
const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID;
const scriptUrl = import.meta.env.VITE_UMAMI_SCRIPT_URL || "https://cloud.umami.is/script.js";

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string | number>) => void };
  }
}

export function initAnalytics(): void {
  if (!websiteId || typeof document === "undefined") return;
  const script = document.createElement("script");
  script.defer = true;
  script.src = scriptUrl;
  script.dataset.websiteId = websiteId;
  document.head.appendChild(script);
}

export type AnalyticsEvent = "cv_opened" | "message_sent" | "case_study_opened" | "command_palette_opened";

export function track(event: AnalyticsEvent, data?: Record<string, string | number>): void {
  window.umami?.track(event, data);
}

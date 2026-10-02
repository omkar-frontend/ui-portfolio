// Personal details used across the site. Edit these rather than the components.
export const profile = {
  name: "Omkar Bokil",
  role: "Software Developer",
  location: "Pune, India",
  email: "omkar.frontenddev@gmail.com",
  // Shows the "Open to opportunities" badge in the hero. Set to false when you're not looking.
  openToWork: true,
  // Optional extra detail shown in About, e.g. "Remote or on-site in Pune". Leave empty to hide.
  workPreference: "",
  // Optional photo for the About section, e.g. import photo from "../assets/images/omkar.webp".
  photo: undefined as string | undefined,
} as const;

// Public URL of the live site, used for canonical and social-preview tags. Set VITE_SITE_URL in .env.
export const siteUrl = (import.meta.env.VITE_SITE_URL ?? "").replace(/\/$/, "");

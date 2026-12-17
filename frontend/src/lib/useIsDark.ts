import { useEffect, useState } from "react";
import { currentTheme } from "./theme";

// Follows the dark/light toggle, which changes a class on <html>.
export function useIsDark() {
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

// The list of themes. The colors, fonts and textures for each live in
// globals.css under the same id (:root[data-theme="..."]).
// To add a theme, add an entry here, a block in globals.css, and its fonts in layout.tsx.

export const themes = [
  {
    id: "zeztz",
    label: "Zeztz",
    browserColor: "#0b0708", // colors the browser bar on phones
    swatch: ["#0b0708", "#c0212a", "#46c796"], // shown next to the name in the menu
  },
  {
    id: "nox",
    label: "Nox",
    browserColor: "#f5f7fb",
    swatch: ["#f5f7fb", "#1f4fd8", "#f7d014"],
  },
] as const;

export type ThemeId = (typeof themes)[number]["id"];

export const defaultTheme: ThemeId = "zeztz";

const storageKey = "theme";
const changeEvent = "themechange";

export function isThemeId(value: unknown): value is ThemeId {
  return themes.some((theme) => theme.id === value);
}

// Reads the theme currently on <html> (browser only)
export function readTheme(): ThemeId {
  const value = document.documentElement.dataset.theme;
  return isThemeId(value) ? value : defaultTheme;
}

export function subscribeToTheme(onChange: () => void) {
  window.addEventListener(changeEvent, onChange);
  return () => window.removeEventListener(changeEvent, onChange);
}

// Switches the theme and remembers the choice for next visit
export function applyTheme(id: ThemeId) {
  document.documentElement.dataset.theme = id;
  try {
    localStorage.setItem(storageKey, id);
  } catch {
    // Storage can be blocked (private mode); the theme still applies for this visit
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function syncBrowserColor(id: ThemeId) {
  const color = themes.find((theme) => theme.id === id)?.browserColor;
  if (color) {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", color);
  }
}

// Runs in <head> before the page paints, so a returning visitor never sees
// the wrong theme flash first
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  storageKey,
)});if(${JSON.stringify(themes.map((theme) => theme.id))}.indexOf(t)>-1){document.documentElement.dataset.theme=t}}catch(e){}})()`;
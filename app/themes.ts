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
  {
    id: "dawn",
    label: "Dawn",
    browserColor: "#100c15",
    swatch: ["#100c15", "#c01f68", "#b896ff"],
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

let wiping = false;

// Resolves once the page has been redrawn and any new fonts have loaded (or after 1.2s),
// so the wipe never reveals text that is still swapping fonts
function settled(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const fonts = document.fonts?.ready ?? Promise.resolve();
        Promise.race([fonts, new Promise((done) => setTimeout(done, 1200))]).then(() =>
          resolve(),
        );
      }),
    );
  });
}

// A diagonal wipe in a theme's colors, like a transformation flash. The screen is fully
// covered while `change` runs, so nobody sees the half-way state. With reduced motion on
// (or no animation support) it just runs `change`.
export async function wipe(
  change: () => void | Promise<void>,
  colorsOf: ThemeId = readTheme(),
) {
  const theme = themes.find((item) => item.id === colorsOf) ?? themes[0];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (wiping || reduceMotion || typeof document.body.animate !== "function") {
    await change();
    return;
  }

  wiping = true;
  const slantDegrees = 18;
  const width = window.innerWidth;
  const slant = window.innerHeight * Math.tan((slantDegrees * Math.PI) / 180);
  const bandWidth = width + slant * 1.2 + 40;
  const startX = -(bandWidth + slant / 2 + 20); // fully off the left edge
  const coverX = -(slant / 2 + 20); // covering the whole screen
  const endX = width + slant / 2 + 20; // fully off the right edge
  const frame = (x: number) => ({
    transform: `translateX(${x}px) skewX(-${slantDegrees}deg)`,
  });

  const band = document.createElement("div");
  band.setAttribute("aria-hidden", "true");
  Object.assign(band.style, {
    position: "fixed",
    top: "0",
    bottom: "0",
    left: "0",
    width: `${bandWidth}px`,
    zIndex: "70",
    pointerEvents: "none",
    // Main color with a stripe of the theme's third color on the leading edge
    background: `linear-gradient(to right, ${theme.swatch[1]} 0 94%, ${theme.swatch[2]} 94%)`,
    transform: frame(startX).transform,
  });
  document.body.appendChild(band);

  const slide = (from: number, to: number, duration: number) =>
    band.animate([frame(from), frame(to)], {
      duration,
      easing: "cubic-bezier(0.7, 0, 0.3, 1)",
      fill: "forwards",
    }).finished;

  try {
    await slide(startX, coverX, 320);
    await change();
    await settled();
    await slide(coverX, endX, 380);
  } finally {
    band.remove();
    wiping = false;
  }
}

// Switches theme behind the wipe, in the new theme's colors
export function switchTheme(id: ThemeId) {
  if (id === readTheme()) return;
  return wipe(() => applyTheme(id), id);
}
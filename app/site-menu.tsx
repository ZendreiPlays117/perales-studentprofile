"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  defaultTheme,
  readTheme,
  subscribeToTheme,
  switchTheme,
  syncBrowserColor,
  themes,
  wipe,
} from "./themes";

// Add a page to the menu by adding a line here
const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About me" },
  { href: "/files/resume/Resume.pdf", label: "My Resume" },
];

const bar =
  "absolute top-1/2 left-0 -mt-px h-0.5 w-full rounded-full bg-foreground transition-[translate,rotate,opacity] duration-200 motion-reduce:transition-none";

export default function SiteMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // The theme lives on <html> (see themes.ts); the server renders the default one
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, () => defaultTheme);
  useEffect(() => {
    syncBrowserColor(theme);
  }, [theme]);

  // Page changes play the same wipe as theme changes. It waits behind the wipe until
  // the new page has arrived (the path changes), or 1.5s at most.
  const arrived = useRef<(() => void) | null>(null);
  useEffect(() => {
    arrived.current?.();
    arrived.current = null;
  }, [pathname]);

  function goTo(href: string) {
    return wipe(
      () =>
        new Promise<void>((resolve) => {
          arrived.current = resolve;
          router.push(href);
          window.setTimeout(resolve, 1500);
        }),
    );
  }

  // While open: close on outside click and on Escape (focus returns to the button)
  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    // Hidden while the landing screen is up (it marks itself with data-landing="active").
    // z-40 sits under the landing overlay (z-50), so the menu is revealed as that fades out.
    <div
      ref={rootRef}
      className="fixed top-4 left-4 z-40 sm:top-6 sm:left-6 [body:has([data-landing=active])_&]:hidden"
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="grid size-11 place-items-center rounded-lg border border-line bg-surface transition-colors hover:border-accent-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
      >
        <span aria-hidden className="relative block size-5">
          <span
            className={`${bar} ${open ? "translate-y-0 rotate-45" : "-translate-y-1.5"}`}
          />
          <span className={`${bar} ${open ? "opacity-0" : "opacity-100"}`} />
          <span
            className={`${bar} ${open ? "translate-y-0 -rotate-45" : "translate-y-1.5"}`}
          />
        </span>
      </button>

      {/* `invisible` while closed also removes the links from the tab order */}
      <nav
        id="site-menu"
        aria-label="Main"
        className={`absolute top-full left-0 mt-2 w-56 origin-top-left rounded-xl border border-line bg-surface p-2 shadow-lg transition-[opacity,translate,visibility] duration-150 motion-reduce:transition-none ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1">
          {links.map(({ href, label }) => {
            const current =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={(event) => {
                    setOpen(false);
                    const plainClick =
                      event.button === 0 &&
                      !event.metaKey &&
                      !event.ctrlKey &&
                      !event.shiftKey &&
                      !event.altKey;
                    // New-tab clicks and the page you're already on keep the normal link behavior
                    if (!plainClick || current) return;
                    event.preventDefault();
                    void goTo(href);
                  }}
                  aria-current={current ? "page" : undefined}
                  className={`block rounded-lg px-4 py-2.5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none ${
                    current
                      ? "bg-accent text-accent-foreground hover:bg-accent-hover"
                      : "hover:bg-background"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Theme switcher. The menu stays open after a choice so themes can be compared */}
        <div role="group" aria-labelledby="theme-heading" className="mt-2 border-t border-line pt-3">
          <p id="theme-heading" className="px-4 pb-2 text-sm text-muted">
            Theme
          </p>
          <ul className="flex flex-col gap-1">
            {themes.map(({ id, label, swatch }) => (
              <li key={id}>
                <button
                  type="button"
                  aria-pressed={theme === id}
                  onClick={() => switchTheme(id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none ${
                    theme === id
                      ? "border-accent-border"
                      : "border-transparent hover:bg-background"
                  }`}
                >
                  <span>{label}</span>
                  <span aria-hidden className="flex gap-1">
                    {swatch.map((color) => (
                      <span
                        key={color}
                        className="size-3 rounded-full border border-line"
                        style={{ background: color }}
                      />
                    ))}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}
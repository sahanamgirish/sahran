"use client";

import Link from "next/link";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { PRIMARY_NAV_ITEMS } from "@/data/navigation";

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mobileNavId = useId();
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  // Reset transient mobile drawer state when Activity hides the shell on navigation.
  useLayoutEffect(() => {
    return () => setIsMenuOpen(false);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-bg-primary/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-sm focus:border focus:border-accent-hover focus:bg-surface-dark focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-text-primary"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link
          href="/#home"
          onClick={() => setIsMenuOpen(false)}
          className="group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-sm pr-2 text-text-primary transition-colors hover:text-accent-hover"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5 text-accent transition-colors group-hover:text-accent-hover"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5L12 3Z" />
            <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
          </svg>
          <span className="font-serif text-xl font-semibold tracking-[0.14em] uppercase sm:text-2xl">
            SAHRAN
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex lg:items-center lg:gap-1 xl:gap-1.5"
        >
          {PRIMARY_NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-sm px-2.5 py-2 text-[0.8125rem] font-medium tracking-wide text-text-secondary transition-colors hover:text-accent-hover xl:px-3 xl:text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          ref={toggleButtonRef}
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[var(--border-subtle)] bg-surface-dark/70 px-3 text-text-primary transition-colors hover:border-accent hover:text-accent-hover lg:hidden"
          aria-expanded={isMenuOpen}
          aria-controls={mobileNavId}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            >
              <path d="M6 6L18 18" />
              <path d="M18 6L6 18" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            >
              <path d="M4 7H20" />
              <path d="M4 12H20" />
              <path d="M4 17H20" />
            </svg>
          )}
        </button>
      </div>

      {isMenuOpen && (
        <nav
          id={mobileNavId}
          aria-label="Mobile primary navigation"
          className="border-t border-[var(--border-subtle)] bg-bg-secondary px-4 py-4 sm:px-6 lg:hidden"
        >
          <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-1 sm:grid-cols-2">
            {PRIMARY_NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-sm px-3 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-bg-primary/60 hover:text-accent-hover"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-text-muted">
                    {item.sectionNumber}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

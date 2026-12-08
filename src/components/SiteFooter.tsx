import Link from "next/link";

const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Projects", href: "/#projects" },
  { label: "Resume", href: "/#resume" },
  { label: "Contact", href: "/#contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border-strong)] bg-bg-primary text-text-secondary">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="space-y-1.5">
          <p className="font-serif text-lg font-semibold tracking-[0.12em] text-text-primary uppercase">
            SAHRAN
          </p>
          <p className="text-sm text-text-muted">
            The Enchanted Archive &middot; Software Engineering Portfolio.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {FOOTER_QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-text-secondary transition-colors hover:text-accent-hover"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

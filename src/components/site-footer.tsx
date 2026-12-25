import Link from "next/link";
import { ArrowUp } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70">
      <div className="site-container flex flex-col gap-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
        <Link
          aria-label="Back to top"
          className="flex size-9 items-center justify-center rounded-full bg-primary font-serif text-sm text-primary-foreground"
          href="#home"
        >
          U<span className="text-accent">.</span>
        </Link>
        <p className="text-muted-foreground">
          Muhammad Usman Ahmed <span className="mx-1.5 text-border">·</span>
          Medicine, research & service
        </p>
        <div className="flex items-center justify-between gap-6 text-muted-foreground sm:justify-end">
          <span>© 2026</span>
          <Link
            className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-primary"
            href="#home"
          >
            Back to top <ArrowUp aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}

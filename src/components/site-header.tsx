import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { MobileNavigation } from "@/components/mobile-navigation";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Education", href: "#education" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="site-container flex h-[76px] items-center justify-between">
        <Link className="group flex items-center gap-3" href="#home" aria-label="Usman Ahmed, home">
          <span className="flex size-10 items-center justify-center rounded-full bg-primary font-serif text-lg text-primary-foreground transition-transform group-hover:rotate-6">
            U<span className="text-accent">.</span>
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="text-sm font-bold tracking-tight">Muhammad Usman Ahmed</span>
            <span className="text-[0.58rem] font-semibold tracking-[0.17em] text-muted-foreground">
              MEDICINE · RESEARCH · SERVICE
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              className="text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
          <Link
            className={buttonVariants({
              className:
                "h-10 gap-2 rounded-full border border-border bg-transparent px-4 text-xs text-foreground shadow-none hover:border-primary hover:bg-primary hover:text-primary-foreground",
            })}
            href="#contact"
          >
            Let&apos;s connect <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </Link>
        </nav>

        <div className="md:hidden">
          <MobileNavigation links={navigation} />
        </div>
      </div>
    </header>
  );
}

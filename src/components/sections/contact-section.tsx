import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function ContactSection() {
  return (
    <section
      aria-labelledby="contact-title"
      className="site-container pb-16 sm:pb-24"
      id="contact"
    >
      <div className="relative overflow-hidden rounded-[2rem] bg-accent px-6 py-12 sm:px-10 sm:py-16 lg:px-16">
        <div
          aria-hidden="true"
          className="absolute -right-28 -top-40 size-[27rem] rounded-full border border-accent-foreground/10 sm:-right-20 sm:-top-48 sm:size-[35rem]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-20 size-[20rem] rounded-full border border-accent-foreground/10 sm:-right-0 sm:-top-28 sm:size-[27rem]"
        />
        <div className="relative grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-accent-foreground/70">
              <span className="size-1.5 rounded-full bg-primary" />
              05 / LET&apos;S CONNECT
            </p>
            <h2
              className="font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-accent-foreground sm:text-6xl lg:text-7xl"
              id="contact-title"
            >
              Good things start with a{" "}
              <span className="font-normal italic text-primary">conversation.</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-accent-foreground/75 sm:text-base">
              Curious about a research collaboration, student initiative, or
              just want to connect? My inbox is open.
            </p>
          </div>
          <div className="flex flex-col items-start gap-5 lg:items-end">
            <Link
              className={buttonVariants({
                className:
                  "h-12 gap-2 rounded-full bg-primary px-6 text-sm text-primary-foreground shadow-lg shadow-primary/15 hover:bg-primary/90",
              })}
              href="mailto:usmanaahmad577@gmail.com"
            >
              <Mail aria-hidden="true" className="size-4" />
              Email me <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
            <a
              className="inline-flex items-center gap-2 text-xs font-bold text-accent-foreground transition-colors hover:text-primary"
              href="https://www.linkedin.com/in/muhammad-usman-ahmed-23977325b"
              rel="noreferrer"
              target="_blank"
            >
              Connect on LinkedIn <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>
        <div className="relative mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-accent-foreground/15 pt-5 text-[0.65rem] font-semibold text-accent-foreground/65">
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="size-3.5" />
            Islamabad, Pakistan
          </span>
          <span className="inline-flex items-center gap-1.5">
            Always learning, always open to connect
            <ArrowDownRight aria-hidden="true" className="size-3.5" />
          </span>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  HeartPulse,
  MapPin,
  Microscope,
  Stethoscope,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="site-container relative grid min-h-[calc(100svh-76px)] items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-20"
      id="home"
    >
      <div className="fade-up relative z-10 max-w-2xl">
        <div className="mb-7 flex flex-wrap items-center gap-2">
          <Badge className="rounded-full border border-primary/15 bg-primary/8 px-3 py-1.5 text-[0.65rem] font-bold tracking-[0.08em] text-primary hover:bg-primary/8">
            MBBS STUDENT
          </Badge>
          <span className="size-1 rounded-full bg-muted-foreground/50" />
          <span className="text-xs font-medium text-muted-foreground">
            Wah Medical College · Pakistan
          </span>
        </div>

        <h1
          className="max-w-[760px] font-serif text-[clamp(3.7rem,7.5vw,6.9rem)] leading-[0.91] tracking-[-0.055em] text-foreground"
          id="hero-title"
        >
          Medicine needs{" "}
          <span className="text-primary">curiosity.</span>
          <br />
          <span className="font-normal italic text-primary/75">And care.</span>
        </h1>

        <p className="mt-7 max-w-xl text-[1.05rem] leading-8 text-muted-foreground sm:text-lg">
          I&apos;m Muhammad Usman Ahmed—an MBBS student learning to pair
          thoughtful clinical practice with evidence, empathy, and service.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            className={buttonVariants({
              className:
                "h-12 gap-2 rounded-full px-6 text-sm shadow-lg shadow-primary/15 transition-transform hover:-translate-y-0.5",
            })}
            href="#experience"
          >
            Explore my experience <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <Link
            className="inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            href="#contact"
          >
            Let&apos;s connect <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-border pt-5 text-xs font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <MapPin aria-hidden="true" className="size-3.5 text-primary" />
            Wah Cantt, Pakistan
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-35" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-600" />
            </span>
            Open for collaboration
          </span>
        </div>
      </div>

      <div
        aria-label="A visual representation of my approach to clinical learning, research, and community care"
        className="relative mx-auto w-full max-w-[570px] lg:ml-auto"
        role="img"
      >
        <div className="hero-grid relative aspect-[0.97] overflow-hidden rounded-[2rem] bg-primary shadow-2xl shadow-primary/15">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_48%_45%,rgba(112,149,209,0.30),transparent_58%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(150deg,transparent_30%,rgba(4,18,48,0.58)_100%)]" />
          <div className="absolute left-6 right-6 top-6 flex items-center justify-between text-[0.62rem] font-semibold tracking-[0.15em] text-primary-foreground/60 sm:left-8 sm:right-8 sm:top-8">
            <span>FIELD NOTES&nbsp; / &nbsp;2026</span>
            <span>33°46&apos; N · 72°45&apos; E</span>
          </div>

          <div className="hero-orbit left-1/2 top-1/2 size-[72%] -translate-x-1/2 -translate-y-1/2 rotate-[-30deg]" />
          <div className="hero-orbit left-1/2 top-1/2 h-[52%] w-[90%] -translate-x-1/2 -translate-y-1/2 rotate-[28deg] opacity-60" />

          <div className="absolute left-1/2 top-1/2 flex size-[43%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/5 shadow-[0_0_0_12px_rgba(255,255,255,0.035)] backdrop-blur-sm">
            <div className="flex size-[74%] items-center justify-center rounded-full border border-accent/40 bg-primary/80">
              <HeartPulse
                aria-hidden="true"
                className="float-slow size-[42%] stroke-[1.1] text-accent"
              />
            </div>
          </div>

          <div className="absolute left-[9%] top-[29%] hidden items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-[0.62rem] font-semibold tracking-wide text-primary-foreground/90 backdrop-blur-md sm:flex">
            <Stethoscope aria-hidden="true" className="size-3.5 text-accent" />
            CLINICAL LEARNING
          </div>
          <div className="absolute right-[8%] top-[38%] hidden items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-[0.62rem] font-semibold tracking-wide text-primary-foreground/90 backdrop-blur-md sm:flex">
            <Microscope aria-hidden="true" className="size-3.5 text-accent" />
            EVIDENCE & INQUIRY
          </div>
          <div className="absolute bottom-[24%] left-[12%] flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-[0.62rem] font-semibold tracking-wide text-primary-foreground/90 backdrop-blur-md">
            <Check aria-hidden="true" className="size-3.5 text-accent" />
            COMMUNITY & CARE
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between border-t border-white/15 pt-4 text-[0.6rem] font-semibold tracking-[0.14em] text-primary-foreground/60 sm:bottom-8 sm:left-8 sm:right-8">
            <span>LEARN WITH INTENT</span>
            <span>CARE, WITH EVIDENCE</span>
          </div>

          <div className="float-slow absolute right-4 top-[11%] rounded-2xl border border-primary-foreground/70 bg-card p-4 text-foreground shadow-xl sm:right-[-1.25rem] sm:p-5">
            <p className="text-[0.57rem] font-bold tracking-[0.16em] text-muted-foreground">
              RESEARCH
            </p>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="font-serif text-4xl leading-none tracking-tight">01</span>
              <span className="text-[0.62rem] font-semibold text-primary">peer-reviewed publication</span>
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-[0.59rem] font-semibold text-emerald-700">
              <span className="size-1.5 rounded-full bg-emerald-600" />
              Open to collaboration
            </div>
          </div>

          <div className="absolute bottom-[17%] right-[7%] flex size-12 items-center justify-center rounded-full bg-accent text-primary shadow-lg sm:size-14">
            <ArrowDownRight aria-hidden="true" className="size-6" />
          </div>
        </div>

        <div className="absolute -bottom-5 left-5 hidden items-center gap-3 rounded-2xl border border-border/80 bg-card px-4 py-3 shadow-lg sm:flex">
          <div className="flex size-9 items-center justify-center rounded-full bg-secondary text-primary">
            <MapPin aria-hidden="true" className="size-4" />
          </div>
          <div>
            <p className="text-[0.6rem] font-bold tracking-[0.12em] text-muted-foreground">
              BASED IN
            </p>
            <p className="mt-0.5 text-xs font-semibold">Wah Cantt, Pakistan</p>
          </div>
        </div>
      </div>
    </section>
  );
}

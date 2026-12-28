import Link from "next/link";
import { ArrowUpRight, BookOpen, FlaskConical, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { publications } from "@/data/portfolio";

export function ResearchSection() {
  return (
    <section
      aria-labelledby="research-title"
      className="relative overflow-hidden bg-primary py-24 text-primary-foreground sm:py-32"
      id="research"
    >
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.08]">
        <div className="absolute -right-28 -top-52 size-[38rem] rounded-full border border-white" />
        <div className="absolute -right-6 -top-28 size-[28rem] rounded-full border border-white" />
        <div className="absolute -bottom-64 -left-28 size-[38rem] rounded-full border border-white" />
      </div>

      <div className="site-container relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
        <div>
          <p className="mb-4 flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.17em] text-accent">
            <Sparkles aria-hidden="true" className="size-3.5" />
            03 / RESEARCH & EVIDENCE
          </p>
          <h2
            className="max-w-[650px] font-serif text-5xl leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl"
            id="research-title"
          >
            Research for{" "}
            <span className="font-normal italic text-accent">better decisions.</span>
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-primary-foreground/75 sm:text-base sm:leading-8">
            My research interests sit at the intersection of evidence synthesis,
            clinical questions, and clear scientific communication.
          </p>
          <Link
            className={buttonVariants({
              className:
                "mt-8 h-12 gap-2 rounded-full bg-accent px-6 text-sm text-accent-foreground shadow-none hover:bg-accent/85",
            })}
            href="#contact"
          >
            Let&apos;s talk research <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <Card className="relative mx-auto w-full max-w-[460px] overflow-hidden rounded-[1.75rem] border-white/15 bg-white/[0.08] text-primary-foreground shadow-none backdrop-blur-sm">
          <CardContent className="p-6 sm:p-8">
            <div className="flex items-start justify-between">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                <FlaskConical aria-hidden="true" className="size-5" />
              </div>
              <span className="rounded-full border border-white/20 px-3 py-1.5 text-[0.58rem] font-bold tracking-[0.13em] text-primary-foreground/75">
                RESEARCH PROFILE
              </span>
            </div>
            <div className="mt-9 flex items-end gap-3">
              <span className="font-serif text-[6.5rem] leading-[0.8] tracking-[-0.06em] text-accent sm:text-[7.5rem]">
                01
              </span>
              <span className="mb-1 text-[0.65rem] font-bold uppercase leading-5 tracking-[0.13em] text-primary-foreground/75">
                Peer-reviewed<br />publication
              </span>
            </div>
            <Separator className="my-7 bg-white/20" />
            {publications.map((publication) => (
              <div className="flex items-start gap-3" key={publication.doi}>
                <BookOpen
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-accent"
                />
                <div>
                  <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-accent">
                    {publication.type}
                  </p>
                  <h3 className="mt-2 text-sm font-bold leading-6 text-primary-foreground">
                    {publication.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-primary-foreground/65">
                    {publication.authors}
                    <br />
                    {publication.journal} · {publication.detail}
                  </p>
                  <Link
                    className="mt-4 inline-flex items-center gap-1.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-accent"
                    href={publication.doi}
                    rel="noreferrer"
                    target="_blank"
                  >
                    View DOI <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </Link>
                </div>
              </div>
            ))}
            <div className="mt-7 flex items-center justify-between border-t border-white/15 pt-4 text-[0.59rem] font-bold tracking-[0.12em] text-primary-foreground/60">
              <span>OPEN TO COLLABORATION</span>
              <span>WAH CANTT · PK</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

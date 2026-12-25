import { ArrowUpRight, BookOpenCheck, HeartHandshake, Microscope } from "lucide-react";
import Link from "next/link";
import { clinicalSkills } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const approach = [
  {
    icon: BookOpenCheck,
    title: "Stay curious",
    copy: "Ask better questions, keep learning, and stay open to new perspectives.",
  },
  {
    icon: Microscope,
    title: "Follow the evidence",
    copy: "Let reliable research inform clinical thinking and the way we share knowledge.",
  },
  {
    icon: HeartHandshake,
    title: "Put people first",
    copy: "Meet patients, students, and communities with care, respect, and attention.",
  },
];

export function AboutSection() {
  return (
    <section
      aria-labelledby="about-title"
      className="border-y border-border/70 bg-card py-24 sm:py-32"
      id="about"
    >
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div>
            <SectionHeading
              className="[&_.section-title]:max-w-md"
              description="I'm an MBBS student at Wah Medical College, building my foundation in clinical practice while exploring medical research, student leadership, and community service."
              eyebrow="01 / A LITTLE ABOUT ME"
              title="Learn deeply. Care wholeheartedly."
              titleId="about-title"
            />
            <Link
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-primary/70"
              href="https://www.linkedin.com/in/muhammad-usman-ahmed-23977325b"
              rel="noreferrer"
              target="_blank"
            >
              Find me on LinkedIn <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {approach.map(({ icon: Icon, title, copy }, index) => (
              <Card
                className="group rounded-2xl border-border/75 bg-background shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
                key={title}
              >
                <CardContent className="p-5 sm:p-6">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.7} />
                  </div>
                  <p className="mt-7 text-[0.65rem] font-bold tracking-[0.14em] text-muted-foreground">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 font-serif text-xl tracking-tight">{title}</h3>
                  <p className="mt-2 text-xs leading-6 text-muted-foreground">{copy}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-8 border-t border-border pt-8 md:grid-cols-[0.7fr_1.3fr] md:items-center">
          <div className="flex items-center gap-6">
            <div>
              <p className="font-serif text-4xl leading-none text-primary">03</p>
              <p className="mt-2 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                International<br />publications
              </p>
            </div>
            <div className="h-12 w-px bg-border" />
            <div>
              <p className="font-serif text-4xl leading-none text-primary">MS5</p>
              <p className="mt-2 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                Medical student<br />at Wah Medical College
              </p>
            </div>
          </div>
          <div>
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-xs font-semibold">Clinical skills & areas of learning</p>
              <span className="hidden text-[0.62rem] font-medium text-muted-foreground sm:block">
                Continuously developing
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {clinicalSkills.map((skill) => (
                <Badge
                  className="rounded-full border-border/80 bg-background px-3 py-1.5 text-[0.65rem] font-medium text-muted-foreground hover:bg-background"
                  key={skill}
                  variant="outline"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

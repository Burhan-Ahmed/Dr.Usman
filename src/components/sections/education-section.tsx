import { ArrowUpRight, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { education } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section
      aria-labelledby="education-title"
      className="site-container py-24 sm:py-32"
      id="education"
    >
      <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
        <SectionHeading
          description="Every chapter has helped shape the way I think about medicine and the kind of doctor I hope to become."
          eyebrow="05 / EDUCATION"
          title="The foundation of a medical career."
          titleId="education-title"
        />
        <div className="relative flex flex-col gap-3">
          {education.map((item, index) => (
            <Card
              className={`group rounded-2xl border-border/80 shadow-none transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 ${
                item.current ? "bg-secondary/70" : "bg-card"
              }`}
              key={item.institution}
            >
              <CardContent className="flex gap-4 p-5 sm:items-center sm:gap-5 sm:p-6">
                <div
                  className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${
                    item.current
                      ? "bg-primary text-primary-foreground"
                      : "bg-background text-primary"
                  }`}
                >
                  <GraduationCap aria-hidden="true" className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    <p className="text-[0.61rem] font-bold uppercase tracking-[0.1em] text-primary">
                      {item.period}
                    </p>
                    {item.current ? (
                      <Badge className="rounded-full bg-accent px-2 py-0.5 text-[0.53rem] font-bold tracking-wider text-accent-foreground hover:bg-accent">
                        IN PROGRESS
                      </Badge>
                    ) : null}
                  </div>
                  <h3 className="text-sm font-bold leading-6 tracking-tight sm:text-base">
                    {item.institution}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">{item.degree}</p>
                  {item.detail ? (
                    <p className="mt-1 text-[0.68rem] font-medium text-muted-foreground/80">
                      {item.detail}
                    </p>
                  ) : null}
                </div>
                <span className="hidden text-xs font-medium text-muted-foreground sm:block">
                  0{index + 1}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary sm:hidden"
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

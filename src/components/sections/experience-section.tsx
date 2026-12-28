import { Activity, UsersRound } from "lucide-react";
import { ExperienceCard } from "@/components/experience-card";
import { SectionHeading } from "@/components/section-heading";
import {
  clinicalExperience,
  leadershipExperience,
} from "@/data/experience";
import { Card, CardContent } from "@/components/ui/card";

export function ExperienceSection() {
  return (
    <section
      aria-labelledby="experience-title"
      className="site-container py-24 sm:py-32"
      id="experience"
    >
      <div className="mb-12 flex flex-col gap-5 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          description="Clinical placements, elected leadership, and community service have shaped a practical approach to learning and teamwork."
          eyebrow="02 / EXPERIENCE"
          title="Building experience with purpose."
          titleId="experience-title"
        />
        <p className="mb-1 shrink-0 text-xs font-semibold text-muted-foreground">
          Wah Cantt <span className="mx-1 text-primary">/</span> Pakistan
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Activity aria-hidden="true" className="size-4" />
            </span>
            <div>
              <h3 className="text-[0.95rem] font-bold">Clinical experience</h3>
              <p className="mt-0.5 text-[0.65rem] text-muted-foreground">
                Supervised placements & clinical learning
              </p>
            </div>
            <span className="ml-auto text-[0.65rem] font-bold tracking-wider text-muted-foreground">
              01 — 03
            </span>
          </div>
          <div className="grid gap-3">
            {clinicalExperience.map((experience) => (
              <ExperienceCard experience={experience} key={experience.organization} />
            ))}
          </div>
        </div>

        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <UsersRound aria-hidden="true" className="size-4" />
            </span>
            <div>
              <h3 className="text-[0.95rem] font-bold">Leadership & service</h3>
              <p className="mt-0.5 text-[0.65rem] text-muted-foreground">
                Building connections & giving back
              </p>
            </div>
            <span className="ml-auto text-[0.65rem] font-bold tracking-wider text-muted-foreground">
              04 — 09
            </span>
          </div>
          <Card className="overflow-hidden rounded-2xl border-border/80 bg-card shadow-none">
            <CardContent className="relative p-0">
              <div
                aria-hidden="true"
                className="timeline-line absolute bottom-7 left-[2.33rem] top-7 w-px"
              />
              <div className="relative flex flex-col">
                {leadershipExperience.map((experience, index) => (
                  <article
                    className="group flex gap-4 border-b border-border/60 px-4 py-[1.05rem] last:border-0 sm:gap-5 sm:px-5"
                    key={`${experience.organization}-${experience.role}`}
                  >
                    <span className="relative z-10 mt-1.5 flex size-4 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-card">
                      <span className="size-1.5 rounded-full bg-primary" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                        <p className="text-[0.58rem] font-bold uppercase tracking-[0.08em] text-primary">
                          {experience.period}
                        </p>
                        <span className="text-[0.57rem] font-medium text-muted-foreground">
                          {String(index + 4).padStart(2, "0")}
                        </span>
                      </div>
                      <h4 className="mt-1.5 text-xs font-bold leading-5 text-foreground">
                        {experience.organization}
                      </h4>
                      <p className="mt-0.5 text-[0.65rem] font-medium text-muted-foreground">
                        {experience.role} <span className="mx-1 text-border">·</span>
                        {experience.location}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

import { Award, GraduationCap, Presentation } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import {
  conferencePresentations,
  conferencesAndCourses,
  scholarshipsAndAwards,
} from "@/data/achievements";

export function AchievementsSection() {
  return (
    <section
      aria-labelledby="achievements-title"
      className="border-y border-border/70 bg-card py-24 sm:py-32"
      id="achievements"
    >
      <div className="site-container">
        <SectionHeading
          description="Selected conference presentations, awards, and continuing medical education."
          eyebrow="04 / ACHIEVEMENTS"
          title="Recognition along the way."
          titleId="achievements-title"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Card className="rounded-2xl border-border/80 bg-background shadow-none">
            <CardContent className="p-5 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Presentation aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-primary">
                    Conference presentations
                  </p>
                  <h3 className="mt-1 font-serif text-xl">Presenting work & ideas</h3>
                </div>
              </div>
              <div className="divide-y divide-border">
                {conferencePresentations.map((presentation) => (
                  <article className="py-5 first:pt-0 last:pb-0" key={presentation.title}>
                    <p className="text-[0.58rem] font-bold uppercase tracking-[0.09em] text-primary">
                      {presentation.period}
                    </p>
                    <h4 className="mt-2 text-sm font-bold">{presentation.title}</h4>
                    <p className="mt-1 text-xs leading-6 text-muted-foreground">
                      {presentation.event}
                      <br />
                      {presentation.organization}
                    </p>
                    {presentation.detail ? (
                      <p className="mt-2 text-[0.68rem] font-semibold text-foreground">
                        {presentation.detail}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-5">
            <Card className="rounded-2xl border-border/80 bg-background shadow-none">
              <CardContent className="p-5 sm:p-7">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Award aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="font-serif text-xl">Scholarships & awards</h3>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {scholarshipsAndAwards.map((award) => (
                    <article
                      className="rounded-xl border border-border/80 p-4"
                      key={award.title}
                    >
                      <p className="text-[0.58rem] font-bold uppercase tracking-[0.09em] text-primary">
                        {award.period}
                      </p>
                      <h4 className="mt-2 text-sm font-bold">{award.title}</h4>
                      <p className="mt-1 text-xs text-muted-foreground">{award.organization}</p>
                    </article>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-border/80 bg-background shadow-none">
              <CardContent className="p-5 sm:p-7">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-primary">
                    <GraduationCap aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="font-serif text-xl">Courses & conferences</h3>
                </div>
                <ul className="space-y-3">
                  {conferencesAndCourses.map((course) => (
                    <li
                      className="border-l-2 border-primary/25 pl-3 text-xs leading-5 text-muted-foreground"
                      key={course}
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

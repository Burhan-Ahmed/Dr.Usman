import { ArrowUpRight, MapPin } from "lucide-react";
import type { Experience } from "@/data/experience";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface ExperienceCardProps {
  experience: Experience;
  compact?: boolean;
}

export function ExperienceCard({ experience, compact = false }: ExperienceCardProps) {
  return (
    <Card
      className={`group rounded-2xl border-border/80 bg-card shadow-none transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 ${
        compact ? "" : "h-full"
      }`}
    >
      <CardContent className={compact ? "flex gap-4 p-4 sm:p-5" : "flex h-full flex-col p-5 sm:p-6"}>
        <div className="flex items-start justify-between gap-3">
          <Badge
            className="rounded-full border-0 bg-secondary px-2.5 py-1 text-[0.59rem] font-bold uppercase tracking-[0.07em] text-primary hover:bg-secondary"
            variant="outline"
          >
            {experience.period}
          </Badge>
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground/70 transition-colors group-hover:text-primary"
          />
        </div>
        <div className={compact ? "min-w-0" : "mt-5"}>
          <h3 className="text-[0.95rem] font-bold leading-6 tracking-tight text-foreground sm:text-base">
            {experience.organization}
          </h3>
          <p className="mt-1 text-xs font-semibold text-primary">{experience.role}</p>
          {experience.description ? (
            <p className="mt-3 text-[0.78rem] leading-6 text-muted-foreground">
              {experience.description}
            </p>
          ) : null}
          <p className="mt-3 flex items-center gap-1.5 text-[0.65rem] font-medium text-muted-foreground">
            <MapPin aria-hidden="true" className="size-3 shrink-0 text-primary/70" />
            {experience.location}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

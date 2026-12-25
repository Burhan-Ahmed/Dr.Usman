interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  titleId?: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  titleId,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className="section-kicker">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-foreground" />
        {eyebrow}
      </p>
      <h2 className="section-title" id={titleId}>
        {title}
      </h2>
      {description ? <p className="section-copy mt-5">{description}</p> : null}
    </div>
  );
}

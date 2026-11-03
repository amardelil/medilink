import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({
  title, eyebrow, description, align = "left", as = "h2", className,
}: SectionHeadingProps) {
  const Heading = as;
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
          {eyebrow}
        </p>
      ) : null}
      <Heading className="text-3xl font-bold text-ink sm:text-4xl">{title}</Heading>
      {description ? (
        <p className="mt-4 text-lg leading-relaxed text-ink-muted">{description}</p>
      ) : null}
    </div>
  );
}

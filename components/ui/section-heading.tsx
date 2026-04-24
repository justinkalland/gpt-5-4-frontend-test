import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  align?: "left" | "center";
  invert?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  titleClassName,
  descriptionClassName,
  align = "left",
  invert = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "eyebrow",
          invert ? "text-[#d9ba87]" : "text-[var(--accent-deep)]",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "headline-display mt-5 text-[2.9rem] sm:text-[4rem] lg:text-[5rem]",
          invert ? "text-white" : "text-[var(--foreground)]",
          titleClassName,
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          "mt-6 max-w-2xl text-base leading-8 sm:text-lg",
          align === "center" && "mx-auto",
          invert ? "text-white/70" : "text-[var(--muted)]",
          descriptionClassName,
        )}
      >
        {description}
      </p>
    </div>
  );
}

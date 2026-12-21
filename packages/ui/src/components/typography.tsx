import { cn } from "@philipplentzen/ui/lib";
import type { ComponentProps } from "react";

export const Article = (props: ComponentProps<"article">) => {
  const { className, ...otherProps } = props;

  return (
    <article
      className={cn(
        "prose @container w-full max-w-none space-y-1 [&_>_*:not(.not-prose)]:max-w-prose",
        "prose-a:text-secondary-ink prose-a:underline-offset-4",
        "prose-headings:my-0 prose-headings:font-normal prose-headings:leading-none",
        // headings sit in a wrapper with their level label: more space above a heading than below it
        "[&>div:has(>h2)]:mb-6 [&>div:has(>h2):not(:first-child)]:mt-20",
        "[&>div:has(>h3)]:mb-3 [&>div:has(>h3):not(:first-child)]:mt-12",
        "prose-p:text-foreground",
        "prose-strong:text-foreground prose-strong:font-semibold",
        "prose-table:text-text",
        className,
      )}
      {...otherProps}
    />
  );
};

type HeadingLevel = "h1" | "h2" | "h3";

// display suits one heading per section;
// prose suits documents with many headings, such as legal pages
type HeadingSize = "display" | "prose";

type HeadingProps<Level extends HeadingLevel> = ComponentProps<Level> & {
  size?: HeadingSize;
};

const Heading = (props: ComponentProps<"h1"> & { level: HeadingLevel }) => {
  const { level: Level, className, ...otherProps } = props;

  return (
    <div className={"flex w-full flex-col gap-2"}>
      {/* decorative label: screen readers already announce the heading level */}
      <span aria-hidden className={"font-caveat text-foreground/30 leading-4"}>
        {Level}
      </span>
      <Level
        className={cn(
          "font-instrument scroll-mt-[calc(--spacing(6)+var(--padding-width))] tracking-tight lowercase transition-colors",
          className,
        )}
        {...otherProps}
      />
    </div>
  );
};

export const H1 = (props: HeadingProps<"h1">) => {
  const { size = "display", className, ...otherProps } = props;

  return (
    <Heading
      level={"h1"}
      className={cn(
        "text-primary relative",
        size === "display"
          ? "text-[min(var(--text-8xl),14.5cqw)] leading-18"
          : "text-[min(var(--text-6xl),12cqw)] leading-none",
        className,
      )}
      {...otherProps}
    />
  );
};

export const H2 = (props: HeadingProps<"h2">) => {
  const { size = "display", className, ...otherProps } = props;

  return (
    <Heading
      level={"h2"}
      className={cn(
        "text-primary relative",
        size === "display"
          ? "text-[min(var(--text-7xl),14.5cqw)] leading-12"
          : "text-[min(var(--text-4xl),10cqw)] leading-none",
        className,
      )}
      {...otherProps}
    />
  );
};

export const H3 = (props: HeadingProps<"h3">) => {
  const { size = "display", children, className, ...otherProps } = props;

  return (
    <Heading
      level={"h3"}
      className={cn(
        "text-accent-ink relative",
        size === "display"
          ? "text-[min(var(--text-5xl),14.5cqw)] leading-[0.833]"
          : "text-[min(var(--text-3xl),9cqw)] leading-none",
        className,
      )}
      {...otherProps}
    >
      <i className={"inline-block"}>{children}</i>
    </Heading>
  );
};

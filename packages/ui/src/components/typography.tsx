import { cn } from "@philipplentzen/ui/lib";
import type { ComponentProps } from "react";

export const Article = (props: ComponentProps<"article">) => {
  const { className, ...otherProps } = props;

  return (
    <article
      className={cn(
        "prose @container w-full max-w-none space-y-1 [&_>_*:not(.not-prose)]:max-w-prose",
        "prose-a:text-secondary",
        "prose-headings:my-0 prose-headings:font-normal prose-headings:leading-none",
        "prose-p:text-foreground",
        "prose-strong:text-secondary",
        "prose-table:text-text",
        className,
      )}
      {...otherProps}
    />
  );
};

type HeadingLevel = "h1" | "h2" | "h3";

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

export const H1 = (props: ComponentProps<"h1">) => {
  const { className, ...otherProps } = props;

  return (
    <Heading
      level={"h1"}
      className={cn(
        "text-primary relative text-[min(var(--text-8xl),14.5cqw)] leading-18",
        className,
      )}
      {...otherProps}
    />
  );
};

export const H2 = (props: ComponentProps<"h2">) => {
  const { className, ...otherProps } = props;

  return (
    <Heading
      level={"h2"}
      className={cn(
        "text-primary relative text-[min(var(--text-7xl),14.5cqw)] leading-12",
        className,
      )}
      {...otherProps}
    />
  );
};

export const H3 = (props: ComponentProps<"h3">) => {
  const { children, className, ...otherProps } = props;

  return (
    <Heading
      level={"h3"}
      className={cn(
        "text-accent relative text-[min(var(--text-5xl),14.5cqw)] leading-[0.833]",
        className,
      )}
      {...otherProps}
    >
      <i className={"inline-block"}>{children}</i>
    </Heading>
  );
};

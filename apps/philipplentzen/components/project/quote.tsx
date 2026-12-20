import { cn } from "@philipplentzen/ui/lib";
import type { ComponentProps } from "react";
import type { Quote } from "@/lib/content";

type ProjectQuoteProps = ComponentProps<"figure"> & {
  quote: Quote;
};

export const ProjectQuote = ({
  quote,
  className,
  ...otherProps
}: ProjectQuoteProps) => (
  <figure className={cn("flex flex-col gap-1", className)} {...otherProps}>
    <blockquote className={"font-instrument text-foreground italic"}>
      „{quote.text}“
    </blockquote>
    <figcaption className={"text-muted-foreground text-sm"}>
      {quote.author}
    </figcaption>
  </figure>
);

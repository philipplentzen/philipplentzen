import { cn } from "@philipplentzen/ui/lib";
import type { ComponentProps } from "react";

export const Card = ({ className, ...props }: ComponentProps<"div">) => {
  return (
    <div
      data-slot={"card"}
      className={cn(
        "group/card bg-card text-card-foreground ring-border ring-offset-background @container/card relative m-1 grid overflow-hidden rounded-xl border p-(--padding-width) ring-1 ring-offset-4 has-data-[slot=card-tile]:p-0",
        className,
      )}
      {...props}
    />
  );
};

export const CardTile = ({ className, ...props }: ComponentProps<"div">) => {
  return (
    <div
      data-slot={"card-tile"}
      className={cn(
        "group/card-tile @container/card-tile relative grid p-(--padding-width)",
        className,
      )}
      {...props}
    />
  );
};

import { cn } from "@philipplentzen/ui/lib";
import type { ReactNode } from "react";

type PageHeroProps = {
  color?: string;
  mockup?: ReactNode;
  children: ReactNode;
};

export const PageHero = ({ color, mockup, children }: PageHeroProps) => (
  <div
    className={cn(
      "@container relative flex flex-col justify-end gap-y-8 pt-64 pb-4 sm:pb-16 2xl:pt-96 2xl:pb-32",
      // the mockup is half as wide as the hero and has an aspect ratio of 1.26:
      // this ratio keeps the hero at least as tall as the mockup
      mockup != null && "sm:aspect-[2.52]",
      "before:to-accent/10 before:absolute before:-inset-x-(--padding-width) before:inset-y-0 before:bg-radial-[at_10%_10%] before:from-(--project-color)/30",
    )}
    style={{ "--project-color": color ?? "var(--secondary)" }}
  >
    {mockup && (
      <div
        className={
          "absolute -right-(--padding-width) bottom-0 -z-10 hidden w-1/2 sm:block"
        }
      >
        {mockup}
      </div>
    )}
    {children}
  </div>
);

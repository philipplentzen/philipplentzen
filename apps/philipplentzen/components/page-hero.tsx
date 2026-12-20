import { cn } from "@philipplentzen/ui/lib";
import type { ReactNode } from "react";

type PageHeroProps = {
  color?: string;
  children: ReactNode;
};

export const PageHero = ({ color, children }: PageHeroProps) => (
  <div
    className={cn(
      "@container relative flex flex-col gap-y-8 pt-64 pb-4 sm:pb-16 2xl:pt-96 2xl:pb-32",
      "before:to-accent/10 before:absolute before:-inset-x-(--padding-width) before:inset-y-0 before:bg-radial-[at_10%_10%] before:from-(--project-color)/30",
    )}
    style={{ "--project-color": color ?? "var(--secondary)" }}
  >
    {children}
  </div>
);

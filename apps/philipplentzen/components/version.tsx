import { cn } from "@philipplentzen/ui/lib";
import type { ComponentProps } from "react";
import { isEndToEndTest } from "@/lib/environment";
import packageJson from "../package.json";

export const Version = ({
  className,
  ...otherProps
}: ComponentProps<"span">) => {
  return (
    <span
      className={cn("text-muted-foreground font-mono text-xs", className)}
      {...otherProps}
    >
      {isEndToEndTest ? "E2E Mode" : `v${packageJson.version}`}
    </span>
  );
};

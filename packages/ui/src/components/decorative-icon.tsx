import { cn } from "@philipplentzen/ui/lib";
import type { ComponentProps } from "react";
import { buttonVariants } from "./button.styles";

// looks like an icon button but is hidden from assistive technology and takes no focus
export const DecorativeIcon = ({
  className,
  ...otherProps
}: ComponentProps<"div">) => {
  return (
    <div
      aria-hidden
      // no pointer events: the icon never takes the pressed state of a button
      className={cn(
        buttonVariants({ size: "icon" }),
        "pointer-events-none",
        className,
      )}
      {...otherProps}
    />
  );
};

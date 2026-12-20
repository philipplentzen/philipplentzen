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
      className={cn(buttonVariants({ size: "icon" }), className)}
      {...otherProps}
    />
  );
};

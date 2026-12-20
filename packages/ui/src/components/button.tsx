"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cn } from "@philipplentzen/ui/lib";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "./button.styles";

const Button = ({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) => {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
};

export { Button };

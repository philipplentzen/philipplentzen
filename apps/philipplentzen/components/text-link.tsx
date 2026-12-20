import { type Button, buttonVariants, linkVariants } from "@philipplentzen/ui";
import { cn } from "@philipplentzen/ui/lib";
import Link from "next/link";
import type { ComponentProps } from "react";

type ButtonStyle = Pick<ComponentProps<typeof Button>, "variant" | "size">;

export const TextLink = ({
  className,
  ...otherProps
}: ComponentProps<typeof Link>) => {
  return <Link className={cn(linkVariants(), className)} {...otherProps} />;
};

// a link that looks like a button but keeps link semantics for assistive technology
export const ButtonLink = ({
  className,
  variant,
  size,
  ...otherProps
}: ComponentProps<typeof Link> & ButtonStyle) => {
  return (
    <Link
      className={cn(buttonVariants({ variant, size }), className)}
      {...otherProps}
    />
  );
};

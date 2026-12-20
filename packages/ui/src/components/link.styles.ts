import { cva } from "class-variance-authority";

export const linkVariants = cva(
  "hover:text-secondary-ink focus-visible:outline-accent-ink rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
);

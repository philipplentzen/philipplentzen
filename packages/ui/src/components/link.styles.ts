import { cva } from "class-variance-authority";

export const linkVariants = cva(
  "hover:text-secondary focus-visible:outline-accent rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
);

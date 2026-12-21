import { Article, H1, H2, H3 } from "@philipplentzen/ui";
import { cn } from "@philipplentzen/ui/lib";
import type { MDXComponents } from "mdx/types";
import { TextLink } from "@/components/text-link";

export const useMDXComponents = (components: MDXComponents): MDXComponents => {
  return {
    // mdx passes its components map to the wrapper, which is not a dom attribute
    wrapper: ({ components: _, ...props }) => <Article {...props} />,
    // the shared link style adds the themed focus outline to prose links
    a: ({ href = "", ...props }) => <TextLink href={href} {...props} />,
    h1: H1,
    h2: H2,
    h3: H3,
    hr: ({ className, ...props }) => (
      <hr
        className={cn(
          "divider-top relative my-4 h-px overflow-visible border-none",
          className,
        )}
        {...props}
      />
    ),
    ...components,
  };
};

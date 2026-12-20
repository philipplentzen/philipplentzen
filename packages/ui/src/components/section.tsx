import { cn } from "@philipplentzen/ui/lib";
import type { ComponentProps } from "react";

export const Section = (props: ComponentProps<"section">) => {
  const { children, className, ...otherProps } = props;

  return (
    <section
      className={cn(
        "group/section relative flex flex-col gap-y-6 pt-[calc(var(--divider-height)_+_var(--padding-width))] pb-(--divider-height)",
        className,
      )}
      {...otherProps}
    >
      <div
        className={
          "divider-top divider-bottom absolute -inset-x-(--padding-width) top-0 h-(--divider-height)"
        }
      />
      {children}
      <div
        className={
          "absolute top-(--divider-height) -left-(--padding-width) mt-2 ml-2 hidden size-2 border-t border-l sm:block"
        }
      />
      <div
        className={
          "absolute top-(--divider-height) -right-(--padding-width) mt-2 mr-2 hidden size-2 border-t border-r sm:block"
        }
      />
      <div
        className={
          "absolute -right-(--padding-width) bottom-0 mr-2 mb-2 hidden size-2 border-r border-b sm:block"
        }
      />
      <div
        className={
          "absolute bottom-0 -left-(--padding-width) mb-2 ml-2 hidden size-2 border-b border-l sm:block"
        }
      />
    </section>
  );
};

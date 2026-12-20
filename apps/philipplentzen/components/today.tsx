"use client";

import { cn } from "@philipplentzen/ui/lib";
import { type ComponentProps, useSyncExternalStore } from "react";
import { isEndToEndTest } from "@/lib/environment";

// the date does not change while the page is open, so nothing to subscribe to
const subscribe = () => () => {};
const formatToday = () => new Date().toLocaleDateString("de-DE");
// the static export runs on the build day, so the server renders no date
const formatServerToday = () => null;

export const Today = ({ className, ...otherProps }: ComponentProps<"span">) => {
  const today = useSyncExternalStore(subscribe, formatToday, formatServerToday);

  if (isEndToEndTest) {
    return (
      <span className={className} {...otherProps}>
        E2E Mode
      </span>
    );
  }

  return (
    // reserves the width of "dd.mm.yyyy" so that the header doesn't shift on hydration
    <span
      className={cn("inline-block min-w-[10ch] text-right", className)}
      {...otherProps}
    >
      {today}
    </span>
  );
};

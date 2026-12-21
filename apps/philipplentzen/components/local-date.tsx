"use client";

import { type ComponentProps, useSyncExternalStore } from "react";
import { isEndToEndTest } from "@/lib/environment";

// the date in Aachen, not the visitor's
const dateFormat = new Intl.DateTimeFormat("de-DE", {
  timeZone: "Europe/Berlin",
  dateStyle: "medium",
});

// the date does not change while the page is open, so nothing to subscribe to
const subscribe = () => () => {};
const formatToday = () => dateFormat.format(new Date());
// the static export runs at build time, so the server renders no date
const formatServerToday = () => null;

export const LocalDate = ({
  className,
  ...otherProps
}: ComponentProps<"span">) => {
  const today = useSyncExternalStore(subscribe, formatToday, formatServerToday);

  return (
    <span className={className} {...otherProps}>
      aachen,{" "}
      {/* reserves the width of "dd.mm.yyyy" so that the header doesn't shift on hydration */}
      <span className={"inline-block min-w-[10ch] tabular-nums"}>
        {isEndToEndTest ? "E2E Mode" : today}
      </span>
    </span>
  );
};

"use client";

import { useEffect, useRef, useState } from "react";

export type CopyStatus = "idle" | "copied" | "failed";

type CopyToClipboardOptions = {
  /** time until the status falls back to "idle" */
  resetDelayMilliseconds?: number;
};

export const useCopyToClipboard = ({
  resetDelayMilliseconds = 2000,
}: CopyToClipboardOptions = {}) => {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const resetTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(resetTimeout.current), []);

  // restarts the delay on every copy, also when the status stays the same
  const show = (next: CopyStatus) => {
    clearTimeout(resetTimeout.current);
    setStatus(next);
    resetTimeout.current = setTimeout(
      () => setStatus("idle"),
      resetDelayMilliseconds,
    );
    return next;
  };

  const copyToClipboard = async (value: string): Promise<CopyStatus> => {
    // insecure origins and old browsers have no clipboard api
    if (!navigator.clipboard?.writeText) {
      return show("failed");
    }
    try {
      await navigator.clipboard.writeText(value);
      return show("copied");
    } catch {
      // writeText rejects when the permission is denied or the document has no focus
      return show("failed");
    }
  };

  return [status, copyToClipboard] as const;
};

"use client";

import { CheckIcon, CopyIcon, XIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { useCopyToClipboard } from "../hooks/use-copy-to-clipboard";
import { Button } from "./button";

type CopyButtonProps = Omit<
  ComponentProps<typeof Button>,
  "children" | "size" | "onClick"
> & {
  value: string;
};

export const CopyButton = ({
  variant = "ghost",
  value,
  ...otherProps
}: CopyButtonProps) => {
  const [status, copyToClipboard] = useCopyToClipboard();
  const label = {
    idle: `"${value}" in die Zwischenablage kopieren`,
    copied: "Kopiert!",
    failed:
      "Kopieren fehlgeschlagen. Bitte markiere den Text und kopiere ihn von Hand.",
  }[status];
  const Icon = { idle: CopyIcon, copied: CheckIcon, failed: XIcon }[status];
  const statusVariant = (
    { idle: variant, copied: "default", failed: "destructive" } as const
  )[status];

  return (
    <>
      <Button
        variant={statusVariant}
        size={"icon"}
        onClick={() => copyToClipboard(value)}
        title={label}
        aria-label={label}
        {...otherProps}
      >
        <Icon />
      </Button>
      <span className={"sr-only"} aria-live={"polite"}>
        {status === "idle" ? "" : label}
      </span>
    </>
  );
};

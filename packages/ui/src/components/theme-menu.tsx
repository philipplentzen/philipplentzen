"use client";

import { MonitorIcon, MoonIcon, SunIcon, SunMoonIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "./button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "./dropdown-menu";

const label = "Farbschema wählen";

export const ThemeMenu = () => {
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button size="icon-lg" variant="ghost" />}
        title={label}
        aria-label={label}
      >
        <SunMoonIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align={"end"}>
        {/* next-themes knows the theme only after mount, and its default is "system" */}
        <DropdownMenuRadioGroup
          value={theme ?? "system"}
          onValueChange={setTheme}
        >
          <DropdownMenuRadioItem value={"light"}>
            <SunIcon />
            Hell
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value={"dark"}>
            <MoonIcon />
            Dunkel
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value={"system"}>
            <MonitorIcon />
            System
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

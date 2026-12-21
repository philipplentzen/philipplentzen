"use client";

import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@philipplentzen/ui";
import { cn } from "@philipplentzen/ui/lib";
import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavigationEntry = { href: string; title: string };

// anchor links never count as current: the pathname does not carry the hash
const isCurrent = (href: string, pathname: string) => {
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
};

export const SiteNavigation = ({ items }: { items: NavigationEntry[] }) => {
  const pathname = usePathname();

  return (
    <>
      <NavigationMenu className={"hidden lg:flex"}>
        <NavigationMenuList>
          {items.map((item) => (
            <NavigationMenuItem key={item.href}>
              <NavigationMenuLink
                active={isCurrent(item.href, pathname)}
                className={cn(
                  navigationMenuTriggerStyle(),
                  "data-active:text-secondary-ink data-active:underline data-active:underline-offset-4",
                )}
                render={<Link href={item.href} />}
              >
                {item.title}
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              size={"lg"}
              variant={"ghost"}
              className={"font-mono lowercase lg:hidden"}
            />
          }
        >
          <MenuIcon data-icon={"inline-start"} />
          {/* phones show only the icon, and screen readers still get the label */}
          <span className={"max-sm:sr-only"}>Menü</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align={"end"} className={"min-w-48"}>
          {items.map((item) => (
            <DropdownMenuLinkItem
              key={item.href}
              closeOnClick
              aria-current={isCurrent(item.href, pathname) ? "page" : undefined}
              className={"min-h-11 px-3 font-mono text-base lowercase"}
              render={<Link href={item.href} />}
            >
              {item.title}
            </DropdownMenuLinkItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

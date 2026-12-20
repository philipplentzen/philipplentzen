import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
  ThemeMenu,
} from "@philipplentzen/ui";
import { cn } from "@philipplentzen/ui/lib";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/text-link";
import { Today } from "@/components/today";

export const navigationItems = [
  { href: "/", title: "Startseite" },
  { href: "/#showcase", title: "Showcase" },
  { href: "/#about-me", title: "Über mich" },
  { href: "/#contact", title: "Kontakt" },
];

export const SiteHeader = () => {
  return (
    <header className={"relative flex flex-col"}>
      <div
        className={
          "text-muted-foreground relative flex h-(--divider-height) flex-none items-center justify-between px-(--padding-width)"
        }
      >
        <div className={"font-mono"}>
          <ul className={"flex gap-x-2"}>
            <li>
              <ButtonLink
                size={"xs"}
                variant={"ghost"}
                href={"https://status.philipplentzen.dev"}
                title={"Status"}
              >
                status
              </ButtonLink>
            </li>
          </ul>
        </div>
        <Today className={"font-caveat leading-4 font-medium"} />
      </div>

      <div
        className={
          "divider-top divider-bottom relative flex h-full items-center justify-between px-(--padding-width)"
        }
      >
        <div className={"-ml-2"}>
          <Link
            href={"/"}
            title={"Startseite"}
            aria-label={"Startseite"}
            className={cn(
              "block rounded p-2 transition-all",
              "focus-visible:border-ring focus-visible:ring-ring/50 border border-transparent outline-none focus-visible:ring-[3px]",
            )}
          >
            <Logo className={"h-8"} />
          </Link>
        </div>
        <div className={"flex items-center gap-4"}>
          <NavigationMenu className={"hidden lg:flex"}>
            <NavigationMenuList>
              {navigationItems.map((item) => (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuLink
                    className={navigationMenuTriggerStyle()}
                    render={
                      <Link
                        href={item.href}
                        title={item.title}
                        aria-label={item.title}
                      />
                    }
                  >
                    {item.title}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
          <div className={"bg-border hidden h-10 w-px lg:block"} />
          <ThemeMenu />
        </div>
      </div>
    </header>
  );
};

import { ThemeMenu } from "@philipplentzen/ui";
import { cn } from "@philipplentzen/ui/lib";
import Link from "next/link";
import { LocalDate } from "@/components/local-date";
import { Logo } from "@/components/logo";
import { SiteNavigation } from "@/components/site-navigation";

export const navigationItems = [
  { href: "/", title: "Startseite" },
  { href: "/projects", title: "Projekte" },
  { href: "/#about-me", title: "Über mich" },
  { href: "/#contact", title: "Kontakt" },
];

export const SiteHeader = () => {
  return (
    <header className={"relative flex flex-col"}>
      <div
        className={
          "text-muted-foreground flex h-(--divider-height) flex-none items-center justify-end px-(--padding-width)"
        }
      >
        <LocalDate className={"font-caveat leading-4 font-medium"} />
      </div>

      <div
        className={
          "divider-top divider-bottom relative flex h-full items-center justify-between px-(--padding-width)"
        }
      >
        <div className={"-ml-2"}>
          <Link
            href={"/"}
            aria-label={"Startseite"}
            className={cn(
              "block rounded p-2 transition-all",
              "focus-visible:border-ring focus-visible:ring-ring/50 border border-transparent outline-none focus-visible:ring-[3px]",
            )}
          >
            <Logo className={"h-6 sm:h-8"} />
          </Link>
        </div>
        <div className={"flex items-center gap-1 sm:gap-2"}>
          <SiteNavigation items={navigationItems} />
          <ThemeMenu />
        </div>
      </div>
    </header>
  );
};

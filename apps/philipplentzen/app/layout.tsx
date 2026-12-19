import { Logo } from "@/components/logo";
import { ThemeMenu } from "@/components/theme-menu";
import { Today } from "@/components/today";
import "@philipplentzen/ui/globals.css";
import {
  Button,
  Card,
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@philipplentzen/ui";
import { cn } from "@philipplentzen/ui/lib";
import { SparklesIcon } from "lucide-react";
import type { Metadata } from "next";
import { Caveat, Fira_Code, Instrument_Serif, Inter } from "next/font/google";
import Link from "next/link";
import { ThemeProvider } from "next-themes";
import type { PropsWithChildren } from "react";
import { Version } from "@/components/version";

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const fira = Fira_Code({
  variable: "--font-fira",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// SITE_URL is set at build time for previews; production falls back to the canonical URL.
const baseURL = new URL(
  process.env.SITE_URL ??
    (process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : "https://www.philipplentzen.dev"),
);

const navigationItems = [
  {
    href: "/",
    title: "Startseite",
  },
  {
    href: "/#showcase",
    title: "Showcase",
  },
  {
    href: "/#about-me",
    title: "Über mich",
  },
  {
    href: "/#contact",
    title: "Kontakt",
  },
];

export const metadata: Metadata = {
  metadataBase: baseURL,
  title: {
    default: `philipp lentzen development - kreativer entwickler.`,
    template: `philipp lentzen development - %s.`,
  },
  description: `philipp lentzen - kreativer entwickler, digitaler tüftler & öcher jong.`,
  openGraph: {
    url: baseURL,
    title: `philipp lentzen development - kreativer entwickler.`,
    description: `philipp lentzen - kreativer entwickler, digitaler tüftler & öcher jong.`,
    siteName: `philipp lentzen development`,
    locale: `de_DE`,
    type: `website`,
  },
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html
      className={cn(
        "bg-background text-foreground selection:bg-accent selection:text-secondary max-w-dvw overflow-x-hidden scroll-smooth antialiased transition-colors",
        "before:fixed before:inset-0 before:bg-[url(/images/noise.png)] before:opacity-70",
        caveat.variable,
        fira.variable,
        instrument.variable,
        inter.variable,
      )}
      lang={"de"}
      suppressHydrationWarning
    >
      <body className={"relative max-w-screen overflow-x-hidden"}>
        {process.env.NODE_ENV === "development" && (
          <div className={"fixed top-0 right-0 z-50 text-xs leading-none"}>
            <span className={"hidden max-sm:inline-block"}>none</span>
            <span className={"hidden sm:max-md:inline-block"}>sm</span>
            <span className={"hidden md:max-lg:inline-block"}>md</span>
            <span className={"hidden lg:max-xl:inline-block"}>lg</span>
            <span className={"hidden xl:max-2xl:inline-block"}>xl</span>
            <span className={"hidden 2xl:inline-block"}>2xl</span>
          </div>
        )}
        <div hidden />

        <ThemeProvider>
          <div
            className={cn(
              "[--divider-height:--spacing(8)] [--edge-width:--spacing(24)] [--header-height:calc(--spacing(16)+var(--divider-height))] [--padding-width:--spacing(4)] [--pattern-size:--spacing(2)]",
              "sm:[--padding-width:--spacing(6)] lg:[--padding-width:--spacing(8)]",
              "relative isolate container mx-auto grid w-full",
              "grid-rows-[var(--header-height)_minmax(calc(100dvh-(var(--header-height)+var(--divider-height))),1fr)_var(--divider-height)_auto]",
              "grid-cols-1 md:grid-cols-[var(--edge-width)_minmax(0,1fr)_var(--edge-width)]",
            )}
          >
            <div
              className={cn(
                "relative col-start-1 row-span-full hidden md:block",
                "before:bg-border before:absolute before:left-0 before:h-full before:w-px",
                "after:bg-border after:absolute after:right-0 after:h-full after:w-px",
              )}
            />
            <div
              className={cn(
                "relative col-start-3 row-span-full hidden md:block",
                "before:bg-border before:absolute before:left-0 before:h-full before:w-px",
                "after:bg-border after:absolute after:right-0 after:h-full after:w-px",
              )}
            />
            <header className={cn("relative flex flex-col")}>
              <div
                className={cn(
                  "text-muted-foreground relative flex h-(--divider-height) flex-none items-center justify-between px-(--padding-width)",
                )}
              >
                <div className={"font-mono"}>
                  <ul className={"flex gap-x-2"}>
                    <li>
                      <Button
                        size={"xs"}
                        variant={"ghost"}
                        nativeButton={false}
                        render={
                          <Link
                            href={"https://status.philipplentzen.dev"}
                            title={"Status"}
                          />
                        }
                      >
                        status
                      </Button>
                    </li>
                  </ul>
                </div>
                <Today className={"font-caveat leading-4 font-medium"} />
              </div>

              <div
                className={cn(
                  "relative flex h-full items-center justify-between px-(--padding-width)",
                  "before:bg-border before:absolute before:top-0 before:left-[-100vw] before:h-px before:w-[200vw]",
                  "after:bg-border after:absolute after:bottom-0 after:left-[-100vw] after:h-px after:w-[200vw]",
                )}
              >
                <div className={"-ml-2"}>
                  <Link
                    href={"/"}
                    title={"Startseite"}
                    aria-label={"Startseite"}
                    tabIndex={0}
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
            <main className={cn("@container relative px-(--padding-width)")}>
              {children}
            </main>
            <div
              className={cn(
                "relative",
                "before:bg-border before:absolute before:top-0 before:left-[-100vw] before:h-px before:w-[200vw]",
                "after:bg-border after:absolute after:bottom-0 after:left-[-100vw] after:h-px after:w-[200vw]",
              )}
            />
            <footer className={"grid gap-8 p-(--padding-width) lg:grid-cols-2"}>
              <Card className={"p-4 sm:p-8"}>
                <i
                  className={
                    "font-instrument text-accent relative block text-[min(var(--text-5xl),14cqw)] leading-[0.833] lowercase"
                  }
                >
                  Das war&apos;s von mir...
                </i>
                <span
                  className={"text-primary mt-1 block text-sm lowercase italic"}
                >
                  ...Nun bist du dran!
                </span>
                <Button
                  variant={"outline"}
                  className={"mt-2 w-fit"}
                  nativeButton={false}
                  render={
                    <Link
                      href={"mailto:kontakt@philipplentzen.dev"}
                      title={"E-Mail schreiben"}
                      aria-label={"E-Mail schreiben"}
                    />
                  }
                >
                  <SparklesIcon />
                  Lass uns loslegen!
                </Button>
              </Card>
              <div
                className={
                  "text-primary grid grid-cols-2 gap-y-4 text-sm sm:grid-cols-3 lg:grid-cols-2 2xl:grid-cols-3"
                }
              >
                <div className={"flex flex-col justify-end"}>
                  <span className={"text-secondary text-xs"}>Erkunden</span>
                  <ul className={"space-y-px"}>
                    {navigationItems.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          title={`Zu ${item.title} navigieren`}
                          aria-label={`Zu ${item.title} navigieren`}
                          tabIndex={0}
                          className={cn(
                            "hover:text-secondary rounded transition-colors",
                            "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none",
                          )}
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={"flex flex-col justify-end"}>
                  <span className={"text-secondary text-xs"}>Rechtliches</span>
                  <ul>
                    <li>
                      <Link
                        href={"/impressum"}
                        title={"Impressum"}
                        aria-label={"Zu Impressum navigieren"}
                        tabIndex={0}
                        className={cn(
                          "hover:text-secondary rounded transition-all",
                          "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none",
                        )}
                      >
                        Impressum
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className={"flex flex-col justify-end"}>
                  <span className={"text-secondary text-xs"}>Kontakt</span>
                  <ul>
                    <li>
                      <Link
                        href={"mailto:kontakt@philipplentzen.dev"}
                        title={"E-Mail schreiben"}
                        aria-label={"E-Mail schreiben"}
                        tabIndex={0}
                        className={cn(
                          "hover:text-secondary rounded transition-all",
                          "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none",
                        )}
                      >
                        kontakt@philipplentzen.dev
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div
                className={
                  "col-span-full flex flex-col items-center justify-center gap-2"
                }
              >
                <div
                  className={
                    "from-secondary to-accent aspect-square h-16 bg-radial-[at_0%_0%] mask-[url(/pl.svg)] mask-center mask-no-repeat"
                  }
                ></div>
                <Version />
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

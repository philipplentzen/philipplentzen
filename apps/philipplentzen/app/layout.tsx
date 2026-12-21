import "./globals.css";
import { BreakpointIndicator } from "@philipplentzen/ui";
import { cn } from "@philipplentzen/ui/lib";
import type { Metadata } from "next";
import { Caveat, Fira_Code, Instrument_Serif, Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import type { PropsWithChildren } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const firaCode = Fira_Code({
  variable: "--font-fira",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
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
const siteUrl = new URL(
  process.env.SITE_URL ??
    (process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : "https://www.philipplentzen.dev"),
);
const title = "philipp lentzen development - kreativer entwickler.";
const description =
  "philipp lentzen - kreativer entwickler, digitaler tüftler & öcher jong.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: title,
    template: "philipp lentzen development - %s.",
  },
  description,
  openGraph: {
    url: siteUrl,
    title,
    description,
    siteName: "philipp lentzen development",
    locale: "de_DE",
    type: "website",
  },
};

const RootLayout = ({ children }: PropsWithChildren) => {
  return (
    <html
      className={cn(
        // overflow on html keeps the viewport from taking the overflow of body: body must clip it itself
        "bg-background text-foreground selection:bg-accent selection:text-accent-foreground overflow-x-clip antialiased transition-colors motion-safe:scroll-smooth",
        "before:fixed before:inset-0 before:bg-[url(/images/noise.png)] before:opacity-70",
        caveat.variable,
        firaCode.variable,
        instrumentSerif.variable,
        inter.variable,
      )}
      lang={"de"}
      suppressHydrationWarning
    >
      {/* 100vw hairlines exceed the client width by the scrollbar width */}
      <body className={"relative overflow-x-clip"}>
        {process.env.NODE_ENV === "development" && <BreakpointIndicator />}
        {/* next.js skips the scroll to top on navigation when the first element is fixed or sticky */}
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
            <SiteHeader />
            <main className={"@container relative px-(--padding-width)"}>
              {children}
            </main>
            <div className={"divider-top divider-bottom relative"} />
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;

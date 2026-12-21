import { existsSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import {
  Article,
  Card,
  CardTile,
  CopyButton,
  DecorativeIcon,
  H2,
  H3,
  Section,
} from "@philipplentzen/ui";
import { cn } from "@philipplentzen/ui/lib";
import {
  ArrowUpRightIcon,
  GithubIcon,
  InboxIcon,
  LinkedinIcon,
} from "lucide-react";
import Image from "next/image";
import { ProjectList } from "@/components/project/list";
import { TextLink } from "@/components/text-link";
import { YourNewWebsite } from "@/components/your-new-website";
import HowIWork from "./_about-me/how-i-work.mdx";
import WhatIDo from "./_about-me/what-i-do.mdx";
import WhoIAm from "./_about-me/who-i-am.mdx";

// the portrait follows later: until the file exists, the card shows only the text
const hasPortrait = existsSync(
  path.join(process.cwd(), "public/images/portrait.jpg"),
);

const HomePage = async () => {
  return (
    <>
      <div
        className={cn(
          "relative flex flex-col gap-y-8 pt-64 pb-4 sm:pb-16 2xl:pt-96 2xl:pb-32",
          "before:bg-card-highlight before:absolute before:-inset-x-(--padding-width) before:inset-y-0",
        )}
      >
        <div className={"flex h-48 flex-col gap-2"}>
          {/* the same decorative level label as the shared headings */}
          <span
            aria-hidden
            className={"font-caveat text-foreground/30 leading-4"}
          >
            h1
          </span>
          <h1
            className={
              "font-instrument text-primary @container relative tracking-tight lowercase"
            }
          >
            <span
              className={
                "inline-block text-[min(var(--text-9xl),14.5cqw)] leading-[0.833]"
              }
            >
              {"Kreativer Entwickler,"}
            </span>{" "}
            <span
              className={
                "inline-block w-full text-[min(var(--text-7xl),9.5cqw)] leading-[0.833]"
              }
            >
              <span className={"text-secondary-ink inline-block"}>
                {"digitaler Tüftler"}
              </span>
              {" & "}
              <i className={"text-accent-ink inline-block"}>{"Öcher Jong"}</i>
            </span>
          </h1>
        </div>
      </div>

      <Section>
        <H2 id={"projects"}>Ausgewählte Projekte</H2>

        <ProjectList filter={({ thumbnail }) => !!thumbnail} limit={5} />
      </Section>

      <Section>
        <YourNewWebsite />
      </Section>

      <Section>
        <H2 id={"about-me"}>Über mich</H2>

        <div className={"grid gap-4 lg:grid-cols-2"}>
          <Card>
            <WhatIDo />
          </Card>
          <Card>
            <HowIWork />
          </Card>
          <Card
            className={cn("col-span-full", hasPortrait && "lg:grid-cols-3")}
          >
            {hasPortrait ? (
              <>
                <CardTile className={"lg:col-span-2"}>
                  <WhoIAm />
                </CardTile>
                <CardTile className={"min-h-64 max-lg:border-t lg:border-l"}>
                  {/* the same desaturated treatment as the map */}
                  <Image
                    src={"/images/portrait.jpg"}
                    alt={"Porträt von Philipp Lentzen"}
                    fill
                    sizes={"(min-width: 64rem) 33vw, 100vw"}
                    className={"object-cover object-top saturate-0"}
                  />
                </CardTile>
              </>
            ) : (
              <WhoIAm />
            )}
          </Card>
        </div>
      </Section>

      <Section>
        <H2 id={"contact"}>Kontakt</H2>

        <Card className={"lg:grid-cols-3"}>
          <CardTile className={"gap-y-8 lg:col-span-2"}>
            <Article>
              <H3>Meld dich mal!</H3>
              <p>
                Du brauchst eine <strong>neue Webseite</strong> oder willst ein
                bestehendes Projekt weiterentwickeln? Sag mir, was du vorhast,
                und wir finden gemeinsam die beste Lösung.
              </p>
            </Article>

            <ul className={"w-full divide-y"}>
              {[
                {
                  icon: InboxIcon,
                  href: "mailto:kontakt@philipplentzen.dev",
                  label: "kontakt@philipplentzen.dev",
                },
                {
                  icon: LinkedinIcon,
                  href: "https://www.linkedin.com/in/philipplentzen/",
                  platform: "LinkedIn",
                  label: "@philipplentzen",
                },
                {
                  icon: GithubIcon,
                  href: "https://github.com/philipplentzen/",
                  platform: "GitHub",
                  label: "@philipplentzen",
                },
              ].map(({ icon: Icon, href, platform, label }) => (
                <li
                  key={href}
                  className={
                    "flex w-full max-w-prose items-center gap-4 py-1 sm:gap-8"
                  }
                >
                  <DecorativeIcon>
                    <Icon />
                  </DecorativeIcon>
                  <TextLink
                    href={href}
                    className={
                      "inline-flex min-h-11 min-w-0 items-center gap-1 font-mono wrap-anywhere"
                    }
                  >
                    {/* the icon names the platform visually; screen readers need it as text */}
                    {platform && (
                      <span className={"sr-only"}>{platform}: </span>
                    )}
                    {label}
                    {href.startsWith("https:") && (
                      <ArrowUpRightIcon
                        aria-hidden
                        className={"size-4 shrink-0"}
                      />
                    )}
                  </TextLink>
                  <CopyButton
                    value={href.replace("mailto:", "")}
                    className={"ml-auto size-11"}
                  />
                </li>
              ))}
            </ul>
          </CardTile>
          <CardTile
            className={
              // decorative: on phones it only pushes the footer down
              "size-full min-h-64 overflow-hidden max-lg:hidden lg:border-l"
            }
          >
            <Image
              src={"/images/map.png"}
              alt={""}
              width={1000}
              height={1000}
              sizes={"500px"}
              className={
                "absolute -z-10 size-full mask-y-from-80% mask-x-from-80% mask-radial-from-40% mask-radial-at-center object-cover object-center opacity-60 saturate-0 dark:invert"
              }
            />
          </CardTile>
        </Card>
      </Section>
    </>
  );
};

export default HomePage;

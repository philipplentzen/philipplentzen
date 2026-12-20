import { Card } from "@philipplentzen/ui";
import { ArrowUpRightIcon, SparklesIcon } from "lucide-react";
import { navigationItems } from "@/components/site-header";
import { ButtonLink, TextLink } from "@/components/text-link";
import { Version } from "@/components/version";

// 28 px rows: above the 24 px target size of WCAG 2.2 AA, without loosening the list
const touchTarget = "inline-flex min-h-7 items-center";

export const SiteFooter = () => {
  return (
    <footer className={"grid gap-8 p-(--padding-width) lg:grid-cols-2"}>
      <Card className={"p-4 sm:p-8"}>
        <i
          className={
            "font-instrument text-accent-ink relative block text-[min(var(--text-5xl),14cqw)] leading-[0.833] lowercase"
          }
        >
          Das war&apos;s von mir...
        </i>
        <span className={"text-primary mt-1 block text-sm lowercase italic"}>
          ...Nun bist du dran!
        </span>
        <ButtonLink
          variant={"outline"}
          size={"lg"}
          className={"mt-2 min-h-11 w-fit"}
          href={"/#contact"}
        >
          <SparklesIcon data-icon={"inline-start"} />
          Lass uns loslegen!
        </ButtonLink>
      </Card>
      <div
        className={
          "text-primary grid grid-cols-2 gap-y-4 text-sm sm:grid-cols-3 lg:grid-cols-2 2xl:grid-cols-3"
        }
      >
        <div className={"flex flex-col"}>
          <span className={"text-secondary-ink text-xs"}>Erkunden</span>
          <ul>
            {navigationItems.map((item) => (
              <li key={item.href}>
                <TextLink className={touchTarget} href={item.href}>
                  {item.title}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
        <div className={"flex flex-col"}>
          <span className={"text-secondary-ink text-xs"}>Rechtliches</span>
          <ul>
            <li>
              <TextLink className={touchTarget} href={"/impressum"}>
                Impressum
              </TextLink>
            </li>
            <li>
              <TextLink className={touchTarget} href={"/datenschutz"}>
                Datenschutz
              </TextLink>
            </li>
          </ul>
        </div>
        <div className={"flex flex-col"}>
          <span className={"text-secondary-ink text-xs"}>Kontakt</span>
          <ul>
            <li>
              <TextLink
                className={touchTarget}
                href={"mailto:kontakt@philipplentzen.dev"}
              >
                kontakt@philipplentzen.dev
              </TextLink>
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
        />
        <div className={"flex items-center gap-3"}>
          <Version />
          <TextLink
            className={
              "inline-flex min-h-11 items-center gap-1 font-mono text-xs"
            }
            href={"https://status.philipplentzen.dev"}
          >
            status
            <ArrowUpRightIcon aria-hidden className={"size-3"} />
          </TextLink>
        </div>
      </div>
    </footer>
  );
};

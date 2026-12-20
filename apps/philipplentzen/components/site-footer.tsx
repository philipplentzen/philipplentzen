import { Card } from "@philipplentzen/ui";
import { SparklesIcon } from "lucide-react";
import { navigationItems } from "@/components/site-header";
import { ButtonLink, TextLink } from "@/components/text-link";
import { Version } from "@/components/version";

export const SiteFooter = () => {
  return (
    <footer className={"grid gap-8 p-(--padding-width) lg:grid-cols-2"}>
      <Card className={"p-4 sm:p-8"}>
        <i
          className={
            "font-instrument text-accent relative block text-[min(var(--text-5xl),14cqw)] leading-[0.833] lowercase"
          }
        >
          Das war&apos;s von mir...
        </i>
        <span className={"text-primary mt-1 block text-sm lowercase italic"}>
          ...Nun bist du dran!
        </span>
        <ButtonLink
          variant={"outline"}
          className={"mt-2 w-fit"}
          href={"mailto:kontakt@philipplentzen.dev"}
          title={"E-Mail schreiben"}
          aria-label={"E-Mail schreiben"}
        >
          <SparklesIcon />
          Lass uns loslegen!
        </ButtonLink>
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
                <TextLink
                  href={item.href}
                  title={`Zu ${item.title} navigieren`}
                  aria-label={`Zu ${item.title} navigieren`}
                >
                  {item.title}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
        <div className={"flex flex-col justify-end"}>
          <span className={"text-secondary text-xs"}>Rechtliches</span>
          <ul>
            <li>
              <TextLink
                href={"/impressum"}
                title={"Impressum"}
                aria-label={"Zu Impressum navigieren"}
              >
                Impressum
              </TextLink>
            </li>
          </ul>
        </div>
        <div className={"flex flex-col justify-end"}>
          <span className={"text-secondary text-xs"}>Kontakt</span>
          <ul>
            <li>
              <TextLink
                href={"mailto:kontakt@philipplentzen.dev"}
                title={"E-Mail schreiben"}
                aria-label={"E-Mail schreiben"}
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
        <Version />
      </div>
    </footer>
  );
};

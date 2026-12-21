import { H1, H2, Section } from "@philipplentzen/ui";
import { ArrowLeftIcon } from "lucide-react";
import { DeviceMockup } from "@/components/device-mockup";
import { PageHero } from "@/components/page-hero";
import { ProjectList } from "@/components/project/list";
import { ButtonLink } from "@/components/text-link";

const NotFoundPage = () => {
  return (
    <>
      <PageHero mockup={<DeviceMockup sizes={"50vw"} />}>
        <div className={"sm:w-[60%]"}>
          <H1 className={"text-primary sm:text-[min(var(--text-8xl),21cqw)]"}>
            404
          </H1>
          <h2
            className={
              "font-instrument text-accent-ink relative mt-4 text-[min(var(--text-7xl),14.5cqw)] leading-[0.833] tracking-tight lowercase transition-colors"
            }
          >
            <i>Hast du dich verlaufen?</i>
          </h2>
          <p className={"mt-2 max-w-prose text-pretty"}>
            Kein Problem! Schau dir eins meiner letzten Projekte an oder geh
            direkt zurück.
          </p>
          <ButtonLink
            variant={"outline"}
            size={"lg"}
            href={"/"}
            className={"mt-6 min-h-11"}
          >
            <ArrowLeftIcon data-icon={"inline-start"} />
            Zurück zur Startseite
          </ButtonLink>
        </div>
      </PageHero>
      <Section>
        <H2 id={"projects"}>Ausgewählte Projekte</H2>

        <ProjectList filter={({ thumbnail }) => !!thumbnail} limit={2} />
      </Section>
    </>
  );
};

export default NotFoundPage;

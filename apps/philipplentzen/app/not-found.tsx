import { H1, H2, Section } from "@philipplentzen/ui";
import Link from "next/link";
import { DeviceMockup } from "@/components/device-mockup";
import { PageHero } from "@/components/page-hero";
import { ProjectList } from "@/components/project/list";

const NotFoundPage = () => {
  return (
    <>
      <PageHero>
        <DeviceMockup
          sizes={"50vw"}
          className={
            "absolute -right-(--padding-width) bottom-0 -z-10 hidden w-full sm:block sm:w-1/2"
          }
        />
        <div className={"h-48 sm:w-[60%]"}>
          <H1 className={"text-primary sm:text-[min(var(--text-8xl),21cqw)]"}>
            404
          </H1>
          <h2
            className={
              "font-instrument text-accent relative mt-4 text-[min(var(--text-7xl),14.5cqw)] leading-12 tracking-tight lowercase transition-colors"
            }
          >
            <i>Hast du dich verlaufen?</i>
          </h2>
          <p className={"mt-2 max-w-prose"}>
            Kein Problem! <Link href={"/"}>Hier</Link> geht es zurück zur
            Startseite. Oder schaue dir hier einfach eins meiner letzten
            Projekte an!
          </p>
        </div>
      </PageHero>
      <Section>
        <H2 id={"showcase"}>Showcase</H2>

        <ProjectList filter={({ thumbnail }) => !!thumbnail} limit={2} />
      </Section>
    </>
  );
};

export default NotFoundPage;

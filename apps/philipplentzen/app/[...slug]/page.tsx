import { H1, Section } from "@philipplentzen/ui";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DeviceMockup } from "@/components/device-mockup";
import { PageHero } from "@/components/page-hero";
import { findPage, listPages } from "@/lib/content";

type ContentPageProps = {
  params: Promise<{
    slug: string[];
  }>;
};

export const generateStaticParams = async () => {
  const pages = await listPages();

  return pages.map(({ slug }) => ({ slug }));
};

export const generateMetadata = async ({
  params,
}: ContentPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const page = await findPage(slug);

  if (!page) {
    return {};
  }

  return {
    // the site writes every title in lowercase, like the css on the headings
    title: page.title.toLowerCase(),
    alternates: { canonical: `/${slug.join("/")}` },
  };
};

const ContentPage = async ({ params }: ContentPageProps) => {
  const { slug } = await params;
  const page = await findPage(slug);

  if (!page) {
    return notFound();
  }

  return (
    <>
      <PageHero color={page.color}>
        {page.thumbnail && (
          <DeviceMockup
            screenshot={page.thumbnail}
            sizes={"25cqw"}
            className={
              "absolute -right-(--padding-width) bottom-0 -z-10 hidden w-full sm:block sm:w-1/2"
            }
          />
        )}
        <div className={"h-48 sm:w-[60%]"}>
          <H1
            className={
              "text-(--project-color) sm:text-[min(var(--text-8xl),21cqw)]"
            }
            style={{ "--project-color": page.color ?? "var(--primary)" }}
          >
            {page.title}
          </H1>
        </div>
      </PageHero>

      {page.thumbnail && (
        <DeviceMockup
          screenshot={page.thumbnail}
          sizes={"50cqw"}
          className={"mx-auto mt-8 block h-64 sm:hidden"}
        />
      )}

      <Section>
        <page.Component />
      </Section>
    </>
  );
};

export default ContentPage;

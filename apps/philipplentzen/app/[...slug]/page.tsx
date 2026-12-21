import { H1, H2, H3, Section } from "@philipplentzen/ui";
import type { MDXComponents } from "mdx/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DeviceMockup } from "@/components/device-mockup";
import { PageHero } from "@/components/page-hero";
import { ProjectQuote } from "@/components/project/quote";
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

// pages outside the projects read as documents with many headings,
// such as the imprint
const proseComponents: MDXComponents = {
  h2: (props) => <H2 size={"prose"} {...props} />,
  h3: (props) => <H3 size={"prose"} {...props} />,
};

const ContentPage = async ({ params }: ContentPageProps) => {
  const { slug } = await params;
  const page = await findPage(slug);

  if (!page) {
    return notFound();
  }

  return (
    <>
      <PageHero
        color={page.color}
        mockup={
          page.thumbnail && (
            <DeviceMockup screenshot={page.thumbnail} sizes={"25cqw"} />
          )
        }
      >
        <div className={"sm:w-[60%]"}>
          <H1
            className={"text-project sm:text-[min(var(--text-8xl),21cqw)]"}
            style={{ "--project-color": page.color ?? "var(--primary)" }}
          >
            {page.title}
          </H1>
          {page.quote && (
            <ProjectQuote
              quote={page.quote}
              className={"mt-6 max-w-prose text-2xl"}
            />
          )}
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
        <page.Component
          components={slug[0] === "projects" ? undefined : proseComponents}
        />
      </Section>
    </>
  );
};

export default ContentPage;

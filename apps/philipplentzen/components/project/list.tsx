import { cn } from "@philipplentzen/ui/lib";
import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProjectQuote } from "@/components/project/quote";
import { listPages, type Page } from "@/lib/content";

type ProjectListProps = {
  filter?: (project: Page) => boolean;
  limit?: number;
  // the tile titles sit one level below the nearest heading on the page
  headingLevel?: "h2" | "h3";
};

const frameClassName = "h-60 w-full rounded-xl p-1 ring-1 ring-border";

const tileClassName = cn(
  "group/item ring-border @container relative flex size-full flex-col overflow-hidden rounded-lg px-5 pt-4 ring-1 transition-shadow outline-none",
  "hover:ring-current/25 focus-visible:ring-[3px] focus-visible:ring-current",
);

export const ProjectList = async ({
  filter = () => true,
  limit,
  headingLevel: Heading = "h3",
}: ProjectListProps) => {
  const projects = await listPages(["projects"]);
  // stable ascending sort with undated projects last, then reversed: the screenshots depend on the order of same-year projects
  const sortedProjects = projects
    .sort((a, b) =>
      a.year === b.year ? 0 : (a.year ?? Infinity) - (b.year ?? Infinity),
    )
    .reverse();
  const visibleProjects = sortedProjects.filter(filter).slice(0, limit);

  return (
    <div className={"not-prose grid gap-3 md:grid-cols-2 xl:grid-cols-3"}>
      {visibleProjects.map(
        ({ title, color, year, tasks, quote, slug, thumbnail }, index) => {
          const featured = index === 0;

          return (
            <div
              key={title}
              className={cn(
                frameClassName,
                featured && "md:col-span-2 md:h-96 xl:row-span-2 xl:h-auto",
                // shortcut: a tile without a screenshot spans the last row at xl,
                // which assumes that the tiles before it fill whole rows;
                // revisit when the number of projects changes
                !thumbnail && "xl:col-span-full xl:h-auto",
              )}
            >
              <Link
                href={`/${slug.join("/")}`}
                className={cn(
                  tileClassName,
                  "bg-radial-[at_10%_10%] from-(--project-color)/15 to-(--project-color)/5",
                  "text-project",
                  featured && "@2xl:px-6 @2xl:pt-5",
                  !thumbnail && "pb-4",
                )}
                style={{ "--project-color": color }}
              >
                <div className={"flex items-start justify-between gap-4"}>
                  <div className={"flex min-w-0 flex-col gap-1"}>
                    <Heading
                      className={cn(
                        "font-instrument truncate leading-none tracking-tight lowercase",
                        featured
                          ? "text-[min(var(--text-5xl),7cqw)]"
                          : "text-[min(var(--text-4xl),8cqw)]",
                      )}
                    >
                      {title}
                    </Heading>
                    {tasks && (
                      <p
                        className={
                          "text-muted-foreground truncate font-mono text-xs leading-4 lowercase"
                        }
                      >
                        {tasks.join(" / ")}
                      </p>
                    )}
                  </div>
                  <span
                    className={
                      "text-foreground flex shrink-0 items-center gap-1 font-mono text-xs leading-5"
                    }
                  >
                    {year}
                    <ArrowRightIcon
                      aria-hidden
                      className={
                        "size-3 group-hover/item:translate-x-0.5 motion-safe:transition-transform"
                      }
                    />
                  </span>
                </div>

                {featured && quote && (
                  <ProjectQuote quote={quote} className={"mt-3 text-xl"} />
                )}

                {thumbnail && (
                  <div className={"relative mt-4 min-h-0 flex-1"}>
                    <Image
                      src={thumbnail}
                      alt={`Bildschirmfoto von Projekt ${title}`}
                      sizes={
                        featured
                          ? "(min-width: 48rem) 66vw, 100vw"
                          : "(min-width: 80rem) 33vw, (min-width: 48rem) 50vw, 100vw"
                      }
                      className={cn(
                        "absolute inset-x-0 top-0 h-[calc(100%+--spacing(4))] w-full rounded-t-md border-x border-t object-cover object-top",
                        "motion-safe:transition-transform motion-safe:duration-600 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover/item:-translate-y-3",
                      )}
                    />
                  </div>
                )}
              </Link>
            </div>
          );
        },
      )}

      {limit != null && (
        <div className={frameClassName}>
          <Link
            href={"/projects"}
            className={cn(
              tileClassName,
              "bg-card text-primary items-center justify-center gap-2 pb-4",
            )}
          >
            <span
              className={
                "font-instrument text-[min(var(--text-4xl),8cqw)] leading-none tracking-tight lowercase"
              }
            >
              Alle Projekte
            </span>
            <ArrowRightIcon
              aria-hidden
              className={
                "text-muted-foreground size-4 group-hover/item:translate-x-0.5 motion-safe:transition-transform"
              }
            />
          </Link>
        </div>
      )}
    </div>
  );
};

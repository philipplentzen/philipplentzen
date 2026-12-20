import { Badge } from "@philipplentzen/ui";
import { cn } from "@philipplentzen/ui/lib";
import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { listPages, type Page } from "@/lib/content";

type ProjectListProps = {
  filter?: (project: Page) => boolean;
  limit?: number;
};

const frameClassName = "h-60 w-full rounded-xl p-1 ring-1 ring-border";

const tileClassName = cn(
  "group/item ring-border @container relative flex size-full flex-col overflow-hidden rounded-lg px-5 pt-4 ring-1 transition-shadow outline-none",
  "hover:ring-current/25 focus-visible:ring-[3px] focus-visible:ring-current/50",
);

export const ProjectList = async ({
  filter = () => true,
  limit,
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
        (
          { title, color, year, tasks, technologies, slug, thumbnail },
          index,
        ) => {
          const featured = index === 0;

          return (
            <div
              key={title}
              className={cn(
                frameClassName,
                featured && "md:col-span-2 md:h-96 xl:row-span-2 xl:h-auto",
              )}
            >
              <Link
                title={`Zum Projekt ${title} navigieren`}
                href={`/${slug.join("/")}`}
                className={cn(
                  tileClassName,
                  "bg-radial-[at_10%_10%] from-(--project-color)/15 to-(--project-color)/5",
                  // keep the project's hue, clamp lightness so text stays readable
                  "text-[oklch(from_var(--project-color)_min(l,0.55)_c_h)] dark:text-[oklch(from_var(--project-color)_max(l,0.75)_c_h)]",
                  featured && "@2xl:px-6 @2xl:pt-5",
                )}
                style={{ "--project-color": color }}
              >
                <div className={"flex items-start justify-between gap-4"}>
                  <div className={"flex min-w-0 flex-col gap-1"}>
                    <h3
                      className={cn(
                        "font-instrument truncate leading-none tracking-tight lowercase",
                        featured
                          ? "text-[min(var(--text-5xl),7cqw)]"
                          : "text-[min(var(--text-4xl),8cqw)]",
                      )}
                    >
                      {title}
                    </h3>
                    {tasks && (
                      <p
                        className={
                          "text-foreground/60 truncate font-mono text-xs leading-4 lowercase"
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
                    <ArrowUpRightIcon
                      aria-hidden
                      className={
                        "size-3 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 motion-safe:transition-transform"
                      }
                    />
                  </span>
                </div>

                {featured && technologies && (
                  <ul className={"mt-2.5 flex gap-1 overflow-hidden"}>
                    {technologies.map((name) => (
                      <li key={name} className={"shrink-0"}>
                        <Badge
                          variant={"ghost"}
                          className={
                            "bg-background/60 text-foreground/70 hover:bg-background/60 hover:text-foreground/70 rounded-md border-current/20 px-1.5 font-mono text-[0.6875rem] font-normal lowercase"
                          }
                        >
                          {name}
                        </Badge>
                      </li>
                    ))}
                  </ul>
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
            title={"Alle Projekte anzeigen"}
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
              Mehr anschauen...
            </span>
            <span className={"text-foreground/60 font-mono text-xs"}>
              alle projekte →
            </span>
          </Link>
        </div>
      )}
    </div>
  );
};

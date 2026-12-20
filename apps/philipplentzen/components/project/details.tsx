import { Badge, Card } from "@philipplentzen/ui";
import { cn } from "@philipplentzen/ui/lib";
import { ArrowUpRightIcon } from "lucide-react";
import { TextLink } from "@/components/text-link";
import type { Task, Technology } from "@/lib/content";

type ProjectDetailsProps = {
  client: string;
  tasks: Task[];
  technologies: Technology[];
  status: "live" | "internal" | "archived";
  // only for projects that are still online
  url?: string;
};

const statusLabels = {
  live: "online",
  internal: "intern",
  archived: "archiviert",
} as const satisfies Record<ProjectDetailsProps["status"], string>;

export const ProjectDetails = ({
  client,
  tasks,
  technologies,
  status,
  url,
}: ProjectDetailsProps) => {
  return (
    <Card
      className={"not-prose mb-8 gap-4 p-(--padding-width) @lg:grid-cols-2"}
    >
      <div className={"flex flex-col"}>
        <span className={"text-secondary-ink text-xs"}>Kunde</span>
        {client}
      </div>
      <div className={"flex flex-col"}>
        <span className={"text-secondary-ink text-xs"}>Aufgaben</span>
        {tasks.join(", ")}
      </div>
      <div className={"flex flex-col"}>
        <span className={"text-secondary-ink text-xs"}>Technologien</span>
        {technologies.join(", ")}
      </div>
      <div className={"flex flex-col gap-2"}>
        <span className={"text-secondary-ink text-xs"}>Status</span>
        <Badge
          variant={"outline"}
          className={cn(
            "border-current bg-current/10",
            status === "live" && "text-success-foreground",
            status === "internal" && "text-accent-ink",
            status === "archived" && "text-muted-foreground",
          )}
        >
          <div className={"relative mr-1 inline-flex size-2"}>
            {status === "live" && (
              <span
                className={
                  "absolute inline-flex size-full rounded-full bg-current/75 motion-safe:animate-ping"
                }
              />
            )}
            <span
              className={
                "relative inline-flex size-full rounded-full bg-current"
              }
            />
          </div>
          {statusLabels[status]}
        </Badge>
      </div>
      {url && (
        <div className={"flex flex-col"}>
          <span className={"text-secondary-ink text-xs"}>Webseite</span>
          <TextLink
            href={url}
            className={
              "text-secondary-ink inline-flex min-h-11 w-fit items-center gap-1"
            }
          >
            {new URL(url).host}
            <ArrowUpRightIcon aria-hidden className={"size-4"} />
          </TextLink>
        </div>
      )}
    </Card>
  );
};

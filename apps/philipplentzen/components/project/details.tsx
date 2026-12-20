import { Badge, Card } from "@philipplentzen/ui";
import { cn } from "@philipplentzen/ui/lib";
import type { Task, Technology } from "@/lib/content";

type ProjectDetailsProps = {
  client: string;
  tasks: Task[];
  technologies: Technology[];
  status: "live" | "internal" | "archived";
};

export const ProjectDetails = ({
  client,
  tasks,
  technologies,
  status,
}: ProjectDetailsProps) => {
  return (
    <Card
      className={"not-prose mb-8 gap-4 p-(--padding-width) @lg:grid-cols-2"}
    >
      <div className={"flex flex-col"}>
        <span className={"text-secondary text-xs"}>Kunde</span>
        {client}
      </div>
      <div className={"flex flex-col"}>
        <span className={"text-secondary text-xs"}>Aufgaben</span>
        {tasks.join(", ")}
      </div>
      <div className={"flex flex-col"}>
        <span className={"text-secondary text-xs"}>Technologien</span>
        {technologies.join(", ")}
      </div>
      <div className={"flex flex-col"}>
        <span className={"text-secondary text-xs"}>Anstellung</span>
        Freiberuflich
      </div>
      <div className={"flex flex-col gap-2"}>
        <span className={"text-secondary text-xs"}>Status</span>
        <Badge
          variant={"outline"}
          className={cn(
            "border-current bg-current/20",
            status === "live" && "text-success",
            status === "internal" && "text-accent",
            status === "archived" && "text-destructive",
          )}
        >
          <div className={"relative mr-1 inline-flex size-2"}>
            {status === "live" && (
              <span
                className={
                  "absolute inline-flex size-full animate-ping rounded-full bg-current/75"
                }
              />
            )}
            <span
              className={
                "relative inline-flex size-full rounded-full bg-current"
              }
            />
          </div>
          {status}
        </Badge>
      </div>
    </Card>
  );
};

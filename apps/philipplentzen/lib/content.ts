import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import type { MDXProps } from "mdx/types";
import type { StaticImageData } from "next/image";
import type { ComponentType } from "react";

export const tasks = ["Design", "Entwicklung", "Hosting", "SEO"] as const;

export type Task = (typeof tasks)[number];

export const technologies = [
  "Next.js",
  "Nuxt.js",
  "Tailwind CSS",
  "Directus",
  "WordPress",
  "Tauri",
  "Static",
  "MySQL",
  "Custom Frameworks",
  "S3",
  "PHP",
] as const;

export type Technology = (typeof technologies)[number];

export type Quote = {
  text: string;
  author: string;
};

export type Page = {
  title: string;
  slug: string[];
  Component: ComponentType<MDXProps>;
  color?: string;
  year?: number;
  tasks?: Task[];
  technologies?: Technology[];
  // one line about what the project achieved for the client
  // a real client quote, rendered only when the content file exports one
  quote?: Quote;
  thumbnail?: StaticImageData;
};

const contentDirectory = path.join(process.cwd(), "content");

export const listPages = async (directory: string[] = []): Promise<Page[]> => {
  const files = await fs.readdir(path.join(contentDirectory, ...directory), {
    recursive: true,
  });

  return Promise.all(
    files
      .filter((file) => file.endsWith(".mdx"))
      .map((file) => importPage(path.join(...directory, file))),
  );
};

// returns null only for a missing file: any other failure breaks the build
export const findPage = async (slug: string[]): Promise<Page | null> => {
  const file = `${slug.join("/")}.mdx`;
  const isFound = await fs
    .stat(path.join(contentDirectory, file))
    .then((stats) => stats.isFile())
    .catch((error: NodeJS.ErrnoException) => {
      if (error.code === "ENOENT") return false;
      throw error;
    });

  return isFound ? importPage(file) : null;
};

const isOneOf = <T>(values: readonly T[], value: unknown): value is T =>
  (values as readonly unknown[]).includes(value);

const isListOf = <T>(values: readonly T[], value: unknown): value is T[] =>
  Array.isArray(value) && value.every((entry) => isOneOf(values, entry));

const isQuote = (value: unknown): value is Quote =>
  typeof value === "object" &&
  value !== null &&
  "text" in value &&
  typeof value.text === "string" &&
  "author" in value &&
  typeof value.author === "string";

const isStaticImage = (value: unknown): value is StaticImageData =>
  typeof value === "object" &&
  value !== null &&
  "src" in value &&
  typeof value.src === "string";

// the static export prerenders every page, so an invalid content file is a broken build
const importPage = async (file: string): Promise<Page> => {
  const {
    default: Component,
    title,
    color,
    year,
    tasks: pageTasks,
    technologies: pageTechnologies,
    quote,
    thumbnail,
  }: { default: ComponentType<MDXProps> } & Record<
    string,
    unknown
  > = await import(`@/content/${file}`);

  const invalidExport = (name: string) =>
    new Error(`content/${file}: export "${name}" is missing or invalid`);

  if (typeof title !== "string") throw invalidExport("title");
  if (color !== undefined && typeof color !== "string") {
    throw invalidExport("color");
  }
  if (year !== undefined && typeof year !== "number") {
    throw invalidExport("year");
  }
  if (pageTasks !== undefined && !isListOf(tasks, pageTasks)) {
    throw invalidExport("tasks");
  }
  if (
    pageTechnologies !== undefined &&
    !isListOf(technologies, pageTechnologies)
  ) {
    throw invalidExport("technologies");
  }
  if (quote !== undefined && !isQuote(quote)) {
    throw invalidExport("quote");
  }
  if (thumbnail !== undefined && !isStaticImage(thumbnail)) {
    throw invalidExport("thumbnail");
  }

  return {
    title,
    slug: file.replace(/\.mdx$/, "").split("/"),
    Component,
    color,
    year,
    tasks: pageTasks,
    technologies: pageTechnologies,
    quote,
    thumbnail,
  };
};

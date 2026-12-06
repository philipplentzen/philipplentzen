import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import type { StaticImageData } from "next/image";
import type { ComponentType } from "react";

type Page = {
  title: string;
  color?: string;
  year?: number;
  tasks?: string[];
  tech?: string[];
  thumbnail?: StaticImageData;
  slug: string[];
  Component: ComponentType;
};

export const getPages = async (...slug: string[]): Promise<Page[]> => {
  const contentDirPath = path.join(process.cwd(), "./content");
  try {
    const dirPath = path.join(contentDirPath, ...slug);
    const filePaths = await fs.readdir(dirPath, { recursive: true });

    const mdxFilePaths = filePaths
      .filter((file) => file.endsWith(".mdx"))
      .map((file) => path.join(...slug, file));

    const pages = await Promise.all(mdxFilePaths.map(importPage));
    return pages.filter((page) => !!page);
  } catch (error) {
    console.error("Error loading pages:", error);
    return [];
  }
};

export const getPage = async (slug: string[]): Promise<Page | null> => {
  try {
    const contentDirPath = path.join(process.cwd(), "./content");
    const filePath = `${path.join(contentDirPath, ...slug)}.mdx`;

    const exists = await fs.stat(filePath).catch(() => false);
    if (!exists) return null;

    return await importPage(`${slug.join("/")}.mdx`);
  } catch (error) {
    console.error(`Error loading page for slug ${slug.join("/")}:`, error);
    return null;
  }
};

const importPage = async (filePath: string): Promise<Page | null | never> => {
  try {
    const page = await import(`@/content/${filePath}`);
    if (!page.default || !page.title) return null;

    const thumbnail = await importThumbnail(filePath);

    return {
      title: page.title,
      color: page.color,
      year: page.year,
      tasks: page.tasks,
      tech: page.tech,
      thumbnail,
      slug: filePath.replace(/\.mdx$/, "").split("/"),
      Component: page.default,
    };
  } catch (error) {
    console.error(`Error importing page ${filePath}`);
    throw error;
  }
};

const importThumbnail = async (filePath: string) => {
  try {
    const contentDirPath = path.join(process.cwd(), "./content");
    const fileDir = path.dirname(filePath);
    const fileName = path.basename(filePath, ".mdx");
    const thumbnailPath = path.join(
      contentDirPath,
      fileDir,
      "img",
      `${fileName}.jpg`,
    );

    const exists = await fs.stat(thumbnailPath).catch(() => false);
    if (!exists) return null;

    const thumbnail = await import(`@/content/${fileDir}/img/${fileName}.jpg`);
    if (!thumbnail.default) return null;

    return thumbnail.default;
  } catch (error) {
    console.error(`Error importing thumbnail for ${filePath}:`, error);
    return null;
  }
};

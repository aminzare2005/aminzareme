import fs from "node:fs";
import path from "node:path";

export type IdeaLink = {
  title: string;
  href: string;
};

export type Idea = {
  slug: string;
  title: string;
  subtitle: string;
  status?: string;
  dir: "rtl" | "ltr";
  coverImage?: string;
  coverAlt?: string;
  coverFit?: "cover" | "contain";
  links: IdeaLink[];
  ctaTitle?: string;
  ctaSubtitle?: string;
  content: string;
};

const IDEAS_DIR = path.join(process.cwd(), "content", "ideas");

function stripQuotes(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseFrontmatter(raw: string): {
  data: Record<string, string | IdeaLink[]>;
  content: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, content: raw };
  }

  const [, yamlBlock, content] = match;
  const data: Record<string, string | IdeaLink[]> = {};
  const lines = yamlBlock.split(/\r?\n/);

  let currentArrayKey: string | null = null;
  let currentItem: Partial<IdeaLink> | null = null;

  const flushItem = () => {
    if (
      currentArrayKey &&
      currentItem &&
      currentItem.title &&
      currentItem.href
    ) {
      const arr = data[currentArrayKey];
      if (Array.isArray(arr)) {
        arr.push({ title: currentItem.title, href: currentItem.href });
      }
    }
    currentItem = null;
  };

  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith("#")) continue;

    // Array item start: "  - title: ..."
    const arrayItemMatch = line.match(/^\s+-\s+([A-Za-z0-9_]+):\s*(.*)$/);
    if (arrayItemMatch && currentArrayKey) {
      flushItem();
      currentItem = {
        [arrayItemMatch[1]]: stripQuotes(arrayItemMatch[2]),
      };
      continue;
    }

    // Array item continuation: "    href: ..."
    const nestedMatch = line.match(/^\s{2,}([A-Za-z0-9_]+):\s*(.*)$/);
    if (nestedMatch && currentArrayKey && currentItem) {
      currentItem = {
        ...currentItem,
        [nestedMatch[1]]: stripQuotes(nestedMatch[2]),
      };
      continue;
    }

    // Top-level key: value
    const keyMatch = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (keyMatch) {
      flushItem();
      const [, key, val] = keyMatch;
      if (!val.trim()) {
        currentArrayKey = key;
        data[key] = [];
      } else {
        currentArrayKey = null;
        data[key] = stripQuotes(val);
      }
    }
  }

  flushItem();

  return { data, content: content.trim() };
}

export function getIdeaSlugs(): string[] {
  if (!fs.existsSync(IDEAS_DIR)) return [];

  return fs
    .readdirSync(IDEAS_DIR)
    .filter((file) => file.endsWith(".md") && file.toLowerCase() !== "readme.md")
    .map((file) => file.replace(/\.md$/, ""));
}

export function getIdea(slug: string): Idea | null {
  if (!slug || /[/\\]/.test(slug)) return null;

  const filePath = path.join(IDEAS_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = parseFrontmatter(raw);

  const dir = data.dir === "ltr" ? "ltr" : "rtl";
  const coverFit = data.coverFit === "contain" ? "contain" : "cover";

  return {
    slug,
    title: typeof data.title === "string" ? data.title : slug,
    subtitle: typeof data.subtitle === "string" ? data.subtitle : "",
    status: typeof data.status === "string" ? data.status : undefined,
    dir,
    coverImage:
      typeof data.coverImage === "string" ? data.coverImage : undefined,
    coverAlt: typeof data.coverAlt === "string" ? data.coverAlt : undefined,
    coverFit,
    links: Array.isArray(data.links) ? data.links : [],
    ctaTitle: typeof data.ctaTitle === "string" ? data.ctaTitle : undefined,
    ctaSubtitle:
      typeof data.ctaSubtitle === "string" ? data.ctaSubtitle : undefined,
    content,
  };
}

export function getAllIdeas(): Idea[] {
  return getIdeaSlugs()
    .map((slug) => getIdea(slug))
    .filter((idea): idea is Idea => idea !== null);
}

import fs from "node:fs";
import path from "node:path";
import { slugify } from "./slug";

export type GuideIndexItem = {
  no: string;
  title: string;
  slug: string;
};

export type TierIndexItem = {
  title: string;
  slug: string;
  guides: GuideIndexItem[];
};

export type CourseIndex = {
  tiers: TierIndexItem[];
};

const COURSE_PATH = path.join(process.cwd(), "content", "course.md");

function readCourse(): string {
  return fs.readFileSync(COURSE_PATH, "utf8");
}

/**
 * Parse the consolidated markdown into:
 * - Tier blocks (## TIER ...)
 * - Guide blocks (### Guide N — ...)
 *
 * We route by guide pages:
 *   /course/<guide-slug>
 *
 * Tier landing pages are not necessary; tier info is used for sidebar grouping.
 */
export function buildIndex(): CourseIndex {
  const md = readCourse();

  const tierRe = /^##\s+(TIER\s+[^\n]+)\s*$/gim;
  // Accept optional bold markers (0, 1 or 2 asterisks) around the Guide heading
  const guideRe = /^###\s+(?:\*{0,2}\s*)?(Guide\s+\d+\s+—\s+[^\n]+)(?:\s*\*{0,2})?\s*$/gim;

  // Find tier boundaries.
  const tiers: { title: string; start: number; end: number }[] = [];
  let m: RegExpExecArray | null;
  while ((m = tierRe.exec(md))) {
    tiers.push({ title: m[1].trim(), start: m.index, end: md.length });
  }
  for (let i = 0; i < tiers.length - 1; i++) tiers[i].end = tiers[i + 1].start;

  // For each tier block, find guides.
  const tierItems: TierIndexItem[] = tiers.map((t) => {
    const block = md.slice(t.start, t.end);
    const guides: GuideIndexItem[] = [];
    let g: RegExpExecArray | null;
    while ((g = guideRe.exec(block))) {
      const raw = g[1].trim(); // "Guide 10 — ..."
      const no = raw.match(/Guide\s+(\d+)/i)?.[1] ?? "";
      const title = raw.replace(/^Guide\s+\d+\s+—\s+/i, "").trim();
      const slug = slugify(`guide-${no}-${title}`);
      guides.push({ no, title, slug });
    }
    // reset regex state for next tier
    guideRe.lastIndex = 0;

    return { title: t.title, slug: slugify(t.title), guides };
  });

  return { tiers: tierItems };
}

export function extractGuideMarkdown(guideSlug: string): { title: string; markdown: string } | null {
  const md = readCourse();

  // Find guide header that matches slug.
  const guideHeaderRe = /^###\s+(?:\*{0,2}\s*)?(Guide\s+(\d+)\s+—\s+[^\n]+)(?:\s*\*{0,2})?\s*$/gim;

  const matches: { raw: string; no: string; title: string; start: number; end: number; slug: string }[] = [];
  let m: RegExpExecArray | null;
  while ((m = guideHeaderRe.exec(md))) {
    const raw = m[1].trim();
    const no = m[2] ?? "";
    const title = raw.replace(/^Guide\s+\d+\s+—\s+/i, "").trim();
    const slug = slugify(`guide-${no}-${title}`);
    matches.push({ raw, no, title, start: m.index, end: md.length, slug });
  }
  for (let i = 0; i < matches.length - 1; i++) matches[i].end = matches[i + 1].start;

  const hit = matches.find((x) => x.slug === guideSlug);
  if (!hit) return null;

  const section = md.slice(hit.start, hit.end).trim();

  // Add a pretty page title at top.
  const pageTitle = `Guide ${hit.no} — ${hit.title}`;
  const cleaned = section.replace(/^###\s+\*\*?\s*Guide\s+\d+\s+—\s+[^\n]+\s*\*\*?\s*$/im, `# ${pageTitle}`);

  return { title: pageTitle, markdown: cleaned };
}

export function getDefaultGuideSlug(index: CourseIndex): string | null {
  for (const t of index.tiers) {
    if (t.guides.length > 0) return t.guides[0].slug;
  }
  return null;
}

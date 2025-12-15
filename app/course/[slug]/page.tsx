import { buildIndex, extractGuideMarkdown } from "@/lib/course";
import { CourseShell } from "@/components/CourseShell";

export default function GuidePage({ params }: { params: { slug: string } }) {
  const index = buildIndex();
  const guide = extractGuideMarkdown(params.slug);

  if (!guide) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-2xl font-semibold">Guía no encontrada</h1>
        <p className="mt-2 text-[rgb(var(--muted))]">Revisa el índice y prueba otra guía.</p>
      </main>
    );
  }

  return <CourseShell index={index} activeSlug={params.slug} title={guide.title} markdown={guide.markdown} />;
}

export function generateStaticParams() {
  const index = buildIndex();
  const slugs = index.tiers.flatMap((t) => t.guides.map((g) => ({ slug: g.slug })));
  return slugs;
}

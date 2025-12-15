"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { TopNav } from "@/components/TopNav";
import { Sidebar } from "@/components/Sidebar";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { PromptPlayground } from "@/components/PromptPlayground";
import type { CourseIndex } from "@/lib/course";

export function CourseShell({
  index,
  activeSlug,
  title,
  markdown,
}: {
  index: CourseIndex;
  activeSlug: string;
  title: string;
  markdown: string;
}) {
  const router = useRouter();
  const [q, setQ] = useState("");

  return (
    <div>
      <TopNav title={title} onSearch={setQ} />
      <div className="mx-auto max-w-7xl flex">
        <Sidebar
          index={index}
          activeSlug={activeSlug}
          query={q}
          onNavigate={(slug) => router.push(`/course/${slug}`)}
        />
        <main className="flex-1 min-w-0">
          <div className="px-4 py-10 md:px-10 md:py-12 border-b border-[rgb(var(--line))]">
            <div className="text-xs uppercase tracking-ultra text-[rgb(var(--muted))]">&gt;&gt;&gt;&gt; I prompt you</div>
            <h1 className="mt-3 text-3xl md:text-5xl font-semibold leading-[1.05]">{title}</h1>
            <p className="mt-4 max-w-3xl text-[rgb(var(--muted))] leading-relaxed">
              Copia prompts, busca conceptos y navega por tiers como si fuera una “biblia” de dirección.
            </p>
          </div>

          <div className="px-4 md:px-10 py-10">
            <div className="max-w-4xl">
              <MarkdownRenderer markdown={markdown} />
              <PromptPlayground />
              <footer className="mt-12 pt-8 border-t border-[rgb(var(--line))] text-xs text-[rgb(var(--muted))]">
                Este site renderiza el curso original en Markdown (con GFM). Para cambios de contenido, edita <span className="font-mono">content/course.md</span>.
              </footer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

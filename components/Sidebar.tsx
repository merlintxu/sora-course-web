"use client";

import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import type { CourseIndex } from "@/lib/course";

function normalize(s: string) {
  return s.toLowerCase();
}

export function Sidebar({
  index,
  activeSlug,
  query,
  onNavigate,
}: {
  index: CourseIndex;
  activeSlug?: string;
  query?: string;
  onNavigate: (slug: string) => void;
}) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Default: only Tier 0 and Tier I expanded at first.
    const init: Record<string, boolean> = {};
    for (const t of index.tiers) {
      init[t.slug] = !(t.title.includes("TIER 0") || t.title.includes("TIER I"));
    }
    setCollapsed(init);
  }, [index.tiers]);

  const q = (query || "").trim().toLowerCase();

  const tiers = useMemo(() => {
    if (!q) return index.tiers;
    // Filter guides by query on title; keep tier if any match.
    return index.tiers
      .map((t) => {
        const guides = t.guides.filter((g) => normalize(g.title).includes(q));
        const tierHit = normalize(t.title).includes(q);
        return { ...t, guides: tierHit ? t.guides : guides };
      })
      .filter((t) => t.guides.length > 0 || normalize(t.title).includes(q));
  }, [index.tiers, q]);

  return (
    <aside className="hidden md:block w-[340px] shrink-0 border-r border-[rgb(var(--line))]">
      <div className="h-[calc(100vh-56px)] overflow-auto px-4 py-5">
        <div className="text-xs uppercase tracking-ultra text-[rgb(var(--muted))] mb-3">Índice</div>

        <nav className="space-y-3">
          {tiers.map((tier) => {
            const isCollapsed = collapsed[tier.slug] ?? false;
            return (
              <div key={tier.slug} className="rounded-2xl border border-[rgb(var(--line))] overflow-hidden">
                <button
                  className="w-full text-left px-4 py-3 flex items-start justify-between gap-3 hover:bg-black/5 dark:hover:bg-white/5"
                  onClick={() => setCollapsed((p) => ({ ...p, [tier.slug]: !isCollapsed }))}
                >
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-ultra text-[rgb(var(--muted))]">Tier</div>
                    <div className="font-semibold leading-snug">{tier.title}</div>
                  </div>
                  <div className="text-xs text-[rgb(var(--muted))] pt-1">{isCollapsed ? "+" : "–"}</div>
                </button>

                {!isCollapsed && (
                  <div className="border-t border-[rgb(var(--line))] py-2">
                    {tier.guides.map((g) => {
                      const active = g.slug === activeSlug;
                      return (
                        <button
                          key={g.slug}
                          onClick={() => onNavigate(g.slug)}
                          className={clsx(
                            "w-full text-left px-4 py-2 text-sm leading-snug hover:bg-black/5 dark:hover:bg-white/5",
                            active && "bg-black/5 dark:bg-white/10"
                          )}
                        >
                          <span className="text-[rgb(var(--muted))] mr-2">{g.no}</span>
                          <span className="font-medium">{g.title}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="mt-6 text-xs text-[rgb(var(--muted))] leading-relaxed">
          Tip: usa el buscador para filtrar por “camera”, “sound”, “metaphor”, etc.
        </div>
      </div>
    </aside>
  );
}

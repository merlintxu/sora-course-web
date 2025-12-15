"use client";

import { useMemo, useState } from "react";
import { Menu, X, Search } from "lucide-react";
import clsx from "clsx";

export function TopNav({
  title,
  onSearch,
}: {
  title: string;
  onSearch?: (q: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const canSearch = typeof onSearch === "function";

  return (
    <header className="sticky top-0 z-40 bg-[rgb(var(--bg))]/85 backdrop-blur border-b border-[rgb(var(--line))]">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-3">
        <button
          className="md:hidden rounded-xl border border-[rgb(var(--line))] p-2 hover:shadow-soft"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="text-xs uppercase tracking-ultra text-[rgb(var(--muted))]">UNREALITY / Course</div>
          <div className="font-semibold truncate">{title}</div>
        </div>

        {canSearch && (
          <div className="hidden md:flex items-center gap-2 rounded-2xl border border-[rgb(var(--line))] px-3 py-2 w-[360px]">
            <Search size={16} className="text-[rgb(var(--muted))]" />
            <input
              value={q}
              onChange={(e) => {
                const v = e.target.value;
                setQ(v);
                onSearch?.(v);
              }}
              placeholder="Buscar en el curso…"
              className="w-full bg-transparent outline-none text-sm"
            />
          </div>
        )}

        <a
          className="text-xs uppercase tracking-ultra text-[rgb(var(--muted))] hover:text-[rgb(var(--fg))]"
          href="/"
        >
          Home
        </a>
      </div>

      {/* Mobile search row */}
      {canSearch && (
        <div className={clsx("md:hidden border-t border-[rgb(var(--line))]", open ? "block" : "hidden")}>
          <div className="px-4 py-3 flex items-center gap-2">
            <Search size={16} className="text-[rgb(var(--muted))]" />
            <input
              value={q}
              onChange={(e) => {
                const v = e.target.value;
                setQ(v);
                onSearch?.(v);
              }}
              placeholder="Buscar en el curso…"
              className="w-full bg-transparent outline-none text-sm"
            />
          </div>
        </div>
      )}
    </header>
  );
}

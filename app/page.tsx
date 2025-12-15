import Link from "next/link";
import { buildIndex, getDefaultGuideSlug } from "@/lib/course";

export default function HomePage() {
  const index = buildIndex();
  const first = getDefaultGuideSlug(index) ?? "";

  return (
    <main>
      <section className="border-b border-[rgb(var(--line))]">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <div className="text-xs uppercase tracking-ultra text-[rgb(var(--muted))]">UNREALITY / La Sintetizadora Creativa</div>
          <h1 className="mt-4 text-4xl md:text-6xl font-semibold leading-[1.02]">
            SORA Prompting — Master Course
          </h1>
          <p className="mt-5 max-w-2xl text-[rgb(var(--muted))] text-base md:text-lg leading-relaxed">
            Versión web interactiva del handbook consolidado. Navega por guías, busca conceptos y copia prompts con un click.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={first ? `/course/${first}` : "/course"}
              className="rounded-3xl border border-[rgb(var(--fg))] px-6 py-3 font-medium hover:shadow-soft"
            >
              Entrar al curso
            </Link>
            <a
              href="https://unreality.es/"
              className="rounded-3xl border border-[rgb(var(--line))] px-6 py-3 font-medium text-[rgb(var(--muted))] hover:text-[rgb(var(--fg))] hover:shadow-soft"
            >
              Visitar UNREALITY
            </a>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-4 py-14 grid md:grid-cols-3 gap-6">
          <div className="rounded-3xl border border-[rgb(var(--line))] p-6 shadow-soft">
            <div className="text-xs uppercase tracking-ultra text-[rgb(var(--muted))]">Navegación</div>
            <div className="mt-2 text-xl font-semibold">Tiers + Guides</div>
            <p className="mt-2 text-sm text-[rgb(var(--muted))] leading-relaxed">
              Sidebar por tiers, con guías numeradas y rutas limpias.
            </p>
          </div>
          <div className="rounded-3xl border border-[rgb(var(--line))] p-6 shadow-soft">
            <div className="text-xs uppercase tracking-ultra text-[rgb(var(--muted))]">Productividad</div>
            <div className="mt-2 text-xl font-semibold">Copy-to-clipboard</div>
            <p className="mt-2 text-sm text-[rgb(var(--muted))] leading-relaxed">
              Botón “Copiar” automático en cada bloque de código/prompt.
            </p>
          </div>
          <div className="rounded-3xl border border-[rgb(var(--line))] p-6 shadow-soft">
            <div className="text-xs uppercase tracking-ultra text-[rgb(var(--muted))]">Interacción</div>
            <div className="mt-2 text-xl font-semibold">Prompt Playground</div>
            <p className="mt-2 text-sm text-[rgb(var(--muted))] leading-relaxed">
              Plantillas con placeholders, edición rápida y preview.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

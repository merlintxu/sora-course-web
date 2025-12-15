"use client";

import { useMemo, useState, useEffect } from "react";
import clsx from "clsx";

type Template = {
  id: string;
  name: string;
  description: string;
  template: string;
};

const TEMPLATES: Template[] = [
  {
    id: "single-shot",
    name: "Single shot (reliable)",
    description: "Una sola cámara + una acción clara + luz + sonido.",
    template: `TITLE: {{title}}
DURATION: {{seconds}}s
FORMAT: {{size}}

SHOT: {{camera_setup}} (lens {{lens}}, {{camera_motion}})
SUBJECT: {{subject}} in {{setting}}
ACTION BEATS: {{beat1}}; {{beat2}}; {{beat3}}
LIGHTING: {{lighting}} (palette: {{palette}})
SOUND: {{sound}} (optional dialogue: "{{dialogue}}")

FINAL PROMPT:
{{final_prompt}}`,
  },
  {
    id: "multi-shot",
    name: "Multi-shot blocks",
    description: "Bloques de shots separados (para stitching).",
    template: `TITLE: {{title}}
DURATION: {{seconds}}s (each shot)
FORMAT: {{size}}

SHOT 1:
Camera: {{shot1_camera}}
Action: {{shot1_action}}
Light: {{shot1_light}}
Sound: {{shot1_sound}}

SHOT 2:
Camera: {{shot2_camera}}
Action: {{shot2_action}}
Light: {{shot2_light}}
Sound: {{shot2_sound}}

SHOT 3:
Camera: {{shot3_camera}}
Action: {{shot3_action}}
Light: {{shot3_light}}
Sound: {{shot3_sound}}

CONTINUITY ANCHORS: {{anchors}}

FINAL PROMPT:
{{final_prompt}}`,
  },
  {
    id: "anchor-pack",
    name: "Anchor Pack",
    description: "Pack de consistencia (personaje + set + paleta).",
    template: `ANCHOR PACK
Character anchors: {{char_anchors}}
Wardrobe anchors: {{wardrobe}}
Set anchors (FG/MG/BG): {{set_anchors}}
Palette anchors: {{palette}}
Signature camera rule: {{camera_rule}}

SCENE
Shot: {{shot}}
Action beats: {{beats}}
Lighting & atmosphere: {{lighting}}
Sound bed: {{sound}}

FINAL PROMPT:
{{final_prompt}}`,
  },
];

export function PromptPlayground() {
  const [active, setActive] = useState(TEMPLATES[0].id);
  const tpl = useMemo(() => TEMPLATES.find((t) => t.id === active)!, [active]);
  const [text, setText] = useState(tpl.template);

  // When template changes, reset editor content.
  useEffect(() => {
    setText(tpl.template);
    // tpl.template is stable per selection; dependency on tpl.id is sufficient
  }, [tpl.id]);

  return (
    <section className="mt-10 border border-[rgb(var(--line))] rounded-3xl overflow-hidden shadow-soft">
      <div className="px-6 py-5 border-b border-[rgb(var(--line))] flex flex-col gap-1">
        <div className="text-xs uppercase tracking-ultra text-[rgb(var(--muted))]">Interactive</div>
        <div className="text-xl font-semibold">Prompt Playground</div>
        <div className="text-sm text-[rgb(var(--muted))]">{tpl.description}</div>
      </div>

      <div className="px-4 py-4 flex flex-wrap gap-2 border-b border-[rgb(var(--line))]">
        {TEMPLATES.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={clsx(
              "px-4 py-2 rounded-2xl border text-sm",
              t.id === active
                ? "border-[rgb(var(--fg))] bg-black/5 dark:bg-white/10"
                : "border-[rgb(var(--line))] hover:shadow-soft"
            )}
          >
            {t.name}
          </button>
        ))}
        <div className="flex-1" />
        <button
          className="px-4 py-2 rounded-2xl border border-[rgb(var(--line))] text-sm hover:shadow-soft"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
            } catch {}
          }}
        >
          Copiar todo
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-0">
        <div className="p-4 border-b md:border-b-0 md:border-r border-[rgb(var(--line))]">
          <div className="text-xs uppercase tracking-ultra text-[rgb(var(--muted))] mb-2">Editor</div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-[360px] resize-none rounded-2xl border border-[rgb(var(--line))] bg-transparent p-4 font-mono text-[13px] leading-relaxed outline-none"
          />
          <div className="mt-2 text-xs text-[rgb(var(--muted))]">
            Usa placeholders tipo <span className="font-mono">{'{{}}'}</span> para mantener la plantilla reusable.
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs uppercase tracking-ultra text-[rgb(var(--muted))] mb-2">Preview (limpio)</div>
          <div className="rounded-2xl border border-[rgb(var(--line))] p-4 font-mono text-[13px] leading-relaxed whitespace-pre-wrap">
            {text}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function CopyButton({ text }: { text: string }) {
  return (
    <button
      className="absolute right-3 top-3 rounded-xl border border-[rgb(var(--line))] px-3 py-1 text-xs hover:shadow-soft bg-[rgb(var(--bg))]"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
        } catch {}
      }}
    >
      Copiar
    </button>
  );
}

export function MarkdownRenderer({ markdown }: { markdown: string }) {
  return (
    <div className="prose-unreality">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre({ children, ...props }) {
            // children is a <code> with text content
            const raw = String((children as any)?.props?.children ?? "");
            return (
              <pre className="relative" {...props}>
                {raw.trim().length > 0 && <CopyButton text={raw} />}
                {children}
              </pre>
            );
          },
          code({ inline, children, ...props }: any) {
            if (inline) {
              return (
                <code className="px-1 py-0.5 rounded bg-black/5 dark:bg-white/10" {...props}>
                  {children}
                </code>
              );
            }
            return <code {...props}>{children}</code>;
          },
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}

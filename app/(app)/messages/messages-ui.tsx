"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { MessageSquare } from "lucide-react";

type Thread = {
  client_id: string;
  client: string;
  last: string;
  last_author: string;
  last_at: string;
};

export function MessagesUI({ threads }: { threads: Thread[] }) {
  const [active, setActive] = useState<Thread | null>(threads[0] ?? null);

  if (threads.length === 0) {
    return (
      <div className="border border-dashed border-border bg-surface/40 p-16 text-center rise rise-1">
        <MessageSquare className="h-7 w-7 mx-auto text-ink-faint mb-3" strokeWidth={1.5} />
        <div className="text-[14px] text-ink mb-1">No client threads yet</div>
        <div className="text-[12px] text-ink-mute font-mono">
          Internal messages will appear here once your team starts commenting on clients.
        </div>
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-px bg-border border border-border rise rise-1"
      style={{ height: "calc(100vh - 220px)" }}
    >
      <div className="bg-surface overflow-y-auto">
        <div className="sticky top-0 px-3 py-2.5 border-b border-border bg-surface">
          <div className="text-[10px] font-mono uppercase tracking-wider text-ink-faint">
            {threads.length} thread{threads.length === 1 ? "" : "s"}
          </div>
        </div>
        {threads.map((t) => (
          <button
            key={t.client_id}
            onClick={() => setActive(t)}
            className={cn(
              "w-full text-left px-4 py-3 border-b border-border hover:bg-surface-hover transition-colors",
              active?.client_id === t.client_id && "bg-accent-soft"
            )}
          >
            <div className="text-[13px] text-ink font-semibold truncate">{t.client}</div>
            <div className="text-[12px] text-ink-mute line-clamp-2 leading-snug mt-1">
              <span className="text-ink-dim">{t.last_author}:</span> {t.last}
            </div>
            <div className="text-[10px] text-ink-faint font-mono mt-1">
              {new Date(t.last_at).toLocaleString()}
            </div>
          </button>
        ))}
      </div>
      <div className="bg-bg-elevated grid place-items-center text-[12px] text-ink-mute font-mono">
        {active ? `Open ${active.client} to view full thread (coming soon)` : "Select a thread"}
      </div>
    </div>
  );
}

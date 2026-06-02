import { PageHeader } from "@/components/page-header";
import { getCurrentWeekEvents } from "@/lib/data/calendar";
import { Plus, ChevronLeft, ChevronRight, Calendar as CalIcon, Phone, Video, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { ComingSoonButton } from "@/components/coming-soon-button";

const TYPE_META = {
  call: { label: "Call", color: "border-cool/40 bg-cool/10 text-cool", icon: Phone },
  demo: { label: "Demo", color: "border-accent/40 bg-accent-soft text-accent", icon: Video },
  email: { label: "Email", color: "border-violet/40 bg-violet/10 text-violet", icon: Mail },
  internal: { label: "Internal", color: "border-warn/40 bg-warn/10 text-warn", icon: CalIcon },
} as const;

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

function getWeekDates() {
  const today = new Date();
  const day = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((day + 6) % 7));
  return DAYS.map((_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

export default async function CalendarPage() {
  const events = await getCurrentWeekEvents();
  const weekDates = getWeekDates();
  const today = new Date();
  const todayIdx = (today.getDay() + 6) % 7;

  return (
    <div>
      <PageHeader
        eyebrow="Schedule"
        title="Calendar"
        subtitle="Calls, demos, follow-ups. Synced across your team."
        actions={
          <div className="flex items-center gap-2">
            <div className="flex items-center card-surface">
              <button className="px-2 py-2 text-ink-mute hover:text-ink hover:bg-surface-hover">
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <div className="px-3 py-2 text-[12px] font-mono uppercase tracking-wider text-ink border-x border-border">
                This week
              </div>
              <button className="px-2 py-2 text-ink-mute hover:text-ink hover:bg-surface-hover">
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <ComingSoonButton
              label="New event"
              icon={<Plus className="h-3 w-3" />}
              feature="Event"
            />
          </div>
        }
      />

      <div className="card-surface rise rise-2">
        <div className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-border bg-bg-elevated">
          <div className="px-2 py-3 text-[10px] font-mono uppercase tracking-wider text-ink-faint" />
          {DAYS.map((d, i) => (
            <div
              key={d}
              className={cn(
                "px-3 py-3 text-center border-l border-border",
                i === todayIdx && "bg-accent-soft"
              )}
            >
              <div className="text-[10px] font-mono uppercase tracking-wider text-ink-mute">
                {d}
              </div>
              <div
                className={cn(
                  "display text-[20px] mt-0.5",
                  i === todayIdx ? "text-accent" : "text-ink"
                )}
              >
                {weekDates[i].getDate()}
              </div>
            </div>
          ))}
        </div>

        <div className="relative grid grid-cols-[60px_repeat(7,1fr)]">
          {/* Hour gutter */}
          <div className="border-r border-border">
            {HOURS.map((h) => (
              <div
                key={h}
                className="h-16 px-2 py-1 text-[10px] font-mono text-ink-faint tabular border-b border-border"
              >
                {h > 12 ? `${h - 12}p` : h === 12 ? "12p" : `${h}a`}
              </div>
            ))}
          </div>

          {/* Day columns */}
          {DAYS.map((_, dayIdx) => (
            <div
              key={dayIdx}
              className={cn(
                "relative border-l border-border",
                dayIdx === todayIdx && "bg-accent-soft/30"
              )}
            >
              {HOURS.map((_, hIdx) => (
                <div
                  key={hIdx}
                  className="h-16 border-b border-border/60"
                />
              ))}
              {events.filter((e) => e.day === dayIdx).map((e) => {
                const meta = TYPE_META[e.type];
                const Icon = meta.icon;
                const top = (e.startHour - HOURS[0]) * 64;
                const height = (e.duration / 60) * 64;
                return (
                  <div
                    key={e.id}
                    style={{ top, height }}
                    className={cn(
                      "absolute left-1 right-1 border p-1.5 cursor-pointer hover:scale-[1.02] transition-transform overflow-hidden",
                      meta.color
                    )}
                  >
                    <div className="flex items-center gap-1 mb-0.5">
                      <Icon className="h-2.5 w-2.5 shrink-0" strokeWidth={2} />
                      <div className="text-[10px] font-mono uppercase tracking-wider truncate">
                        {meta.label}
                      </div>
                    </div>
                    <div className="text-[11px] text-ink leading-tight font-medium truncate">
                      {e.client}
                    </div>
                    <div className="text-[10px] text-ink-mute leading-tight truncate">
                      {e.title}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 text-[11px] text-ink-faint font-mono">
        {events.length} event{events.length === 1 ? "" : "s"} this week
      </div>
    </div>
  );
}

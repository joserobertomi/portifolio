"use client";

import { useState } from "react";

import { Timeline } from "@/components/ui/timeline";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  filterTimeline,
  timelineCategories,
  timelineDuration,
  timelineRange,
} from "@/data/timeline";

// `now` comes from the server so the prerender and hydration agree on "atual".
export default function TimelineSection({ now }: { now: number }) {
  const [category, setCategory] = useState("Tudo");
  const data = filterTimeline(category).map((event) => {
    const { start, end } = timelineRange(event);
    const duration = timelineDuration(event, now);

    return {
      id: `${event.date}-${event.title}`,
      title: (
        <>
          {end}
          {start && (
            <span className="mt-1 block text-base font-normal text-foreground/50">
              {start}
            </span>
          )}
        </>
      ),
      content: (
        <article key={`${event.date}-${event.title}`}>
          <p className="mb-3 text-sm font-medium text-foreground/70 md:hidden">
            {event.period ?? event.date}
            {duration && ` · ${duration}`}
          </p>
          <h3 className="text-xl font-medium tracking-tight sm:text-2xl">
            {event.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-foreground/70">
            {event.institution}
            {duration && (
              <span className="hidden md:inline"> · {duration}</span>
            )}
          </p>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base">
            {event.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
      ),
    };
  });

  return (
    <section id="trajetoria" aria-label="Minha trajetória" className="scroll-mt-24">
      <Timeline
        data={data}
        heading="Minha trajetória"
        description="Da robótica à construção de produtos com inteligência artificial. Experiências, pesquisas e aprendizados, do presente aos primeiros passos."
        controls={
          <>
            <ToggleGroup
              type="single"
              // One row on any phone: narrow screens scroll it sideways, edge to edge.
              className="-mx-5 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:overflow-visible sm:px-0"
              value={category}
              onValueChange={(value) => {
                if (value) setCategory(value);
              }}
              aria-label="Filtrar trajetória por categoria"
            >
              {["Tudo", ...timelineCategories].map((item) => (
                <ToggleGroupItem key={item} value={item}>
                  {item}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            <p role="status" className="sr-only">
              Total de eventos: {data.length}.
            </p>
          </>
        }
      />
    </section>
  );
}

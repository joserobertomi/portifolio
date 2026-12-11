"use client";
import {
  useScroll,
  useReducedMotion,
  useMotionValue,
  useMotionValueEvent,
  motion,
} from "motion/react";
import React, { useCallback, useEffect, useRef, useState } from "react";

import { getTimelineStep } from "@/lib/timeline-progress";

interface TimelineEntry {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface TimelineProps {
  data: TimelineEntry[];
  heading?: string;
  description?: string;
  controls?: React.ReactNode;
}

export const Timeline = ({ data, heading, description, controls }: TimelineProps) => {
  const ref = useRef<HTMLOListElement>(null);
  const markerPositions = useRef<number[]>([]);
  // List top (document px) and the viewport line the progress tip rides on.
  const track = useRef({ top: 0, anchor: 0 });
  const [height, setHeight] = useState(0);
  const [activeStep, setActiveStep] = useState(-1);
  const reducedMotion = useReducedMotion();
  const progress = useMotionValue(0);
  const { scrollY } = useScroll();

  const update = useCallback(
    (y: number) => {
      const length = markerPositions.current.at(-1) ?? 0;
      const reached = Math.min(
        Math.max(y + track.current.anchor - track.current.top, 0),
        length,
      );
      progress.set(length ? reached / length : 0);
      setActiveStep(getTimelineStep(progress.get(), markerPositions.current, length));
    },
    [progress],
  );

  useMotionValueEvent(scrollY, "change", update);

  // Filtering can move markers without changing the list's total height.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => {
      const bounds = el.getBoundingClientRect();
      markerPositions.current = Array.from(
        el.querySelectorAll<HTMLElement>("[data-timeline-marker]"),
        (marker) => {
          const rect = marker.getBoundingClientRect();
          return rect.top - bounds.top + rect.height / 2;
        },
      );
      const last = markerPositions.current.at(-1) ?? 0;
      const top = bounds.top + window.scrollY;
      // The tip sits at mid-screen, or lower when the page can't scroll the
      // last marker that far up — so the line always completes on the last dot.
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const lastAtBottom = top + last - maxScroll;
      track.current = {
        top,
        anchor: Math.min(Math.max(window.innerHeight / 2, lastAtBottom), window.innerHeight),
      };
      setHeight(last);
      update(window.scrollY);
    };

    measure();

    // Page height (not just the list) decides how far the last marker can rise.
    const resizeObserver = new ResizeObserver(() => measure());
    resizeObserver.observe(el);
    resizeObserver.observe(document.body);
    window.addEventListener("resize", measure);

    // Webfonts loading in can reflow the text after the initial mount
    // (more noticeable on mobile, where lines wrap more), so re-measure
    // once they're ready too.
    document.fonts?.ready.then(measure);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [data, update]);

  return (
    <div className="w-full bg-background text-foreground">
      {(heading || description || controls) && (
        <div className="mx-auto max-w-5xl px-5 pt-16 pb-12 sm:px-8 md:pt-20 md:pb-16">
          {heading && (
            <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
              {heading}
            </h2>
          )}
          {description && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground/70 sm:text-base">
              {description}
            </p>
          )}
          {controls && <div className="mt-8">{controls}</div>}
        </div>
      )}

      <div className="relative mx-auto max-w-5xl px-5 pb-24 sm:px-8">
        <ol ref={ref} className="relative space-y-12 md:space-y-16">
          {data.map((item, index) => {
            const reached = reducedMotion || index <= activeStep;
            const current = !reducedMotion && index === activeStep;

            return (
              <li
                key={item.id}
                aria-current={current ? "step" : undefined}
                className="relative flex items-start gap-5 md:gap-10"
              >
                <div
                  aria-hidden="true"
                  data-timeline-marker=""
                  data-state={current ? "active" : reached ? "complete" : "pending"}
                  className="absolute top-0 left-0 z-10 flex h-8 w-8 items-center justify-center bg-background"
                >
                  <div className="relative h-3 w-3 rounded-full border border-foreground/30 bg-background">
                    <span
                      style={{
                        opacity: reached ? 1 : 0,
                        transform: current ? "scale(1.25)" : "scale(1)",
                      }}
                      className="absolute inset-0 rounded-full bg-foreground dark:shadow-[0_0_10px_var(--foreground)] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
                    />
                  </div>
                </div>
                <div className="relative z-10 w-8 shrink-0 self-start md:w-52">
                  <p className="hidden pl-14 text-2xl font-medium whitespace-nowrap text-foreground/70 md:block">
                    {item.title}
                  </p>
                </div>
                <div className="relative min-w-0 flex-1">
                  <p className="mb-3 text-sm font-medium text-foreground/70 md:hidden">
                    {item.title}
                  </p>
                  {item.content}
                </div>
              </li>
            );
          })}
        </ol>
        <div
          aria-hidden="true"
          style={{
            height: height + "px",
          }}
          className="pointer-events-none absolute top-0 left-9 max-h-full w-0.5 -translate-x-1/2 bg-foreground/15 sm:left-12"
        >
          <motion.div
            style={{
              scaleY: reducedMotion ? 1 : progress,
            }}
            className="absolute inset-0 origin-top bg-foreground dark:shadow-[0_0_12px_var(--foreground)]"
          />
        </div>
      </div>
    </div>
  );
};

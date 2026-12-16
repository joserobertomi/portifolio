"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Sobre" },
  { href: "/projects", label: "Projetos" },
  { href: "/artigos", label: "Artigos" },
  { href: "/frases", label: "Frases" },
  { href: "/contato", label: "Contato" },
];

const GlassNav = () => {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  // Like the browser's own bar: out of the way going down, back on any scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - (scrollY.getPrevious() ?? 0);
    if (Math.abs(delta) > 2) setHidden(y > 80 && delta > 0);
  });

  const isLinkActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    // One pill for every size: fixed on desktop; on phones it sits in the page
    // flow and steps aside while reading down, back on any scroll up.
    <header
      className={cn(
        "sticky top-0 z-50 flex justify-center px-2 pt-2 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] focus-within:translate-y-0 motion-reduce:transition-none sm:fixed sm:inset-x-0 sm:top-4 sm:translate-y-0 sm:px-4 sm:pt-0",
        hidden && "-translate-y-full",
      )}
    >
      <nav
        aria-label="Principal"
        className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full [scrollbar-width:none] border border-foreground/10 bg-background/70 p-1 shadow-lg shadow-black/5 backdrop-blur-md sm:gap-1 sm:px-2 sm:py-2"
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isLinkActive(link.href) ? "page" : undefined}
            className={cn(
              // 44px touch targets on phones; the desktop pill keeps its size.
              "flex min-h-11 shrink-0 items-center rounded-full px-[5px] text-[13px] font-medium whitespace-nowrap transition-colors min-[360px]:px-2 min-[375px]:px-2.5 sm:min-h-0 sm:px-3 sm:py-1.5 sm:text-sm",
              isLinkActive(link.href)
                ? "bg-foreground text-background"
                : "text-foreground/70 hover:text-foreground",
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export { GlassNav };

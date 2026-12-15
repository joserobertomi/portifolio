import type { Metadata } from "next";
import Link from "next/link";

import TimelineSection from "@/components/timeline-section";
import { currentMonthIndex } from "@/data/timeline";

export const metadata: Metadata = {
  title: "Sobre | José Roberto",
  description:
    "Engenheiro de software em Goiânia. Conheça minha trajetória em inteligência artificial aplicada, engenharia de dados, pesquisa e desenvolvimento de produtos.",
};

// Regenerate daily so ongoing durations ("1 ano e 3 meses") stay current.
export const revalidate = 86400;

// Hero items fade up in sequence; `--i` sets each item's place in the cascade.
const heroIn = "motion-safe:animate-hero-in";

const bioLinkClass =
  "inline-flex min-h-11 items-center whitespace-nowrap underline decoration-dotted underline-offset-4 transition-opacity duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] pointer-fine:hover:opacity-80 motion-reduce:transition-none";

export default function Home() {
  return (
    <>
      <section
        aria-label="Sobre José Roberto"
        className="flex min-h-svh w-full items-center justify-center overflow-x-clip px-5 pt-12 pb-24 sm:pt-28 sm:pb-16"
      >
        <div className="flex w-full max-w-4xl flex-col items-center gap-8 text-center md:flex-row md:text-left lg:gap-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/jose-roberto.jpg"
            alt="José Roberto Mendonça"
            width={200}
            height={200}
            style={{ "--i": 0 } as React.CSSProperties}
            className={`h-32 w-32 shrink-0 rounded-full object-cover sm:h-40 sm:w-40 lg:h-48 lg:w-48 ${heroIn}`}
          />
          <div className="flex min-w-0 flex-col gap-5">
            <div className="flex flex-col gap-2">
              <h1
                style={{ "--i": 1 } as React.CSSProperties}
                className={`text-4xl font-medium tracking-tight md:text-5xl ${heroIn}`}
              >
                José Roberto Mendonça
              </h1>
              <p
                style={{ "--i": 2 } as React.CSSProperties}
                className={`text-xl text-foreground/70 md:text-2xl ${heroIn}`}
              >
                Engenheiro de software e empreendedor
              </p>
            </div>
            <p
              style={{ "--i": 3 } as React.CSSProperties}
              className={`mx-auto max-w-xl text-base leading-relaxed text-foreground/80 md:mx-0 ${heroIn}`}
            >
              Sempre gostei de entender como as coisas funcionam e imaginar como
              poderiam ser melhoradas. Na tecnologia, encontrei uma forma de
              transformar essa curiosidade em ferramentas que ajudem pessoas.
            </p>
            <nav
              aria-label="Links do perfil"
              style={{ "--i": 4 } as React.CSSProperties}
              className={`flex flex-wrap items-center justify-center gap-x-3 text-sm md:justify-start ${heroIn}`}
            >
              <a href="#trajetoria" className={bioLinkClass}>
                Trajetória
              </a>
              <span
                aria-hidden="true"
                className="hidden text-foreground/40 sm:inline"
              >
                ·
              </span>
              <Link href="/projects" className={bioLinkClass}>
                Projetos
              </Link>
              <span
                aria-hidden="true"
                className="hidden text-foreground/40 sm:inline"
              >
                ·
              </span>
              <Link href="/artigos" className={bioLinkClass}>
                Artigos
              </Link>
              <span
                aria-hidden="true"
                className="hidden text-foreground/40 sm:inline"
              >
                ·
              </span>
              <a
                href="https://www.linkedin.com/in/joserobertomi/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (abre em uma nova aba)"
                className={bioLinkClass}
              >
                LinkedIn
              </a>
            </nav>
          </div>
        </div>
      </section>

      <TimelineSection now={currentMonthIndex()} />
    </>
  );
}

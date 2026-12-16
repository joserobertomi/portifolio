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
  "underline decoration-foreground/40 decoration-dotted underline-offset-4 transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] pointer-fine:hover:decoration-foreground motion-reduce:transition-none";

export default function Home() {
  return (
    <>
      {/* Fills the first screen, so the timeline arrives on the first scroll. */}
      <section
        aria-label="Sobre José Roberto"
        className="flex min-h-svh w-full items-center justify-center px-5 pt-12 pb-10 sm:px-8 sm:pt-28 sm:pb-16"
      >
        <div className="flow-root w-full max-w-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/jose-roberto.jpg"
            alt="José Roberto Mendonça"
            width={224}
            height={224}
            style={{ "--i": 0 } as React.CSSProperties}
            className={`mx-auto mb-8 h-28 w-28 rounded-full object-cover md:float-right md:mx-0 md:mb-6 md:ml-10 md:h-48 md:w-48 lg:h-56 lg:w-56 ${heroIn}`}
          />
          <h1
            style={{ "--i": 1 } as React.CSSProperties}
            className={`text-3xl font-medium tracking-tight md:text-4xl ${heroIn}`}
          >
            José Roberto Mendonça
          </h1>
          <p
            style={{ "--i": 2 } as React.CSSProperties}
            className={`mt-2 text-lg text-foreground/70 md:text-xl ${heroIn}`}
          >
            Engenheiro de software e empreendedor
          </p>
          <div
            style={{ "--i": 3 } as React.CSSProperties}
            className={`mt-8 space-y-5 text-base leading-relaxed text-foreground/80 md:text-lg ${heroIn}`}
          >
            <p>
              Sempre gostei de entender como as coisas funcionam e imaginar como
              poderiam ser melhoradas. Na tecnologia, encontrei uma forma de
              transformar essa curiosidade em ferramentas que ajudem pessoas.
            </p>
            <p>
              Hoje, na{" "}
              <a
                href="https://sadiedu.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SADI (abre em uma nova aba)"
                className={bioLinkClass}
              >
                SADI
              </a>
              , contribuo para uma plataforma de visão computacional e IA que
              acompanha mais de 240 mil estudantes. No{" "}
              <a
                href="https://www.instagram.com/instituto.anexo/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instituto de Tecnologia Anexo Brasil no Instagram (abre em uma nova aba)"
                className={bioLinkClass}
              >
                Instituto de Tecnologia Anexo Brasil
              </a>
              , conduzo projetos de inovação, construindo soluções baseadas em
              dados e inteligência artificial.
            </p>
            <p>
              Sou bacharel em Ciência da Computação pelo{" "}
              <a
                href="https://bcc.ifg.edu.br/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="IFG, curso de Ciência da Computação (abre em uma nova aba)"
                className={bioLinkClass}
              >
                IFG
              </a>{" "}
              e acredito que a inteligência artificial pode impulsionar o
              crescimento pessoal e profissional. Como mentor, ajudei a equipe{" "}
              <a
                href="https://www.instagram.com/p/DfTQMELDa_j/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Equipe Verumax no Instagram (abre em uma nova aba)"
                className={bioLinkClass}
              >
                Verumax
              </a>{" "}
              a conquistar o 3º lugar na{" "}
              <a
                href="https://olimpiadadeia.ceia.digital/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Olimpíada Brasileira de IA Aplicada (abre em uma nova aba)"
                className={bioLinkClass}
              >
                Olimpíada Brasileira de IA Aplicada
              </a>
              , organizada pelo{" "}
              <a
                href="https://ceia.ufg.br/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CEIA, Centro de Excelência em Inteligência Artificial da UFG (abre em uma nova aba)"
                className={bioLinkClass}
              >
                CEIA
              </a>
              , e é esse propósito que quero levar para mais pessoas.
            </p>
            <p>
              Reúno meus{" "}
              <Link href="/projects" className={bioLinkClass}>
                projetos
              </Link>{" "}
              e escrevo{" "}
              <Link href="/artigos" className={bioLinkClass}>
                artigos
              </Link>{" "}
              sobre o que aprendo. A{" "}
              <a href="#trajetoria" className={bioLinkClass}>
                trajetória completa
              </a>{" "}
              está logo abaixo. Para trocar uma ideia, me chame no{" "}
              <a
                href="https://www.linkedin.com/in/joserobertomi/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (abre em uma nova aba)"
                className={bioLinkClass}
              >
                LinkedIn
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <TimelineSection now={currentMonthIndex()} />
    </>
  );
}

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
      {/* Same width and gutters as the timeline header, so both share a left edge. */}
      <section
        aria-label="Sobre José Roberto"
        className="mx-auto w-full max-w-5xl px-5 pt-12 sm:px-8 sm:pt-32"
      >
        <div className="flow-root max-w-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/jose-roberto.jpg"
            alt="José Roberto Mendonça"
            width={224}
            height={224}
            style={{ "--i": 0 } as React.CSSProperties}
            className={`mb-8 h-28 w-28 rounded-full object-cover md:float-right md:mb-6 md:ml-10 md:h-48 md:w-48 lg:h-56 lg:w-56 ${heroIn}`}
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
          {/* SADI, Anexo, PMI Goiás and the olympiad become links once the URLs arrive. */}
          <div
            style={{ "--i": 3 } as React.CSSProperties}
            className={`mt-8 space-y-5 text-base leading-relaxed text-foreground/80 md:text-lg ${heroIn}`}
          >
            <p>
              Sou José Roberto, engenheiro de software em Goiânia. Sempre gostei
              de entender como as coisas funcionam e imaginar como poderiam ser
              melhoradas.
            </p>
            <p>
              Hoje, na SADI, contribuo para uma plataforma de visão
              computacional e IA que acompanha mais de 240 mil estudantes. No
              Instituto de Tecnologia Anexo Brasil, conduzo projetos de
              inovação, construindo soluções baseadas em dados e inteligência
              artificial.
            </p>
            <p>
              Comecei nas aulas de robótica, e foi essa curiosidade que me levou
              à pesquisa: construí um veículo autônomo guiado por visão
              computacional e um identificador de perdas na produção de leite
              com aprendizado de máquina. Hoje sou pesquisador voluntário no PMI
              Goiás.
            </p>
            <p>
              Sou bacharel em Ciência da Computação pelo IFG. Em 2026, fui
              mentor da equipe do Colégio Verum que ficou em 3º lugar na
              Olimpíada Brasileira de IA Aplicada.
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
              está logo abaixo. Para conversar, me chame no{" "}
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

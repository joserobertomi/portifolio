import type { Metadata } from "next";

import { contactChannels as channels } from "@/data/contact";

export const metadata: Metadata = {
  title: "Converse comigo | José Roberto",
};

export default function ContatoPage() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-8 px-4 pt-16 pb-28 text-center sm:py-20">
      <h1 className="text-4xl font-medium tracking-tight md:text-6xl">
        Converse comigo
      </h1>
      <p className="max-w-lg text-sm opacity-70 md:text-base">
        Quer trocar uma ideia sobre um projeto, uma oportunidade ou inteligência
        artificial? Me chame em um dos canais abaixo.
      </p>

      <ul className="flex flex-col gap-3">
        {channels.map((channel) => (
          <li key={channel.label}>
            <a
              href={channel.href}
              className="flex items-baseline justify-center gap-3 py-3 text-sm hover:underline"
            >
              <span className="opacity-50">{channel.label}</span>
              <span className="font-medium">{channel.value}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

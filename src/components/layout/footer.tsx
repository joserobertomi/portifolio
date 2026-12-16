import { contactChannels } from "@/data/contact";

const Footer = () => {
  return (
    <footer className="mt-auto flex w-full flex-col-reverse items-center gap-x-6 border-t border-foreground/10 px-6 pt-4 pb-24 text-sm sm:flex-row sm:justify-center sm:pb-4">
      <p className="opacity-60">
        © {new Date().getFullYear()} José Roberto Mendonça
      </p>
      <ul
        aria-label="Contatos"
        className="flex flex-wrap justify-center gap-x-5"
      >
        {contactChannels.map((channel) => {
          const external = channel.href.startsWith("http");
          return (
            <li key={channel.label}>
              <a
                href={channel.href}
                {...(external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "aria-label": `${channel.label} (abre em uma nova aba)`,
                })}
                // Touch keeps a 44px target; a mouse doesn't need the height.
                className="inline-flex min-h-11 items-center underline decoration-foreground/40 decoration-dotted underline-offset-4 transition-colors duration-150 pointer-fine:min-h-0 pointer-fine:hover:decoration-foreground"
              >
                {channel.label}
              </a>
            </li>
          );
        })}
      </ul>
    </footer>
  );
};

export { Footer };

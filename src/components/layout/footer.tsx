const channels = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/joserobertomi/" },
  { label: "GitHub", href: "https://github.com/joserobertomi" },
];

const Footer = () => {
  return (
    <footer className="mt-auto w-full border-t border-foreground/10 px-6 pt-8 pb-24 text-center text-sm sm:pb-8">
      <ul aria-label="Contatos" className="flex justify-center gap-6">
        {channels.map((channel) => (
          <li key={channel.label}>
            <a
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${channel.label} (abre em uma nova aba)`}
              className="inline-flex min-h-11 items-center underline decoration-foreground/40 decoration-dotted underline-offset-4 transition-colors duration-150 pointer-fine:hover:decoration-foreground"
            >
              {channel.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-2 opacity-60">
        © {new Date().getFullYear()} José Roberto. Todos os direitos reservados.
      </p>
    </footer>
  );
};

export { Footer };

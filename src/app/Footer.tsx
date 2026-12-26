import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { profile, socials } from "@/content/portfolio";

const icons = {
  Email: Mail,
  GitHub: Github,
  LinkedIn: Linkedin,
} as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8 border-t border-border">
      <div className="container-page flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <div className="flex flex-col items-center gap-1 md:items-start">
          <p className="text-sm font-semibold">{profile.name}</p>
          <p className="text-xs text-muted-foreground">© {year}</p>
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          <ul className="flex items-center gap-2">
            {socials.map((social) => {
              const Icon = icons[social.label as keyof typeof icons] ?? Mail;
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={
                      social.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel="noreferrer"
                    aria-label={social.label}
                    className="group relative grid size-10 place-items-center rounded-full border border-border bg-card/60 transition-[color,border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:rotate-3 hover:border-primary/50 hover:text-primary hover:shadow-sm"
                  >
                    <Icon className="size-4" aria-hidden />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 translate-y-1 rounded-md border border-border bg-popover px-2 py-1 text-[10px] font-medium whitespace-nowrap text-popover-foreground opacity-0 shadow-sm transition-[opacity,transform] duration-200 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      {social.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            Back to top
            <ArrowUp
              className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

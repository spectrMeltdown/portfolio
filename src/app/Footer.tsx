import { Github, Linkedin, Mail } from "lucide-react";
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
          <p className="text-xs text-muted-foreground">
            © {year} — Built from scratch, deployed on GitHub Pages.
          </p>
        </div>

        <ul className="flex items-center gap-2">
          {socials.map((social) => {
            const Icon = icons[social.label as keyof typeof icons] ?? Mail;
            return (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={social.label}
                  className="grid size-10 place-items-center rounded-full border border-border bg-card/60 transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}

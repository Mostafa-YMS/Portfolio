import { Container } from "@/components/ui/container";
import { contactMethods, externalLinks, profile } from "@/content";

export function SiteFooter() {
  const email = contactMethods.find((method) => method.type === "email");

  return (
    <footer className="bg-canvas-subtle border-t">
      <Container className="text-muted flex flex-col gap-4 py-10 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.displayName}
        </p>
        <nav aria-label="Footer" className="-mx-2 flex flex-wrap">
          {email ? (
            <a href={email.href} className="hover:text-ink p-2 transition-colors">
              {email.label}
            </a>
          ) : null}
          {externalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink p-2 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </Container>
    </footer>
  );
}

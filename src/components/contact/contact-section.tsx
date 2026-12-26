import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { contactMethods, externalLinks, profile, resumeMetadata } from "@/content";

export function ContactSection() {
  const email = contactMethods.find((method) => method.type === "email");

  return (
    <Section
      id="contact"
      title="Get in touch"
      description="Open to discussing engineering opportunities, interesting problems, or collaborations around React, Next.js, and production web applications."
    >
      <div className="card contact-panel flex flex-col gap-10 p-6 sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-14">
        <div className="min-w-0">
          {email ? (
            <a
              href={email.href}
              className="text-link text-lg font-semibold tracking-tight wrap-anywhere sm:text-3xl"
            >
              {email.value}
            </a>
          ) : null}
          <p className="text-muted mt-5 max-w-md text-pretty">
            Email is the fastest way to reach me. I usually reply within a couple of business days.
          </p>
          <p className="text-muted mt-2">
            Based in {profile.location}
            {profile.openToRemote ? ", open to remote work" : null}.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {externalLinks.map((link) => (
            <Button key={link.href} asChild>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </Button>
          ))}
          <Button asChild>
            <a href={resumeMetadata.filePath} download={resumeMetadata.filename}>
              Download resume
            </a>
          </Button>
        </div>
      </div>
    </Section>
  );
}

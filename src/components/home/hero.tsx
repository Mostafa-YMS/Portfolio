import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { availabilityLabels, externalLinks, profile, resumeMetadata } from "@/content";

import { EditorShowcase } from "./editor-showcase";

export function Hero() {
  const availability = profile.availability && availabilityLabels[profile.availability];
  const github = externalLinks.find((link) => link.platform === "github");

  return (
    <section id="home" className="overflow-x-clip pt-14 pb-16 sm:pt-20 lg:pt-28 lg:pb-24">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div className="hero-enter">
          <h1 className="text-display text-balance">{profile.displayName}</h1>
          <p className="text-accent-soft mt-5 max-w-xl text-2xl leading-tight font-medium tracking-tight text-balance sm:text-3xl">
            {profile.headline}
          </p>
          <p className="text-lede text-muted mt-6 max-w-xl text-pretty">{profile.specialization}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild variant="primary">
              <Link href="/#projects">See my work</Link>
            </Button>
            <Button asChild>
              <a href={resumeMetadata.filePath} download={resumeMetadata.filename}>
                Download resume
              </a>
            </Button>
            {github ? (
              <Button asChild variant="ghost">
                <a href={github.href} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </Button>
            ) : null}
          </div>
          {availability ? (
            <p className="text-muted mt-8 flex items-center gap-2.5 text-sm">
              <span aria-hidden="true" className="bg-accent size-2 rounded-full" />
              {availability}
              {profile.location ? `, based in ${profile.location}` : null}
            </p>
          ) : null}
        </div>
        <EditorShowcase />
      </Container>
    </section>
  );
}

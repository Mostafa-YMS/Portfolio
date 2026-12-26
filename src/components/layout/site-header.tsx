import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { profile, resumeMetadata } from "@/content";

import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";

export function SiteHeader() {
  return (
    <header className="bg-canvas/85 sticky top-0 z-40 border-b backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/#home" className="font-semibold tracking-tight">
          {profile.displayName}
        </Link>
        <NavLinks />
        <div className="flex items-center gap-2">
          <Button asChild variant="primary" size="sm" className="max-sm:h-11">
            <a href={resumeMetadata.filePath} download={resumeMetadata.filename}>
              Resume
            </a>
          </Button>
          <MobileMenu />
        </div>
      </Container>
      <div
        aria-hidden="true"
        className="scroll-progress bg-accent absolute inset-x-0 -bottom-px h-px"
      />
    </header>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <h1 className="text-heading">Page not found</h1>
      <p className="text-lede text-muted mt-4 max-w-xl text-pretty">
        The page you are looking for doesn&apos;t exist or has moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild variant="primary">
          <Link href="/#projects">See my work</Link>
        </Button>
        <Button asChild>
          <Link href="/">Go to the home page</Link>
        </Button>
      </div>
    </Container>
  );
}

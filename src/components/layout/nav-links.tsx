"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { cn } from "@/lib/cn";
import { homeSections } from "@/lib/navigation";

/** Primary navigation that marks the home section currently being read. */
export function NavLinks() {
  const isHome = usePathname() === "/";
  const [currentId, setCurrentId] = useState<string | null>(null);

  useEffect(() => {
    if (!isHome) return;

    // A thin band just above the middle of the viewport decides what is "current".
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          setCurrentId((current) => {
            if (isIntersecting) return target.id;
            return current === target.id ? null : current;
          });
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );

    for (const { id } of homeSections) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, [isHome]);

  return (
    <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
      {homeSections.map(({ id, label }) => {
        const isCurrent = isHome && currentId === id;
        return (
          <Link
            key={id}
            href={`/#${id}`}
            aria-current={isCurrent ? "location" : undefined}
            className={cn(
              "rounded-pill hover:text-ink px-3 py-1.5 text-sm transition-colors duration-200",
              isCurrent ? "bg-surface-raised text-ink" : "text-muted",
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

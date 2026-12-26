"use client";

import Link from "next/link";
import { useRef } from "react";

import { homeSections } from "@/lib/navigation";

const menuId = "mobile-menu";

/** Native popover: the browser handles Escape, outside clicks, and focus return. */
export function MobileMenu() {
  const menuRef = useRef<HTMLElement>(null);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        popoverTarget={menuId}
        className="rounded-pill border-line-strong bg-surface hover:bg-surface-raised h-11 border px-4 text-sm font-medium transition-colors"
      >
        Menu
      </button>
      <nav
        ref={menuRef}
        id={menuId}
        popover="auto"
        aria-label="Mobile"
        className="mobile-menu bg-surface-raised text-ink border-line-strong inset-auto top-[4.5rem] right-4 m-0 w-56 rounded-2xl border p-2"
      >
        {homeSections.map(({ id, label }) => (
          <Link
            key={id}
            href={`/#${id}`}
            onClick={() => menuRef.current?.hidePopover()}
            className="hover:bg-surface block rounded-xl px-4 py-3 text-sm transition-colors"
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

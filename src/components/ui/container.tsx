import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

export function Container({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn("max-w-wide mx-auto w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16", className)}
      {...props}
    />
  );
}

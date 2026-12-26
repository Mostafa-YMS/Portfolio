import type { ReactNode } from "react";

import type { ProjectCategory } from "@/content";
import { cn } from "@/lib/cn";

const line = "fill-line-strong";
const panel = "fill-surface-raised stroke-line-strong";
const accent = "fill-accent";
const outline = "fill-none stroke-accent-soft";

function Handles({ x, y, width, height }: Record<"x" | "y" | "width" | "height", number>) {
  return [
    [x, y],
    [x + width, y],
    [x, y + height],
    [x + width, y + height],
  ].map(([cx = 0, cy = 0]) => (
    <rect key={`${cx}-${cy}`} x={cx - 3} y={cy - 3} width="6" height="6" className="fill-ink" />
  ));
}

const editorScene = (
  <>
    {[44, 88, 132].map((y, index) => (
      <rect
        key={y}
        x="28"
        y={y}
        width="56"
        height="34"
        rx="4"
        className={index === 0 ? "fill-accent-deep stroke-accent" : panel}
      />
    ))}
    <rect x="104" y="44" width="268" height="150" rx="8" className={panel} />
    <rect x="126" y="70" width="112" height="12" rx="6" className="fill-ink" />
    <rect x="126" y="92" width="80" height="7" rx="3.5" className={line} />
    <rect x="126" y="107" width="94" height="7" rx="3.5" className={line} />
    <rect x="262" y="78" width="84" height="84" rx="42" className={accent} />
    <rect x="254" y="70" width="100" height="100" className={outline} />
    <Handles x={254} y={70} width={100} height={100} />
  </>
);

const chatScene = (
  <>
    <rect x="212" y="34" width="150" height="38" rx="19" className="fill-accent-deep" />
    <rect x="232" y="50" width="110" height="7" rx="3.5" className="fill-ink" />
    <circle cx="52" cy="104" r="13" className={accent} />
    {[210, 236, 178, 122].map((width, index) => (
      <rect
        key={width}
        x="80"
        y={92 + index * 19}
        width={width}
        height="8"
        rx="4"
        className={index === 3 ? accent : line}
      />
    ))}
    <rect x="208" y="146" width="3" height="14" className="fill-accent-soft" />
    <rect x="38" y="178" width="324" height="30" rx="15" className={panel} />
    <circle cx="344" cy="193" r="9" className={accent} />
  </>
);

const mirroredFormScene = (
  <>
    {[0, 1].map((side) => (
      <g key={side} transform={side === 0 ? undefined : "translate(400 0) scale(-1 1)"}>
        <rect x="28" y="34" width="160" height="158" rx="8" className={panel} />
        <rect x="44" y="50" width="58" height="9" rx="4.5" className="fill-ink" />
        <rect x="44" y="74" width="128" height="22" rx="5" className={outline} />
        <rect
          x="44"
          y="106"
          width="128"
          height="22"
          rx="5"
          className="stroke-line-strong fill-none"
        />
        <rect x="52" y="82" width="46" height="6" rx="3" className={line} />
        <rect x="52" y="114" width="66" height="6" rx="3" className={line} />
        <rect x="44" y="148" width="58" height="24" rx="12" className={accent} />
      </g>
    ))}
  </>
);

const listScene = (
  <>
    <rect x="40" y="34" width="320" height="162" rx="8" className={panel} />
    {[56, 128, 200].map((x, index) => (
      <rect
        key={x}
        x={x}
        y="50"
        width="52"
        height="8"
        rx="4"
        className={index === 0 ? accent : line}
      />
    ))}
    {[76, 112, 148].map((y) => (
      <g key={y}>
        <rect x="56" y={y} width="288" height="28" rx="5" className="fill-surface" />
        <circle cx="72" cy={y + 14} r="4" className={accent} />
        <rect x="86" y={y + 10} width="120" height="7" rx="3.5" className={line} />
      </g>
    ))}
  </>
);

const scenes: Record<ProjectCategory, ReactNode> = {
  editor: editorScene,
  ai: chatScene,
  "web-app": mirroredFormScene,
  internal: listScene,
  "design-system": listScene,
  other: listScene,
};

/** Abstract artwork for work whose real screens are confidential. */
export function ProjectArt({
  category,
  className,
}: {
  category: ProjectCategory;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 225"
      preserveAspectRatio="xMidYMid slice"
      className={cn("bg-canvas-subtle block aspect-video w-full", className)}
    >
      {scenes[category]}
    </svg>
  );
}

import type { ReactNode } from "react";
import type { ProjectArt as Art } from "../content";

const drawings: Record<Art, ReactNode> = {
  map: (
    <>
      <path d="M8 20 L28 12 L52 20 L72 12 V60 L52 68 L28 60 L8 68 Z" />
      <path d="M28 12 V60 M52 20 V68" />
      <circle cx="40" cy="36" r="5" />
    </>
  ),
  workflow: (
    <>
      <rect x="6" y="14" width="20" height="16" rx="3" />
      <rect x="6" y="50" width="20" height="16" rx="3" />
      <rect x="54" y="32" width="20" height="16" rx="3" />
      <path d="M26 22 H40 V40 H54 M26 58 H40 V40" />
    </>
  ),
  wave: (
    <>
      <path d="M4 40 C10 12 16 12 22 40 S34 68 40 40 S52 12 58 40 S70 68 76 40" />
      <path d="M4 70 H76" />
    </>
  ),
  players: (
    <>
      <circle cx="26" cy="28" r="9" />
      <path d="M8 62 C8 46 44 46 44 62" />
      <circle cx="56" cy="28" r="9" strokeDasharray="5 5" />
      <path d="M46 50 C58 44 74 50 74 62" strokeDasharray="5 5" />
    </>
  ),
};

export function ProjectArt({ art }: { art: Art }) {
  return (
    <div className="art" aria-hidden="true">
      <svg viewBox="0 0 80 80">{drawings[art]}</svg>
    </div>
  );
}

import type { ReactNode } from 'react';
import type { Project } from '../content/projects';

const diagrams = {
  // Ordinary merges converge on the reviewed release PR and its version tag.
  release: (
    <>
      <path d="M49 32H83Q97 32 104 44L122 75 M49 75H122 M49 118H83Q97 118 104 106L122 75" />
      <path d="M145 75H242" />
      <g fill="var(--card)">
        <circle cx="49" cy="32" r="7" />
        <circle cx="49" cy="75" r="7" />
        <circle cx="49" cy="118" r="7" />
      </g>
      <circle cx="135" cy="75" r="20" fill="var(--blue)" />
      <path d="m127 75 5 5 10-11" stroke="var(--card)" />
      <path d="M216 58H248L265 75 248 92H216Z" fill="var(--card)" />
      <circle cx="249" cy="75" r="3" fill="var(--blue)" />
      <path d="M226 70l5 10 5-10" />
    </>
  ),
  // A syntax tree feeds a scored report with a visible enforcement threshold.
  lint: (
    <>
      <path d="M65 45V67H36V94 M65 67H94V94 M94 108V124H116" />
      <g fill="var(--card)">
        <rect x="48" y="25" width="34" height="20" rx="4" />
        <rect x="22" y="94" width="28" height="20" rx="4" />
        <rect x="80" y="94" width="28" height="20" rx="4" />
      </g>
      <circle cx="120" cy="124" r="4" fill="var(--blue)" />
      <rect x="146" y="23" width="130" height="104" rx="7" fill="var(--card)" />
      <path d="M166 106V65 M187 106V79 M208 106V56 M229 106V71 M250 106V45" strokeWidth="7" />
      <path d="M157 60H265" stroke="var(--muted)" strokeDasharray="3 4" />
    </>
  ),
  // Two package inventories converge into one verified change.
  review: (
    <>
      <path d="M102 47H116Q134 47 134 64V75 M102 103H116Q134 103 134 86V75H183" />
      <g fill="var(--card)">
        <rect x="35" y="26" width="67" height="42" rx="5" />
        <rect x="35" y="82" width="67" height="42" rx="5" />
        <rect x="183" y="29" width="81" height="92" rx="7" />
      </g>
      <path d="M48 39H89 M48 48H76 M48 57H66 M48 95H89 M48 104H76 M48 113H66" />
      <path d="M199 57H248 M199 71H235 M199 85H223" />
      <circle cx="248" cy="106" r="17" fill="var(--blue)" />
      <path d="m240 106 5 5 11-11" stroke="var(--card)" />
    </>
  ),
  // Document inputs, a processing stage, and extracted fields.
  workbench: (
    <>
      <path d="M85 75H113 M187 75H216" strokeDasharray="3 4" />
      <path d="M30 34H65L84 53V116H30Z M65 34V53H84" fill="var(--card)" />
      <path d="M41 65H71 M41 77H71 M41 89H61" />
      <rect x="113" y="44" width="74" height="62" rx="8" fill="var(--card)" />
      <path d="M130 66V60H138 M162 60H170V66 M130 84V90H138 M162 90H170V84 M128 75H172" />
      <rect x="216" y="36" width="56" height="78" rx="6" fill="var(--card)" />
      <path d="M227 55H260 M227 75H260 M227 95H260 M239 55V95" />
    </>
  ),
  // The terminal and dashboard show two views of a review.
  terminal: (
    <>
      <rect x="27" y="24" width="149" height="88" rx="8" fill="var(--card)" />
      <path d="M27 45H176 M43 60l8 7-8 7 M58 75H74" />
      <path d="M43 88H101" stroke="var(--muted)" />
      <rect x="126" y="57" width="148" height="72" rx="8" fill="var(--card)" />
      <path d="M126 77H274 M149 77V129 M162 91H217 M162 104H208 M162 116H192" />
      <circle cx="248" cy="102" r="13" fill="var(--blue)" />
      <path d="m242 102 4 4 8-8" stroke="var(--card)" />
    </>
  ),
  // A lab workload cell is highlighted next to its incident timeline.
  cluster: (
    <>
      <path d="M146 75H178" strokeDasharray="3 4" />
      <rect x="30" y="21" width="116" height="108" rx="8" fill="none" strokeDasharray="4 4" />
      <g fill="var(--card)">
        <rect x="44" y="36" width="38" height="32" rx="4" />
        <rect x="94" y="36" width="38" height="32" rx="4" />
        <rect x="44" y="82" width="38" height="32" rx="4" />
        <rect x="178" y="30" width="92" height="90" rx="7" />
      </g>
      <rect x="94" y="82" width="38" height="32" rx="4" fill="var(--blue)" />
      <path d="M113 90V100 M113 106h.01" stroke="var(--card)" />
      <path d="M190 94H205L213 81 225 99 237 55 247 77H258" />
    </>
  ),
  // An HTML document and the same page in a browser.
  portfolio: (
    <>
      <path d="M106 75H130" strokeDasharray="3 4" />
      <path d="M33 30H81L106 55V120H33Z M81 30V55H106" fill="var(--card)" />
      <path d="m57 67-8 8 8 8 M75 67l8 8-8 8 M69 62l-6 26" />
      <rect x="130" y="30" width="138" height="90" rx="8" fill="var(--card)" />
      <path d="M130 50H268 M145 40h.01 M153 40h.01 M161 40h.01" />
      <path
        d="M144 63H206V82H144Z M144 94H176V108H144Z M185 94H217V108H185Z M226 94H254V108H226Z"
        fill="var(--blue-soft)"
      />
    </>
  ),
} satisfies Record<Project['diagram'], ReactNode>;

export function ProjectDiagram({ type }: { type: Project['diagram'] }) {
  return (
    <svg viewBox="0 0 300 150" aria-hidden="true" focusable="false">
      <g
        fill="none"
        stroke="var(--blue)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {diagrams[type]}
      </g>
    </svg>
  );
}

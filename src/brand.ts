/**
 * Northwind Lending — security-program brand.
 *
 * One dark, security-themed brand for every output: the triage email, the
 * PDF report, the public advisory page, and the social card all read their
 * colours, fonts, and spacing from this one theme (`defineTheme()`), so the
 * whole kit stays on brand by changing this one file.
 *
 * Severity colours live in `src/severity.ts` (computed from the severity
 * field); the theme below carries the brand's own palette plus the same
 * severity colours as tokens, so any element can reach them with
 * `token("colors.critical")` and friends.
 */
import { defineTheme } from "@hyper-elements/react";

export const brand = {
  name: "Northwind Lending",
  shortName: "Northwind",
  site: "https://northwind.example",
  securityUrl: "https://northwind.example/security",
  advisoryUrl: "https://northwind.example/security/advisories/NW-ADV-2026-011",
  contactEmail: "security@northwind.example",
};

/** Font files for Canvas images (OG card). Same Inter files the official
 *  Hyper Elements gallery brands use; the CLI fetches them at render time. */
export const canvasFonts: {
  family: string;
  src: string;
  weight: number;
  style: "normal" | "italic";
}[] = [
  {
    family: "Inter",
    src: "https://hyperelements.dev/generated/gallery/assets/fonts/Inter-400.ttf",
    weight: 400,
    style: "normal",
  },
  {
    family: "Inter",
    src: "https://hyperelements.dev/generated/gallery/assets/fonts/Inter-700.ttf",
    weight: 700,
    style: "normal",
  },
];

export const theme = defineTheme({
  colors: {
    background: "#0b1220",
    surface: "#131c2e",
    surfaceRaised: "#1b2740",
    foreground: "#f1f5f9",
    muted: "#94a3b8",
    border: "#263449",
    primary: "#f59e0b",
    primaryForeground: "#0b1220",
    // Severity colours — mirrors src/severity.ts, as theme tokens.
    // (High/Medium use the darker 700 shades so white badge text passes
    //  the 4.5:1 contrast lint.)
    critical: "#dc2626",
    high: "#c2410c",
    medium: "#b45309",
    low: "#2563eb",
    // Tints for dark bands/callouts behind severity-coloured text.
    criticalTint: "#450a0a",
    highTint: "#431407",
    mediumTint: "#451a03",
    lowTint: "#172554",
  },
  fonts: {
    body: "Inter, Arial, sans-serif",
    heading: "Inter, Arial, sans-serif",
    mono: "'JetBrains Mono', Menlo, Consolas, monospace",
  },
  fontSizes: {
    body: 16,
    small: 14,
    tiny: 12,
  },
  lineHeights: {
    body: 1.6,
    heading: 1.25,
  },
  elements: {
    Heading: {
      by: {
        level: {
          1: { fontSize: 28, mobile: { fontSize: 24 } },
          2: { fontSize: 22, mobile: { fontSize: 20 } },
          3: { fontSize: 18, mobile: { fontSize: 17 } },
        },
      },
    },
    Button: {
      borderRadius: 6,
      hover: { backgroundColor: "#d97706" },
    },
  },
  styles: {
    card: {
      backgroundColor: "#131c2e",
      padding: 32,
      gap: 16,
      borderRadius: 8,
    },
    badge: {
      borderRadius: 6,
      padding: 6,
    },
  },
});

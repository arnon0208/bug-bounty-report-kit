/**
 * Severity → everything the four outputs show about it, computed in one place.
 *
 * No output types a score, a payout band, or a badge colour by hand: each
 * design calls `severityInfo(report.severity)` and renders what comes back.
 * Change the program's bands here and every output follows.
 */

export type Severity = "Critical" | "High" | "Medium" | "Low";

export interface SeverityInfo {
  /** "Critical" / "High" / "Medium" / "Low" */
  label: Severity;
  /** e.g. "7.0 – 8.9" — the CVSS-style score range for this severity. */
  scoreRange: string;
  /** The band's midpoint, used where one number is needed. */
  scoreMid: number;
  /** e.g. "$5,000 – $15,000" — the program's payout band for this severity. */
  payoutBand: string;
  /** Payout band as numbers, for any arithmetic an output wants to do. */
  payoutMin: number;
  payoutMax: number;
  /** Badge background (solid severity colour). */
  badgeBg: string;
  /** Badge text colour — always white on the severity colours below. */
  badgeFg: string;
  /** A lighter tint of the severity colour, for bands and callouts. */
  tintBg: string;
  /** One-line triage guidance for the severity. */
  guidance: string;
}

const SEVERITY_TABLE: Record<Severity, SeverityInfo> = {
  Critical: {
    label: "Critical",
    scoreRange: "9.0 – 10.0",
    scoreMid: 9.5,
    payoutBand: "$25,000 – $50,000",
    payoutMin: 25000,
    payoutMax: 50000,
    badgeBg: "#dc2626",
    badgeFg: "#ffffff",
    tintBg: "#450a0a",
    guidance: "Drop everything: confirm, patch, and disclose on an emergency schedule.",
  },
  High: {
    label: "High",
    scoreRange: "7.0 – 8.9",
    scoreMid: 8.0,
    payoutBand: "$5,000 – $15,000",
    payoutMin: 5000,
    payoutMax: 15000,
    badgeBg: "#c2410c",
    badgeFg: "#ffffff",
    tintBg: "#431407",
    guidance: "Reproduce within one business day and schedule the fix in the next release.",
  },
  Medium: {
    label: "Medium",
    scoreRange: "4.0 – 6.9",
    scoreMid: 5.5,
    payoutBand: "$1,000 – $5,000",
    payoutMin: 1000,
    payoutMax: 5000,
    badgeBg: "#b45309",
    badgeFg: "#ffffff",
    tintBg: "#451a03",
    guidance: "Queue behind High findings; fix within the current milestone.",
  },
  Low: {
    label: "Low",
    scoreRange: "0.1 – 3.9",
    scoreMid: 2.0,
    payoutBand: "$100 – $1,000",
    payoutMin: 100,
    payoutMax: 1000,
    badgeBg: "#2563eb",
    badgeFg: "#ffffff",
    tintBg: "#172554",
    guidance: "Track in the backlog; fix with the next hardening pass.",
  },
};

export function severityInfo(severity: Severity): SeverityInfo {
  const info = SEVERITY_TABLE[severity];
  if (!info) throw new Error(`Unknown severity: ${severity}`);
  return info;
}

/** A 0–100 width for a severity bar, derived from the score midpoint. */
export function severityBarWidth(severity: Severity): number {
  return Math.round(severityInfo(severity).scoreMid * 10);
}

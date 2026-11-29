/**
 * The kit's single data source: `data/report.json`.
 *
 * Every design imports from here — never from the JSON directly — so the
 * one fictional report drives the email, the PDF, the advisory page, and
 * the social card. Values that must agree across outputs are computed here:
 *
 * - `sortedTimeline` — the timeline sorted by date (the JSON file stores
 *   the events deliberately out of order; the sort is the code's job).
 * - `daysToFix` — days from submission to the fix merge, computed from dates.
 */

import raw from "../data/report.json" with { type: "json" };

export interface TimelineEvent {
  date: string;
  event: string;
}

export interface ReportData {
  id: string;
  title: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  status: string;
  submittedAt: string;
  asset: string;
  summary: string;
  impact: string;
  remediation: string;
  poc: string[];
  timeline: TimelineEvent[];
  references: string[];
  reporter: { handle: string; name: string };
}

export interface ProgramData {
  name: string;
  url: string;
  contactEmail: string;
  scope: string;
  payoutCurrency: string;
  tagline: string;
}

export interface AdvisoryData {
  id: string;
  publishedAt: string;
  affectedVersions: string;
  fixedVersion: string;
  cveStatus: string;
  credit: string;
}

export const report = raw.report as ReportData;
export const program = raw.program as ProgramData;
export const advisory = raw.advisory as AdvisoryData;

/** Timeline in chronological order — sorted here, never typed sorted. */
export const sortedTimeline: TimelineEvent[] = [...report.timeline].sort(
  (a, b) => a.date.localeCompare(b.date),
);

/** The fix-merge event, found in the timeline by its text — never a typed date. */
const fixEvent = sortedTimeline.find((e) => e.event.startsWith("Fix merged"));

/** Days from report submission to the fix merge (computed from dates). */
export const daysToFix: number = fixEvent
  ? Math.round(
      (new Date(fixEvent.date).getTime() -
        new Date(report.submittedAt).getTime()) /
        (1000 * 60 * 60 * 24),
    )
  : 0;

/** Days from submission to public disclosure (computed from dates). */
export const daysToDisclosure: number = Math.round(
  (new Date(advisory.publishedAt).getTime() -
    new Date(report.submittedAt).getTime()) /
    (1000 * 60 * 60 * 24),
);

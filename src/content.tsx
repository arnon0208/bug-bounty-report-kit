/**
 * Shared content for the Bug Bounty Report Kit.
 *
 * One component library used by every root (Email, Page, Document, Canvas):
 * the same severity badge, the same fact table, the same timeline — so one
 * data file drives every output and nothing is typed twice.
 *
 * Rules these components follow:
 * - Severity display comes from `severityInfo()` — never a typed colour,
 *   score, or payout band.
 * - The timeline is rendered from `sortedTimeline` (sorted in `src/data.ts`).
 * - Only elements every root supports (no Svg — it is not allowed in Email).
 */
import {
  Column,
  Divider,
  Heading,
  Link,
  List,
  ListItem,
  Row,
  Span,
  Table,
  TableCell,
  TableRow,
  Text,
  token,
} from "@hyper-elements/react";
import { brand } from "./brand";
import { advisory, program, report, sortedTimeline } from "./data";
import { severityBarWidth, severityInfo } from "./severity";

const info = severityInfo(report.severity);

/** Severity badge: solid severity colour, white uppercase label, score range. */
export function SeverityBadge() {
  return (
    <Row style={{ gap: 12, alignItems: "center" }}>
      <Column
        style={{
          backgroundColor: info.badgeBg,
          borderRadius: 6,
          padding: [6, 12],
          flex: "none",
          width: 120,
        }}
      >
        <Text
          style={{
            color: info.badgeFg,
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: 2,
            textTransform: "uppercase",
            textAlign: "center",
          }}
        >
          {info.label}
        </Text>
      </Column>
      <Text style={{ color: token("colors.muted"), fontSize: 14 }}>
        Score {info.scoreRange} · Payout {info.payoutBand}
      </Text>
    </Row>
  );
}

/** A thin severity bar: the filled share is computed from the score midpoint. */
export function SeverityBar() {
  const filled = severityBarWidth(report.severity);
  return (
    <Table
      style={{
        cellPadding: [0, 0],
        borderCollapse: "collapse",
      }}
    >
      <TableRow>
        <TableCell
          style={{
            backgroundColor: info.badgeBg,
            width: `${filled}%`,
            padding: 5,
          }}
        >
          {" "}
        </TableCell>
        <TableCell
          style={{
            backgroundColor: token("colors.border"),
            padding: 5,
          }}
        >
          {" "}
        </TableCell>
      </TableRow>
    </Table>
  );
}

/** The report's facts as a table — identical in the email and the PDF. */
export function ReportFacts() {
  return (
    <Table
      style={{
        cellPadding: [8, 0],
        rowBorder: {
          width: 1,
          style: "solid",
          color: token("colors.border"),
        },
      }}
    >
      <TableRow>
        <TableCell>Report</TableCell>
        <TableCell style={{ textAlign: "right" }}>
          <Span style={{ fontWeight: 700 }}>{report.id}</Span>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell>Program</TableCell>
        <TableCell style={{ textAlign: "right" }}>{program.name}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>Asset</TableCell>
        <TableCell style={{ textAlign: "right" }}>{report.asset}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>Submitted</TableCell>
        <TableCell style={{ textAlign: "right" }}>
          {report.submittedAt} by {report.reporter.handle}
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell>Status</TableCell>
        <TableCell style={{ textAlign: "right" }}>{report.status}</TableCell>
      </TableRow>
    </Table>
  );
}

/** The disclosure timeline, in chronological order (sorted in code). */
export function Timeline() {
  return (
    <Table
      style={{
        cellPadding: [8, 0],
        rowBorder: {
          width: 1,
          style: "solid",
          color: token("colors.border"),
        },
      }}
    >
      {sortedTimeline.map((entry) => (
        <TableRow key={entry.date}>
          <TableCell style={{ fontWeight: 700 }}>{entry.date}</TableCell>
          <TableCell>{entry.event}</TableCell>
        </TableRow>
      ))}
    </Table>
  );
}

/** Numbered proof-of-concept steps. */
export function PocSteps() {
  return (
    <List type="number">
      {report.poc.map((step, i) => (
        <ListItem key={i}>{step}</ListItem>
      ))}
    </List>
  );
}

/** The "what happens next" block for the triage email. */
export function NextSteps() {
  return (
    <>
      <Heading level={3}>What happens next</Heading>
      <List type="number">
        <ListItem>
          We reproduce the issue and confirm the severity — {info.guidance}
        </ListItem>
        <ListItem>
          We fix it, verify the fix on staging, and tell you the bounty from
          the {info.label} band ({info.payoutBand} {program.payoutCurrency}).
        </ListItem>
        <ListItem>
          After the fix ships, we publish a public advisory and credit you as{" "}
          {report.reporter.handle}.
        </ListItem>
      </List>
    </>
  );
}

/** Shared footer for the email and the advisory page. */
export function KitFooter() {
  return (
    <>
      <Divider />
      <Text style={{ fontSize: 14, color: token("colors.muted") }}>
        {program.name} — {program.tagline}. Questions? Write to{" "}
        <Link href={`mailto:${program.contactEmail}`}>
          {program.contactEmail}
        </Link>{" "}
        or read the full rules at{" "}
        <Link href={program.url}>{program.url}</Link>.
      </Text>
      <Text style={{ fontSize: 14, color: token("colors.muted") }}>
        Advisory {advisory.id} · {report.id} · This is a fictional example
        report for the Hyper Elements Template Challenge — {program.name} is
        not a real program.
      </Text>
    </>
  );
}

/** Brand header used by the email and the advisory page. */
export function BrandHeader() {
  return (
    <Row style={{ gap: 12, alignItems: "center" }}>
      <Column
        style={{
          backgroundColor: token("colors.primary"),
          borderRadius: 6,
          padding: [8, 12],
          gap: 0,
          flex: "none",
          width: 112,
        }}
      >
        <Text
          style={{
            color: token("colors.primaryForeground"),
            fontWeight: 700,
            fontSize: 14,
            textAlign: "center",
          }}
        >
          {brand.shortName}
        </Text>
      </Column>
      <Text style={{ fontWeight: 700, fontSize: 16 }}>
        {brand.name} · Security
      </Text>
    </Row>
  );
}

/**
 * Vulnerability report — the full PDF for the program's security team.
 *
 * Cover page (badge, title, facts, summary) plus a second page with the
 * reproduction steps, impact, remediation, timeline, and references. Page
 * numbers come from <PageNumber /> in the footer — computed by the
 * renderer, never typed. Renders to PDF with `npm run render`.
 */
import {
  Column,
  Document,
  Heading,
  Link,
  PageBreak,
  PageFooter,
  PageHeader,
  PageNumber,
  Row,
  Span,
  Text,
  token,
} from "@hyper-elements/react";
import { theme } from "../src/brand";
import {
  PocSteps,
  ReportFacts,
  SeverityBadge,
  SeverityBar,
  Timeline,
} from "../src/content";
import { advisory, program, report } from "../src/data";
import { severityInfo } from "../src/severity";

const info = severityInfo(report.severity);

export default function VulnerabilityReport() {
  return (
    <Document
      size="A4"
      margin={[48, 56, 64, 56]}
      title={`Vulnerability report ${report.id} — ${program.name}`}
      lang="en"
      theme={theme}
      style={{
        fontSize: 14,
        lineHeight: 1.6,
        color: token("colors.foreground"),
      }}
    >
      <PageHeader>
        <Row style={{ justifyContent: "space-between", alignItems: "center" }}>
          <Text style={{ fontWeight: 700, fontSize: 14 }}>
            {program.name} · Security
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: token("colors.muted"),
              textAlign: "right",
            }}
          >
            {report.id} · {report.status}
          </Text>
        </Row>
      </PageHeader>
      <PageFooter>
        <Text
          style={{
            fontSize: 14,
            color: token("colors.muted"),
            padding: [8, 0, 0],
            border: {
              top: { width: 1, style: "solid", color: token("colors.border") },
            },
          }}
        >
          {`${report.id} · ${program.name} — confidential · Page `}
          <PageNumber />
          {" of "}
          <PageNumber total={true} />
        </Text>
      </PageFooter>

      <Document.Page style={{ gap: 16 }}>
        <Text style={{ fontSize: 14, color: token("colors.muted") }}>
          Vulnerability report · Submitted {report.submittedAt}
        </Text>
        <SeverityBadge />
        <SeverityBar />
        <Heading level={1}>{report.title}</Heading>
        <Text>{report.summary}</Text>
        <ReportFacts />
        <Heading level={2}>Severity assessment</Heading>
        <Text>
          Rated <Span style={{ fontWeight: 700 }}>{info.label}</Span> (score{" "}
          {info.scoreRange}) under the program&apos;s bands. The payout band
          for this severity is{" "}
          <Span style={{ fontWeight: 700 }}>
            {info.payoutBand} {program.payoutCurrency}
          </Span>
          . {info.guidance}
        </Text>
      </Document.Page>

      <PageBreak />

      <Document.Page style={{ gap: 16 }}>
        <Heading level={2}>Proof of concept</Heading>
        <PocSteps />
        <Heading level={2}>Impact</Heading>
        <Text>{report.impact}</Text>
        <Heading level={2}>Remediation</Heading>
        <Text>{report.remediation}</Text>
        <Heading level={2}>Timeline</Heading>
        <Timeline />
        <Heading level={2}>References</Heading>
        <Text>
          {report.references.join(" — ")} · Advisory {advisory.id}, fixed in{" "}
          {advisory.fixedVersion}. Credit: {advisory.credit}
        </Text>
        <Text style={{ fontSize: 14, color: token("colors.muted") }}>
          This is a fictional example report for the Hyper Elements Template
          Challenge — {program.name} is not a real program. Contact{" "}
          <Link href={`mailto:${program.contactEmail}`}>
            {program.contactEmail}
          </Link>
          .
        </Text>
      </Document.Page>
    </Document>
  );
}

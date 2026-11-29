/**
 * Public advisory page — the sanitised, public version of the same finding.
 *
 * Published after the fix ships (coordinated disclosure). Same data file as
 * the email and the PDF, same severity computation, same timeline — the
 * advisory never retypes a fact. Renders to responsive web HTML with
 * `npm run render`.
 */
import { Column, Heading, Link, List, ListItem, Page, Span, Text, token } from "@hyper-elements/react";
import { theme } from "../src/brand";
import {
  BrandHeader,
  KitFooter,
  PocSteps,
  SeverityBadge,
  SeverityBar,
  Timeline,
} from "../src/content";
import { advisory, daysToDisclosure, daysToFix, program, report } from "../src/data";
import { severityInfo } from "../src/severity";

const info = severityInfo(report.severity);

export default function PublicAdvisory() {
  return (
    <Page
      width={960}
      title={`${advisory.id} — ${report.title} · ${program.name} Security`}
      description={`Security advisory ${advisory.id}: ${report.title}. Severity ${info.label}, fixed in ${advisory.fixedVersion}.`}
      lang="en"
      theme={theme}
      style={{
        backgroundColor: token("colors.background"),
        gap: 16,
      }}
    >
      <Column style={{ apply: ["card"] }}>
        <BrandHeader />
        <Text style={{ fontSize: 14, color: token("colors.muted") }}>
          Security advisory {advisory.id} · Published {advisory.publishedAt} ·{" "}
          {advisory.cveStatus}
        </Text>
        <SeverityBadge />
        <SeverityBar />
        <Heading level={1}>{report.title}</Heading>
        <Text>{report.summary}</Text>
        <Heading level={2}>Impact</Heading>
        <Text>{report.impact}</Text>
        <Heading level={2}>Affected and fixed versions</Heading>
        <Text>
          Affected: <Span style={{ fontWeight: 700 }}>{advisory.affectedVersions}</Span>
          . Fixed in <Span style={{ fontWeight: 700 }}>{advisory.fixedVersion}</Span> —
          upgrade before borrowing against volatile collateral. The fix landed{" "}
          {daysToFix} days after the report, and this advisory followed{" "}
          {daysToDisclosure} days after the report.
        </Text>
        <Heading level={2}>Proof of concept</Heading>
        <Text>
          The reporter&apos;s reproduction, condensed for the public advisory:
        </Text>
        <PocSteps />
        <Heading level={2}>Remediation</Heading>
        <Text>{report.remediation}</Text>
        <Heading level={2}>Timeline</Heading>
        <Timeline />
        <Heading level={2}>References</Heading>
        <List type="bullet">
          {report.references.map((ref, i) => (
            <ListItem key={i}>{ref}</ListItem>
          ))}
        </List>
        <Text style={{ fontSize: 14, color: token("colors.muted") }}>
          {advisory.credit} Read the disclosure rules at{" "}
          <Link href={program.url}>{program.url}</Link>.
        </Text>
        <KitFooter />
      </Column>
    </Page>
  );
}

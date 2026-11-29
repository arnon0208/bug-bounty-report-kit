/**
 * Triage acknowledgement email — the program's reply to the hunter.
 *
 * One data file in (`data/report.json`): the severity badge, score range,
 * and payout band are computed from the severity field by `severityInfo()`,
 * and the "what happens next" steps read the same values — nothing is
 * typed twice. Renders to email HTML + plain text with `npm run render`.
 */
import { Button, Column, Email, Heading, Link, Span, Text, token } from "@hyper-elements/react";
import { theme } from "../src/brand";
import {
  BrandHeader,
  KitFooter,
  NextSteps,
  ReportFacts,
  SeverityBadge,
  SeverityBar,
} from "../src/content";
import { program, report } from "../src/data";
import { severityInfo } from "../src/severity";

const info = severityInfo(report.severity);

export default function TriageEmail() {
  return (
    <Email
      width={600}
      title={`Report ${report.id} received — ${program.name} Security`}
      previewText={`Thanks ${report.reporter.handle} — your ${info.label} report ${report.id} is triaged. Payout band ${info.payoutBand} ${program.payoutCurrency}.`}
      lang="en"
      theme={theme}
      style={{
        backgroundColor: token("colors.background"),
        gap: 16,
      }}
    >
      <Column style={{ apply: ["card"] }}>
        <BrandHeader />
        <Heading level={1}>
          Thanks, {report.reporter.handle} — report received
        </Heading>
        <Text>
          We received your report and a triager has reproduced it. It is
          confirmed <Span style={{ fontWeight: 700 }}>{info.label}</Span> —
          thank you for the clear proof of concept. Here is where it stands:
        </Text>
        <SeverityBadge />
        <SeverityBar />
        <Heading level={2}>{report.title}</Heading>
        <Text>{report.summary}</Text>
        <ReportFacts />
        <NextSteps />
        <Button href={program.url}>Read the program rules</Button>
        <Text style={{ fontSize: 14, color: token("colors.muted") }}>
          This email was sent to the reporter of {report.id}. If you did not
          submit this report, write to{" "}
          <Link href={`mailto:${program.contactEmail}`}>
            {program.contactEmail}
          </Link>
          .
        </Text>
        <KitFooter />
      </Column>
    </Email>
  );
}

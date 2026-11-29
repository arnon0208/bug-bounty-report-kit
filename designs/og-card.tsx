/**
 * OG / social card — the 1200×630 image for sharing the advisory.
 *
 * Same data file, same severity computation, same theme as the other three
 * outputs. The title fits itself to three lines (`fit`); the fonts come
 * from the brand file (`canvasFonts`) because a Canvas draws its text with
 * the fonts it is given. Renders to PNG with `npm run render`.
 */
import { Canvas, Column, Heading, Row, Text, token } from "@hyper-elements/react";
import { canvasFonts, theme } from "../src/brand";
import { advisory, program, report } from "../src/data";
import { severityInfo } from "../src/severity";

const info = severityInfo(report.severity);

export default function OgCard() {
  return (
    <Canvas
      width={1200}
      height={630}
      title={`${advisory.id} — ${report.title}`}
      lang="en"
      theme={theme}
      fonts={canvasFonts}
      style={{
        backgroundColor: token("colors.background"),
        padding: 64,
        gap: 24,
        justifyContent: "space-between",
      }}
    >
      <Row style={{ justifyContent: "space-between", alignItems: "center" }}>
        <Row style={{ gap: 12, alignItems: "center", flex: 1 }}>
          <Column
            style={{
              backgroundColor: token("colors.primary"),
              borderRadius: 6,
              padding: [8, 12],
              gap: 0,
              flex: "none",
            }}
          >
            <Text
              style={{
                color: token("colors.primaryForeground"),
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              Northwind
            </Text>
          </Column>
          <Text style={{ fontWeight: 700, fontSize: 16 }}>
            {program.name} · Security
          </Text>
        </Row>
        <Column
          style={{
            backgroundColor: info.badgeBg,
            borderRadius: 6,
            padding: [8, 16],
            gap: 0,
            flex: "none",
          }}
        >
          <Text
            style={{
              color: info.badgeFg,
              fontWeight: 700,
              fontSize: 16,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            {info.label}
          </Text>
        </Column>
      </Row>
      <Heading
        level={1}
        fit={{ sizes: { min: 36, max: 60, step: 4 }, maxLines: 3 }}
        style={{ lineHeight: 1.15 }}
      >
        {report.title}
      </Heading>
      <Row style={{ justifyContent: "space-between", alignItems: "center" }}>
        <Text style={{ fontSize: 20, color: token("colors.muted") }}>
          Advisory {advisory.id} · Fixed in {advisory.fixedVersion}
        </Text>
        <Text
          style={{
            fontSize: 20,
            color: token("colors.muted"),
            textAlign: "right",
          }}
        >
          Score {info.scoreRange}
        </Text>
      </Row>
    </Canvas>
  );
}

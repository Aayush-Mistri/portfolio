import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { renderToString } from "katex";
import "katex/dist/katex.min.css";
import { figureCaptions, paper, paperMarkdown } from "@/content/a2a-paper";
import styles from "./paper.module.css";

export const metadata: Metadata = {
  title: paper.title,
  description: paper.description,
};

type PaperBlock =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "figure"; number: 1 | 2 | 3 | 4 | 5 }
  | { type: "equation"; tex: string }
  | { type: "table"; caption: string; headers: string[]; rows: string[][] }
  | { type: "algorithm"; lines: string[] }
  | { type: "list"; ordered: boolean; start?: number; items: string[] };

const isSpecialLine = (line: string) =>
  /^#{2,3}\s/.test(line) ||
  /^\[\[FIGURE_\d+\]\]$/.test(line) ||
  line === "$$" ||
  line === "```" ||
  line.startsWith("|") ||
  /^\*\*Table \d+\.\*\*/.test(line) ||
  /^-\s/.test(line) ||
  /^\d+\.\s/.test(line);

function parsePaper(markdown: string): PaperBlock[] {
  const lines = markdown.split(/\r?\n/);
  const blocks: PaperBlock[] = [];
  let pendingTableCaption = "";
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }

    const heading = line.match(/^(#{2,3})\s+(.+)$/);
    if (heading) {
      blocks.push({ type: "heading", level: heading[1].length as 2 | 3, text: heading[2] });
      index += 1;
      continue;
    }

    const figure = line.match(/^\[\[FIGURE_(\d+)\]\]$/);
    if (figure) {
      blocks.push({ type: "figure", number: Number(figure[1]) as 1 | 2 | 3 | 4 | 5 });
      index += 1;
      continue;
    }

    if (line.startsWith("**Table ")) {
      pendingTableCaption = line.replace(/^\*\*(Table \d+\.)\*\*\s*/, "$1 ");
      index += 1;
      continue;
    }

    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        const cells = lines[index].trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(cell => cell.trim());
        if (!cells.every(cell => /^:?-{3,}:?$/.test(cell))) rows.push(cells);
        index += 1;
      }
      const [headers = [], ...bodyRows] = rows;
      blocks.push({ type: "table", caption: pendingTableCaption, headers, rows: bodyRows });
      pendingTableCaption = "";
      continue;
    }

    const sameLineEquation = line.match(/^\$\$(.+)\$\$$/);
    if (sameLineEquation) {
      blocks.push({ type: "equation", tex: sameLineEquation[1].trim() });
      index += 1;
      continue;
    }

    if (line === "$$") {
      const equationLines: string[] = [];
      index += 1;
      while (index < lines.length && lines[index].trim() !== "$$") {
        equationLines.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      blocks.push({ type: "equation", tex: equationLines.join("\n").trim() });
      continue;
    }

    if (line === "```") {
      const codeLines: string[] = [];
      index += 1;
      while (index < lines.length && lines[index].trim() !== "```") {
        codeLines.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      blocks.push({ type: "algorithm", lines: codeLines });
      continue;
    }

    if (/^-\s/.test(line) || /^\d+\.\s/.test(line)) {
      const ordered = /^\d+\.\s/.test(line);
      const firstNumber = ordered ? Number(line.match(/^(\d+)\./)?.[1] ?? 1) : undefined;
      const items: string[] = [];
      while (index < lines.length) {
        const listLine = lines[index].trim();
        const match = ordered ? listLine.match(/^\d+\.\s+(.*)$/) : listLine.match(/^-\s+(.*)$/);
        if (!match) break;
        items.push(match[1]);
        index += 1;
      }
      blocks.push({ type: "list", ordered, start: firstNumber, items });
      continue;
    }

    const paragraph: string[] = [];
    while (index < lines.length) {
      const paragraphLine = lines[index].trim();
      if (!paragraphLine) {
        index += 1;
        break;
      }
      if (paragraph.length && isSpecialLine(paragraphLine)) break;
      paragraph.push(paragraphLine);
      index += 1;
    }
    const text = paragraph.join(" ").replace(/\s+/g, " ").trim();
    if (text) blocks.push({ type: "paragraph", text });
  }

  return blocks;
}

function renderInline(text: string) {
  const pieces = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|https?:\/\/[^\s<>]+)/g);
  return pieces.map((piece, index) => {
    const bold = piece.match(/^\*\*(.+)\*\*$/);
    if (bold) return <strong key={index}>{bold[1]}</strong>;

    const markdownLink = piece.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (markdownLink) {
      return <a key={index} href={markdownLink[2]} target="_blank" rel="noopener">{markdownLink[1]}</a>;
    }

    const rawUrl = piece.match(/^(https?:\/\/\S+?)([.,;:]*)$/);
    if (rawUrl) {
      return (
        <span key={index}>
          <a href={rawUrl[1]} target="_blank" rel="noopener">{rawUrl[1]}</a>{rawUrl[2]}
        </span>
      );
    }

    return piece;
  });
}

const paperBlocks = parsePaper(paperMarkdown);

function PaperFigure({ number }: { number: 1 | 2 | 3 | 4 | 5 }) {
  const titleId = `paper-figure-${number}-title`;
  let graphic;

  if (number === 1) {
    graphic = (
      <svg viewBox="0 0 1000 540" className={styles.figureSvg} role="img" aria-labelledby={titleId}>
        <title id={titleId}>A2A-PaySim software overview</title>
        <text x="500" y="48" textAnchor="middle" className={styles.svgTitle}>A2A-PaySim | Software overview</text>
        {[
          { x: 32, y: 82, title: "1. Readiness", lines: ["Merchant types", "Payment amounts"] },
          { x: 365, y: 82, title: "2. Forecast", lines: ["UPI growth", "Estimated load"] },
          { x: 698, y: 82, title: "3. Risk", lines: ["Enter payment details", "Allow / review / block"] },
          { x: 198, y: 312, title: "4. Routing", lines: ["Compare routes", "Change inputs"] },
          { x: 531, y: 312, title: "5. Export", lines: ["Batch scoring", "CSV output"] },
        ].map(box => (
          <g key={box.title}>
            <rect x={box.x} y={box.y} width="270" height="145" rx="18" className={styles.svgBox} />
            <text x={box.x + 135} y={box.y + 42} textAnchor="middle" className={styles.svgHeading}>{box.title}</text>
            <text x={box.x + 135} y={box.y + 83} textAnchor="middle" className={styles.svgText}>{box.lines[0]}</text>
            <text x={box.x + 135} y={box.y + 115} textAnchor="middle" className={styles.svgText}>{box.lines[1]}</text>
          </g>
        ))}
      </svg>
    );
  } else if (number === 2) {
    graphic = (
      <svg viewBox="0 0 1000 970" className={styles.figureSvg} role="img" aria-labelledby={titleId}>
        <title id={titleId}>Proposed four-layer agent payment flow</title>
        <defs>
          <marker id="paper-arrow" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
            <path d="M0,0 L10,4 L0,8 z" className={styles.svgArrowHead} />
          </marker>
        </defs>
        <g className={styles.svgFlow}>
          <rect x="310" y="28" width="380" height="76" rx="12" className={styles.svgBox} />
          <text x="500" y="76" textAnchor="middle" className={styles.svgHeading}>Agent payment request</text>
          <line x1="500" y1="104" x2="500" y2="136" markerEnd="url(#paper-arrow)" />

          <rect x="250" y="142" width="500" height="120" rx="12" className={styles.svgBox} />
          <text x="500" y="187" textAnchor="middle" className={styles.svgHeading}>1. Identity and intent</text>
          <text x="500" y="225" textAnchor="middle" className={styles.svgText}>Principal · agent ID · signed mandate · expiry</text>
          <line x1="500" y1="262" x2="500" y2="294" markerEnd="url(#paper-arrow)" />

          <rect x="250" y="300" width="500" height="142" rx="12" className={styles.svgBox} />
          <text x="500" y="350" textAnchor="middle" className={styles.svgHeading}>2. Policy and stateful risk checks</text>
          <text x="500" y="395" textAnchor="middle" className={styles.svgText}>Scope · monthly budget · velocity · revocation</text>
          <line x1="500" y1="442" x2="500" y2="470" markerEnd="url(#paper-arrow)" />

          <polygon points="500,476 605,536 500,596 395,536" className={styles.svgDiamond} />
          <text x="500" y="544" textAnchor="middle" className={styles.svgHeading}>Permitted?</text>
          <line x1="605" y1="536" x2="700" y2="536" markerEnd="url(#paper-arrow)" />
          <text x="652" y="520" textAnchor="middle" className={styles.svgSmall}>No</text>
          <rect x="710" y="480" width="255" height="112" rx="12" className={styles.svgBox} />
          <text x="837" y="524" textAnchor="middle" className={styles.svgHeading}>Step-up / block</text>
          <text x="837" y="558" textAnchor="middle" className={styles.svgText}>No automatic debit</text>

          <line x1="500" y1="596" x2="500" y2="642" markerEnd="url(#paper-arrow)" />
          <text x="522" y="624" className={styles.svgSmall}>Yes</text>
          <rect x="250" y="650" width="500" height="128" rx="12" className={styles.svgBox} />
          <text x="500" y="698" textAnchor="middle" className={styles.svgHeading}>3. Adaptive rail and PSP selection</text>
          <text x="500" y="740" textAnchor="middle" className={styles.svgText}>Domestic UPI path / eligible external rail / safe retry</text>

          <line x1="500" y1="778" x2="500" y2="822" markerEnd="url(#paper-arrow)" />
          <rect x="250" y="830" width="500" height="112" rx="12" className={styles.svgBox} />
          <text x="500" y="875" textAnchor="middle" className={styles.svgHeading}>4. Settlement evidence and reconciliation</text>
          <text x="500" y="913" textAnchor="middle" className={styles.svgText}>Receipt · ledger update · dispute trail</text>
        </g>
      </svg>
    );
  } else if (number === 3 || number === 5) {
    const isLoad = number === 3;
    const width = 960;
    const top = 92;
    const bottom = 426;
    const plotHeight = bottom - top;
    const max = isLoad ? 60000 : 100;
    const values = isLoad ? [34863, 43578, 52294] : [99.46, 94.73, 55.77];
    const labels = isLoad ? ["Baseline", "+25% A2A", "+50% A2A"] : ["2.08", "8.33", "27.78"];
    const sublabels = isLoad ? ["", "", ""] : ["(10,000 agents)", "(2,500 agents)", "(750 agents)"];
    const colors = ["#d4d4d4", "#999999", "#555555"];
    const bars = [
      { x: 230, value: values[0], label: labels[0], sublabel: sublabels[0] },
      { x: 450, value: values[1], label: labels[1], sublabel: sublabels[1] },
      { x: 670, value: values[2], label: labels[2], sublabel: sublabels[2] },
    ];
    graphic = (
      <svg viewBox={`0 0 ${width} 560`} className={styles.figureSvg} role="img" aria-labelledby={titleId}>
        <title id={titleId}>{isLoad ? "Estimated peak TPS under additional agent traffic" : "Automatic payment eligibility by agent activity"}</title>
        {[0, 20, 40, 60, 80, 100].map(tick => {
          if (isLoad && tick > 60) return null;
          const value = isLoad ? tick * 1000 : tick;
          const y = bottom - (value / max) * plotHeight;
          return (
            <g key={tick}>
              <line x1="145" y1={y} x2="890" y2={y} className={styles.chartGrid} />
              <text x="128" y={y + 7} textAnchor="end" className={styles.chartLabel}>{isLoad ? value.toLocaleString("en-US") : tick}</text>
            </g>
          );
        })}
        <line x1="145" y1={top} x2="145" y2={bottom} className={styles.chartAxis} />
        <line x1="145" y1={bottom} x2="890" y2={bottom} className={styles.chartAxis} />
        <text transform="translate(38 270) rotate(-90)" textAnchor="middle" className={styles.chartAxisTitle}>
          {isLoad ? "Estimated peak TPS" : "Eligibility (%)"}
        </text>
        {bars.map((bar, i) => {
          const barHeight = (bar.value / max) * plotHeight;
          const y = bottom - barHeight;
          return (
            <g key={bar.label}>
              <rect x={bar.x} y={y} width="128" height={barHeight} fill={colors[i]} />
              <text x={bar.x + 64} y={y - 12} textAnchor="middle" className={styles.chartValue}>
                {isLoad ? Number(bar.value).toLocaleString("en-US") : `${Number(bar.value).toFixed(2)}%`}
              </text>
              <text x={bar.x + 64} y="458" textAnchor="middle" className={styles.chartLabel}>{bar.label}</text>
              {!isLoad && <text x={bar.x + 64} y="484" textAnchor="middle" className={styles.chartSmall}>{bar.sublabel}</text>}
            </g>
          );
        })}
        {isLoad ? (
          <text x="520" y="520" textAnchor="middle" className={styles.chartAxisTitle}>Additional agent traffic</text>
        ) : (
          <text x="520" y="532" textAnchor="middle" className={styles.chartAxisTitle}>Transactions per agent-month</text>
        )}
      </svg>
    );
  } else {
    const max = 100;
    const plotX = 270;
    const plotWidth = 540;
    const values = [63.06, 99.28, 99.84];
    const labels = ["INR 1,000", "INR 10,000", "INR 15,000"];
    graphic = (
      <svg viewBox="0 0 960 500" className={styles.figureSvg} role="img" aria-labelledby={titleId}>
        <title id={titleId}>Share of transactions within selected amount limits</title>
        {[0, 20, 40, 60, 80, 100].map(tick => {
          const x = plotX + (tick / max) * plotWidth;
          return (
            <g key={tick}>
              <line x1={x} y1="86" x2={x} y2="396" className={styles.chartGrid} />
              <text x={x} y="421" textAnchor="middle" className={styles.chartLabel}>{tick}</text>
            </g>
          );
        })}
        {values.map((value, index) => {
          const y = 125 + index * 96;
          const width = (value / max) * plotWidth;
          return (
            <g key={labels[index]}>
              <text x="248" y={y + 34} textAnchor="end" className={styles.chartLabel}>{labels[index]}</text>
              <rect x={plotX} y={y} width={width} height="52" fill={["#d4d4d4", "#999999", "#555555"][index]} />
              <text x={plotX + width + 12} y={y + 34} className={styles.chartValue}>{value.toFixed(2)}%</text>
            </g>
          );
        })}
        <line x1={plotX} y1="86" x2={plotX} y2="396" className={styles.chartAxis} />
        <line x1={plotX} y1="396" x2={plotX + plotWidth} y2="396" className={styles.chartAxis} />
        <text x="540" y="472" textAnchor="middle" className={styles.chartAxisTitle}>Share of transaction records (%)</text>
      </svg>
    );
  }

  const caption = figureCaptions[String(number) as keyof typeof figureCaptions];
  return (
    <figure className={styles.figure}>
      <div className={styles.figureCanvas}>{graphic}</div>
      <figcaption>{renderInline(caption)}</figcaption>
    </figure>
  );
}

function renderEquation(tex: string) {
  const html = renderToString(tex, { displayMode: true, output: "htmlAndMathml", throwOnError: false });
  return <div className={styles.equation} dangerouslySetInnerHTML={{ __html: html }} />;
}

function renderAlgorithm(lines: string[]) {
  const [title, input, output, ...stepLines] = lines;
  const steps = stepLines.filter(line => /^\d+\.\s/.test(line));
  return (
    <section className={styles.algorithm} aria-label="Algorithm 1">
      <p className={styles.algorithmTitle}>{title}</p>
      <p><strong>Input:</strong>{input.replace(/^Input:/, "")}</p>
      <p><strong>Output:</strong>{output.replace(/^Output:/, "")}</p>
      <ol>
        {steps.map((step, index) => (
          <li key={index}>{renderInline(step.replace(/^\d+\.\s+/, ""))}</li>
        ))}
      </ol>
    </section>
  );
}

export default function A2APaperPage() {
  return (
    <main className={styles.main}>
      <article className={styles.article}>
        <Link className={styles.backLink} href="/#writing">
          <ArrowLeft size={16} aria-hidden="true" /> Back to writing
        </Link>

        <header className={styles.header}>
          <p className={styles.eyebrow}>RESEARCH PAPER</p>
          <h1>{paper.title}</h1>
          <p className={styles.authors}>{paper.authors.join(" · ")}</p>
          <p className={styles.affiliation}>{paper.affiliation}</p>
          <p className={styles.contact}>
            <a href={`mailto:${paper.contact}`}>{paper.contact}</a>
            <span aria-hidden="true"> · </span>
            <a href={`mailto:${paper.additionalContact}`}>{paper.additionalContact}</a>
          </p>
          <div className={styles.orcids}>
            {paper.orcids.map(author => (
              <a key={author.id} href={`https://orcid.org/${author.id}`} target="_blank" rel="noopener">
                {author.name} · ORCID {author.id}
              </a>
            ))}
          </div>
          <div className={styles.linksRow}>
            <a className={styles.appLink} href={paper.appUrl} target="_blank" rel="noopener">
              Live app <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={paper.githubUrl} target="_blank" rel="noopener">
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={paper.pdfUrl} target="_blank" rel="noopener">
              Download PDF <Download size={15} aria-hidden="true" />
            </a>
          </div>
          <time className={styles.date} dateTime={paper.date}>{paper.dateLabel}</time>
        </header>

        <section className={styles.body} aria-label="Research paper">
          {paperBlocks.map((block, index) => {
            if (block.type === "heading") {
              return block.level === 2 ? <h2 key={index}>{block.text}</h2> : <h3 key={index}>{block.text}</h3>;
            }
            if (block.type === "figure") return <PaperFigure key={index} number={block.number} />;
            if (block.type === "equation") return <div key={index}>{renderEquation(block.tex)}</div>;
            if (block.type === "algorithm") return <div key={index}>{renderAlgorithm(block.lines)}</div>;
            if (block.type === "list") {
              return block.ordered ? (
                <ol key={index} className={styles.references} start={block.start}>
                  {block.items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item)}</li>)}
                </ol>
              ) : (
                <ul key={index} className={styles.sourceLinks}>
                  {block.items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item)}</li>)}
                </ul>
              );
            }
            if (block.type === "table") {
              return (
                <div className={styles.tableScroll} key={index} tabIndex={0} role="region" aria-label={block.caption}>
                  <table>
                    <caption>{renderInline(block.caption)}</caption>
                    <thead><tr>{block.headers.map((header, cellIndex) => <th key={cellIndex} scope="col">{header}</th>)}</tr></thead>
                    <tbody>
                      {block.rows.map((row, rowIndex) => (
                        <tr className={row[0] === "Hybrid router" ? styles.highlightRow : undefined} key={rowIndex}>
                          {row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            return <p key={index}>{renderInline(block.text)}</p>;
          })}
        </section>
      </article>
    </main>
  );
}

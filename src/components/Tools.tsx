import type { CSSProperties } from "react";
import { NEW_TAB_LABEL, TOOLS, type ToolItem } from "../data/portfolio";
import { ExternalArrowIcon, ToolMark } from "./icons";

const TOOLS_HEADING_ID = "tools-heading";
const TOOLS_TITLE = "Tools";

export function Tools() {
  return (
    <section className="tools-section" aria-labelledby={TOOLS_HEADING_ID}>
      <h2 id={TOOLS_HEADING_ID} className="section-title">
        {TOOLS_TITLE}
      </h2>
      <ul className="tools-grid" role="list">
        {TOOLS.map((tool) => (
          <li key={tool.id}>
            <ToolLink tool={tool} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function ToolLink({ tool }: { tool: ToolItem }) {
  const style = { "--mark": tool.mark } as CSSProperties;
  return (
    <a
      className="tool-link glass"
      href={tool.href}
      style={style}
      target="_blank"
      rel="noopener noreferrer"
    >
      <ToolMark id={tool.id} />
      <span className="tool-copy">
        <span className="tool-label">{tool.label}</span>
        <span className="tool-line">{tool.line}</span>
      </span>
      <ExternalArrowIcon />
      <span className="visually-hidden"> ({NEW_TAB_LABEL})</span>
    </a>
  );
}

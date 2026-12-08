import type { ComponentType, SVGProps } from "react";
import ArrowUpRight from "lucide-react/icons/arrow-up-right";
import Atom from "lucide-react/icons/atom";
import Bot from "lucide-react/icons/bot";
import Braces from "lucide-react/icons/braces";
import Cloud from "lucide-react/icons/cloud";
import CloudCog from "lucide-react/icons/cloud-cog";
import Code from "lucide-react/icons/code";
import Container from "lucide-react/icons/container";
import Database from "lucide-react/icons/database";
import FileCode from "lucide-react/icons/file-code";
import FileJson from "lucide-react/icons/file-json";
import FileStack from "lucide-react/icons/file-stack";
import Hexagon from "lucide-react/icons/hexagon";
import Leaf from "lucide-react/icons/leaf";
import Mail from "lucide-react/icons/mail";
import Server from "lucide-react/icons/server";
import Sparkles from "lucide-react/icons/sparkles";
import Terminal from "lucide-react/icons/terminal";
import Workflow from "lucide-react/icons/workflow";
import type { TechId, ToolId } from "../data/portfolio";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const MARKS: Record<TechId, IconComponent> = {
  "ai-llm": Sparkles,
  "ai-agents": Bot,
  typescript: FileCode,
  python: Code,
  dotnet: Braces,
  react: Atom,
  nodejs: Server,
  postgresql: Database,
  "sql-server": Database,
  mongodb: Leaf,
  azure: Cloud,
  aws: CloudCog,
  docker: Container,
  k8: Hexagon,
  cicd: Workflow,
};

const TOOL_MARKS: Record<ToolId, IconComponent> = {
  "json-to-anything": FileJson,
  "pdf-online": FileStack,
  "agent-skills": Terminal,
};

export function TechMark({ id }: { id: TechId }) {
  return <MarkIcon icon={MARKS[id]} />;
}

export function ToolMark({ id }: { id: ToolId }) {
  return <MarkIcon icon={TOOL_MARKS[id]} />;
}

function MarkIcon({ icon }: { icon: IconComponent | undefined }) {
  if (!icon) return null;
  const Icon = icon;
  return <Icon className="icon" aria-hidden="true" />;
}

export function EmailIcon() {
  return <Mail className="icon" aria-hidden="true" />;
}

export function ExternalArrowIcon() {
  return <ArrowUpRight className="icon tool-arrow" aria-hidden="true" />;
}

export function GitHubIcon() {
  return (
    <svg className="icon" viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.7 7.7 0 0 1 8 4.77c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  );
}

export function LinkedInIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.05c.53-1 1.84-2.1 3.79-2.1 4.05 0 4.8 2.67 4.8 6.1V24h-4v-7.7c0-1.84-.03-4.2-2.56-4.2-2.56 0-2.95 2-2.95 4.06V24h-4V8.5z"
      />
    </svg>
  );
}

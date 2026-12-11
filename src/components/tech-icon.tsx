import type { IconType } from "react-icons";
import { FaAws, FaSlack } from "react-icons/fa";
import {
  SiAnthropic,
  SiCaddy,
  SiClaude,
  SiClickup,
  SiCursor,
  SiDatadog,
  SiDocker,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGithubactions,
  SiGitlab,
  SiGooglegemini,
  SiGrafana,
  SiHtml5,
  SiJavascript,
  SiMariadb,
  SiModelcontextprotocol,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpentelemetry,
  SiPino,
  SiPix,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiReactquery,
  SiRedis,
  SiResend,
  SiSentry,
  SiStyledcomponents,
  SiTailwindcss,
  SiTypeorm,
  SiTypescript,
  SiVercel,
  SiVitest,
  SiWhatsapp,
  SiWordpress,
} from "react-icons/si";
import { DatabaseIcon, WebhookIcon, WorkflowIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Brand icon per skill name; lucide fallbacks for non-brand concepts. */
const TECH_ICONS: Record<string, IconType | typeof DatabaseIcon> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  TailwindCSS: SiTailwindcss,
  "React Query": SiReactquery,
  "Styled Components": SiStyledcomponents,
  "HTML5 / CSS3": SiHtml5,
  "Node.js": SiNodedotjs,
  "REST APIs": WebhookIcon,
  NestJS: SiNestjs,
  Prisma: SiPrisma,
  TypeORM: SiTypeorm,
  SQL: DatabaseIcon,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  MariaDB: SiMariadb,
  Docker: SiDocker,
  AWS: FaAws,
  "CI/CD": WorkflowIcon,
  Vercel: SiVercel,
  Datadog: SiDatadog,
  Grafana: SiGrafana,
  Loki: SiGrafana,
  Sentry: SiSentry,
  Pino: SiPino,
  "Testes automatizados": SiVitest,
  "Automated testing": SiVitest,
  "Git / GitHub": SiGit,
  Figma: SiFigma,
  "Insomnia / Postman": SiPostman,
  WordPress: SiWordpress,
  "Claude Code": SiClaude,
  Cursor: SiCursor,
  "Gemini API": SiGooglegemini,
  ClickUp: SiClickup,
  Slack: FaSlack,
  "Redis / BullMQ": SiRedis,
  "GitHub Actions": SiGithubactions,
  Caddy: SiCaddy,
  OpenTelemetry: SiOpentelemetry,
  "Claude API": SiAnthropic,
  MCP: SiModelcontextprotocol,
  "WhatsApp (Evolution API)": SiWhatsapp,
  Webhooks: WebhookIcon,
  "Pix (BR Code)": SiPix,
  "Firebase Storage": SiFirebase,
  Resend: SiResend,
  GitLab: SiGitlab,
};

type TechIconProps = {
  name: string;
  className?: string;
};

export function TechIcon({ name, className }: TechIconProps) {
  const Icon = TECH_ICONS[name];
  if (!Icon) {
    return null;
  }
  return <Icon aria-hidden className={cn("size-3.5 shrink-0", className)} />;
}

import { translateUiText, type UiLanguage } from "./i18n";

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function initials(name: string): string {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("") || "L";
}

export function firstName(name?: string | null): string {
  return name?.trim().split(/\s+/)[0] || "there";
}

export function dateLabel(value: string): string {
  return new Intl.DateTimeFormat(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function timeGreeting(timeZone?: string | null): string {
  let hour = new Date().getHours();
  if (timeZone) {
    try {
      hour = Number(new Intl.DateTimeFormat("en", {
        hour: "2-digit",
        hourCycle: "h23",
        timeZone,
      }).format(new Date()));
    } catch {
      // Use the device's local time if the saved time zone is invalid.
    }
  }
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  if (hour >= 17 && hour < 21) return "Good evening";
  return "Good night";
}

export function lecturerGreeting(profile: {
  full_name?: string | null;
  preferred_name?: string | null;
  greeting_title?: string | null;
  academic_rank?: string | null;
  time_zone?: string | null;
} | null, language: UiLanguage = "en"): string {
  const name = profile?.preferred_name?.trim()
    || profile?.full_name?.trim()
    || "there";
  const selectedTitle = profile?.greeting_title?.trim();
  const rank = profile?.academic_rank?.trim().toLowerCase() || "";
  const abbreviateTitle = (value: string): string => {
    const normalised = value.trim().replace(/\s+/g, " ").toLowerCase();
    if (normalised === "associate professor" || normalised === "assoc. professor" || normalised === "assoc professor") return "Assoc. Prof.";
    if (normalised === "assistant professor" || normalised === "asst. professor" || normalised === "asst professor") return "Asst. Prof.";
    if (normalised === "professor") return "Prof.";
    return value.trim();
  };
  const rankTitle = rank === "professor" ? "Prof."
    : rank === "associate professor" ? "Assoc. Prof."
    : rank === "assistant professor" ? "Asst. Prof."
    : "";
  const title = selectedTitle ? abbreviateTitle(selectedTitle) : rankTitle;
  return `${translateUiText(timeGreeting(profile?.time_zone), language)}, ${title ? title + " " : ""}${name}`;
}

function splitMarkdownTableRow(line: string): string[] {
  let source = line.trim();
  if (source.startsWith("|")) source = source.slice(1);
  if (source.endsWith("|")) source = source.slice(0, -1);

  const cells: string[] = [];
  let cell = "";
  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    if (character === "\\" && source[index + 1] === "|") {
      cell += "|";
      index += 1;
    } else if (character === "|") {
      cells.push(cell.trim());
      cell = "";
    } else {
      cell += character;
    }
  }
  cells.push(cell.trim());
  return cells;
}

function isMarkdownTableSeparator(line: string): boolean {
  if (!line.includes("|")) return false;
  const cells = splitMarkdownTableRow(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell.replace(/\s/g, "")));
}

function renderInlineMarkdown(value: string): string {
  let text = escapeHtml(value);
  text = text.replace(/`([^`]+)`/g, "<code>$1</code>");
  text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  text = text.replace(/~~(.+?)~~/g, "<del>$1</del>");
  return text;
}

export function markdownToHtml(markdown: string): string {
  // All source text is escaped before formatting. Generated HTML is limited to
  // these known tags so documents cannot inject arbitrary markup or scripts.
  const lines = String(markdown ?? "").replace(/\r\n?/g, "\n").split("\n");
  const output: string[] = [];
  let paragraph: string[] = [];
  let listItems: string[] = [];
  let listTag: "ul" | "ol" | null = null;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    output.push(`<p>${paragraph.map(renderInlineMarkdown).join("<br>")}</p>`);
    paragraph = [];
  };

  const flushList = () => {
    if (!listTag || !listItems.length) {
      listTag = null;
      listItems = [];
      return;
    }
    output.push(`<${listTag}>${listItems.map((item) => `<li>${renderInlineMarkdown(item)}</li>`).join("")}</${listTag}>`);
    listTag = null;
    listItems = [];
  };

  const flushBlocks = () => {
    flushParagraph();
    flushList();
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!line.trim()) {
      flushBlocks();
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.+?)\s*#*$/);
    if (heading) {
      flushBlocks();
      const level = heading[1].length;
      output.push(`<h${level}>${renderInlineMarkdown(heading[2])}</h${level}>`);
      continue;
    }

    if (line.includes("|") && index + 1 < lines.length && isMarkdownTableSeparator(lines[index + 1])) {
      flushBlocks();
      const headings = splitMarkdownTableRow(line);
      const separators = splitMarkdownTableRow(lines[index + 1]);
      const columnCount = headings.length;
      const alignments = headings.map((_, column) => {
        const separator = (separators[column] || "---").replace(/\s/g, "");
        if (separator.startsWith(":") && separator.endsWith(":")) return "center";
        if (separator.endsWith(":")) return "right";
        return "left";
      });
      const headerHtml = headings.map((cell, column) =>
        `<th scope="col" class="table-align-${alignments[column]}">${renderInlineMarkdown(cell)}</th>`
      ).join("");
      const rows: string[][] = [];
      index += 2;

      while (index < lines.length && lines[index].trim() && lines[index].includes("|")) {
        const cells = splitMarkdownTableRow(lines[index]);
        if (cells.length !== columnCount) break;
        rows.push(cells);
        index += 1;
      }

      const bodyHtml = rows.map((cells) => {
        const cellsHtml = headings.map((_, column) =>
          `<td class="table-align-${alignments[column]}">${renderInlineMarkdown(cells[column] || "")}</td>`
        ).join("");
        return `<tr>${cellsHtml}</tr>`;
      }).join("");

      output.push(
        `<div class="markdown-table-wrap" role="region" aria-label="Scrollable data table" tabindex="0"><table class="markdown-table"><thead><tr>${headerHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`
      );
      index -= 1;
      continue;
    }

    const unordered = line.match(/^\s*[-*+]\s+(.+)$/);
    const ordered = line.match(/^\s*\d+[.)]\s+(.+)$/);
    if (unordered || ordered) {
      flushParagraph();
      const nextTag = unordered ? "ul" : "ol";
      if (listTag && listTag !== nextTag) flushList();
      listTag = nextTag;
      listItems.push((unordered || ordered)![1]);
      continue;
    }

    flushList();
    paragraph.push(line);
  }

  flushBlocks();
  return output.join("\n") || "<p></p>";
}
export function downloadText(filename: string, content: string): void {
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename.endsWith(".md") ? filename : filename + ".md";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function friendlyError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  if (/course_limit_reached|plan_limit_reached_courses/i.test(message)) return "You have reached the course limit for your current plan. Review Plans & Usage to see the additional capacity available with Premium.";
  if (/library_document_limit_reached/i.test(message)) return "Your saved library has reached its document limit. Remove a document you no longer need or review Plans & Usage for more capacity.";
  if (/library_storage_limit_reached/i.test(message)) return "Your saved library has reached its storage allowance. Remove older documents or review Plans & Usage for more capacity.";
  if (/active_workflow_limit_reached/i.test(message)) return "You have reached the active workflow limit for your current plan. Complete or pause an existing workflow before starting another.";
  if (/platform_database_capacity_reached/i.test(message)) return "LECTURENEX is temporarily at its saved-work capacity. Please try again later.";
  if (/Invalid login credentials/i.test(message)) return "The email or password is incorrect.";
  if (/Email address not authorized/i.test(message)) return "Supabase's default email sender cannot send to this address yet. For this private test, we can temporarily turn off email confirmation, or configure a custom email sender.";
  if (/Signups not allowed|signup is disabled/i.test(message)) return "New account creation is currently disabled. Turn on Allow new users to sign up in Supabase Authentication settings.";
  if (/User already registered/i.test(message)) return "An account with this email already exists. Choose Sign in, or use Forgot password.";
  if (/Email not confirmed/i.test(message)) return "Please confirm your email using the link we sent you.";
  if (/Failed to fetch|NetworkError/i.test(message)) return "Connection problem. Check your internet and try again.";
  if (/rate limit|429/i.test(message)) return "The academic assistant is busy. Please wait a moment and try again.";
  if (/cors|preflight|failed to fetch|networkerror/i.test(message)) return "LECTURNEX could not establish a secure connection to the academic assistant. Check your connection and try again. If this continues, contact support and mention AI-CONNECTION.";
  if (/functionsfetcherror|edge function.*(failed|unavailable)/i.test(message)) return "The academic assistant is temporarily unavailable. Your information has not been lost. Please try again shortly.";
  if (/(unsupported color function|color-mix|html2canvas|html2pdf|json_validate_failed|groq error|postgrest|pgrst|supabase|sql|postgres|function error|typeerror|referenceerror|syntaxerror|http\s*5\d\d|\b5\d\d\b)/i.test(message)) return "We couldn’t complete that request just now. Your work is safe. Please try again in a moment. If the problem continues, contact LECTURENEX support.";
  return message && message.length <= 220 ? message : "Something went wrong. Your work is safe. Please try again.";
}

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
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function lecturerGreeting(profile: {
  full_name?: string | null;
  preferred_name?: string | null;
  greeting_title?: string | null;
  academic_rank?: string | null;
  time_zone?: string | null;
} | null): string {
  const name = profile?.preferred_name?.trim()
    || profile?.full_name?.trim()
    || "there";
  const selectedTitle = profile?.greeting_title?.trim();
  const rank = profile?.academic_rank?.trim().toLowerCase() || "";
  const rankTitle = rank === "professor" ? "Professor"
    : rank === "associate professor" ? "Associate Professor"
    : "";
  const title = selectedTitle || rankTitle;
  return `${timeGreeting(profile?.time_zone)}, ${title ? title + " " : ""}${name}`;
}

export function markdownToHtml(markdown: string): string {
  // Escape first; this lightweight renderer intentionally does not allow raw HTML.
  let text = escapeHtml(markdown);
  text = text.replace(/^### (.+)$/gm, "<h3>$1</h3>");
  text = text.replace(/^## (.+)$/gm, "<h2>$1</h2>");
  text = text.replace(/^# (.+)$/gm, "<h1>$1</h1>");
  text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\*(.+?)\*/g, "<em>$1</em>");
  text = text.replace(/^- (.+)$/gm, "<li>$1</li>");
  text = text.replace(/(?:<li>.*<\/li>\n?)+/g, (list) => "<ul>" + list + "</ul>");
  text = text.replace(/\n\n/g, "</p><p>");
  text = text.replace(/\n/g, "<br>");
  return "<p>" + text + "</p>";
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
  if (/Invalid login credentials/i.test(message)) return "The email or password is incorrect.";
  if (/Email address not authorized/i.test(message)) return "Supabase's default email sender cannot send to this address yet. For this private test, we can temporarily turn off email confirmation, or configure a custom email sender.";
  if (/Signups not allowed|signup is disabled/i.test(message)) return "New account creation is currently disabled. Turn on Allow new users to sign up in Supabase Authentication settings.";
  if (/User already registered/i.test(message)) return "An account with this email already exists. Choose Sign in, or use Forgot password.";
  if (/Email not confirmed/i.test(message)) return "Please confirm your email using the link we sent you.";
  if (/Failed to fetch|NetworkError/i.test(message)) return "Connection problem. Check your internet and try again.";
  if (/rate limit|429/i.test(message)) return "The academic assistant is busy. Please wait a moment and try again.";
  if (/cors|preflight|failed to fetch|networkerror/i.test(message)) return "LECTURNEX could not establish a secure connection to the academic assistant. Check your connection and try again. If this continues, contact support and mention AI-CONNECTION.";
  if (/functionsfetcherror|edge function.*(failed|unavailable)/i.test(message)) return "The academic assistant is temporarily unavailable. Your information has not been lost. Please try again shortly.";
  return message || "Something went wrong. Please try again.";
}

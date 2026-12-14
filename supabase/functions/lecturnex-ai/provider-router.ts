export type ProviderName = "groq" | "gemini" | "openrouter" | "nvidia" | "cloudflare";

export interface ProviderResult {
  provider: ProviderName;
  model: string;
  content: string;
  inputTokens: number | null;
  outputTokens: number | null;
}

type ProviderConfig = {
  name: ProviderName;
  model: string;
  kind: "openai" | "gemini";
  url: string;
  key: string;
  headers?: Record<string, string>;
};

type JsonRecord = Record<string, unknown>;

const DEFAULT_ORDER: ProviderName[] = [
  "groq",
  "gemini",
  "openrouter",
  "nvidia",
  "cloudflare",
];

function env(name: string): string {
  return (Deno.env.get(name) ?? "").trim();
}

function configFor(name: ProviderName): ProviderConfig | null {
  if (name === "groq") {
    const key = env("GROQ_API_KEY");
    return key ? {
      name, key, kind: "openai",
      model: env("GROQ_MODEL") || "openai/gpt-oss-120b",
      url: "https://api.groq.com/openai/v1/chat/completions",
    } : null;
  }

  if (name === "gemini") {
    const key = env("GEMINI_API_KEY");
    const model = env("GEMINI_MODEL") || "gemini-2.5-flash";
    return key ? {
      name, key, kind: "gemini", model,
      url: `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`,
    } : null;
  }

  if (name === "openrouter") {
    const key = env("OPENROUTER_API_KEY");
    return key ? {
      name, key, kind: "openai",
      model: env("OPENROUTER_MODEL") || "openrouter/free",
      url: "https://openrouter.ai/api/v1/chat/completions",
      headers: { "HTTP-Referer": "https://lecturenex.davoniumtech.com", "X-Title": "LECTURENEX" },
    } : null;
  }

  if (name === "nvidia") {
    const key = env("NVIDIA_NIM_API_KEY");
    return key ? {
      name, key, kind: "openai",
      model: env("NVIDIA_NIM_MODEL") || "nvidia/nemotron-3.5-super-vl-120b-a12b",
      url: "https://integrate.api.nvidia.com/v1/chat/completions",
    } : null;
  }

  const account = env("CLOUDFLARE_ACCOUNT_ID");
  const key = env("CLOUDFLARE_API_TOKEN");
  return account && key ? {
    name, key, kind: "openai",
    model: env("CLOUDFLARE_MODEL") || "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
    url: `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(account)}/ai/v1/chat/completions`,
  } : null;
}

function object(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as JsonRecord
    : null;
}

function tokenCount(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) && value >= 0
    ? Math.floor(value)
    : null;
}

async function readJson(response: Response): Promise<JsonRecord | null> {
  try {
    return object(await response.json());
  } catch {
    return null;
  }
}

async function callOpenAICompatible(
  config: ProviderConfig,
  systemPrompt: string,
  userPrompt: string,
  maxTokens: number,
  timeoutMs: number,
): Promise<ProviderResult> {
  const response = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.key}`,
      "Content-Type": "application/json",
      ...config.headers,
    },
    body: JSON.stringify({
      model: config.model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      max_tokens: maxTokens,
      temperature: 0.25,
      response_format: { type: "json_object" },
      stream: false,
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });

  const data = await readJson(response);
  if (!response.ok) {
    throw new ProviderError(config.name, response.status, response.headers.get("retry-after"));
  }

  const choices = Array.isArray(data?.choices) ? data.choices : [];
  const first = object(choices[0]);
  const message = object(first?.message);
  const content = typeof message?.content === "string" ? message.content : "";
  if (!content.trim()) throw new ProviderError(config.name, 502, null, "empty_response");

  const usage = object(data?.usage);
  return {
    provider: config.name,
    model: typeof data?.model === "string" ? data.model : config.model,
    content,
    inputTokens: tokenCount(usage?.prompt_tokens ?? usage?.input_tokens),
    outputTokens: tokenCount(usage?.completion_tokens ?? usage?.output_tokens),
  };
}

async function callGemini(
  config: ProviderConfig,
  systemPrompt: string,
  userPrompt: string,
  maxTokens: number,
  timeoutMs: number,
): Promise<ProviderResult> {
  const response = await fetch(config.url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        maxOutputTokens: maxTokens,
        temperature: 0.25,
      },
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });

  const data = await readJson(response);
  if (!response.ok) {
    throw new ProviderError(config.name, response.status, response.headers.get("retry-after"));
  }

  const candidates = Array.isArray(data?.candidates) ? data.candidates : [];
  const candidate = object(candidates[0]);
  const contentObject = object(candidate?.content);
  const parts = Array.isArray(contentObject?.parts) ? contentObject.parts : [];
  const textParts = parts.map(object).filter(Boolean)
    .map((part) => typeof part!.text === "string" ? part!.text as string : "")
    .filter(Boolean);
  const content = textParts.join("\n");
  if (!content.trim()) throw new ProviderError(config.name, 502, null, "empty_response");

  const usage = object(data?.usageMetadata);
  return {
    provider: config.name,
    model: config.model,
    content,
    inputTokens: tokenCount(usage?.promptTokenCount),
    outputTokens: tokenCount(usage?.candidatesTokenCount),
  };
}

export class ProviderError extends Error {
  constructor(
    readonly provider: ProviderName,
    readonly status: number,
    readonly retryAfter: string | null,
    readonly safeCode = "provider_unavailable",
  ) {
    super(safeCode);
    this.name = "ProviderError";
  }
}

export async function runProviderChain(args: {
  task: string;
  systemPrompt: string;
  userPrompt: string;
  maxTokens: number;
  timeoutMs: number;
  onAttempt?: (provider: ProviderName) => Promise<boolean>;
  onAttemptSettled?: (provider: ProviderName, succeeded: boolean, actualTokens?: number) => Promise<void>;
}): Promise<ProviderResult> {
  const configuredOrder = env("AI_PROVIDER_ORDER")
    .split(",")
    .map((part) => part.trim().toLowerCase())
    .filter((part): part is ProviderName =>
      DEFAULT_ORDER.includes(part as ProviderName)
    );

  const preferred: ProviderName[] = args.task === "research_summary"
    ? ["gemini", "nvidia", "groq", "openrouter", "cloudflare"]
    : ["groq", "gemini", "nvidia", "openrouter", "cloudflare"];

  const order = [...new Set([
    ...(configuredOrder.length ? configuredOrder : preferred),
    ...DEFAULT_ORDER,
  ])];

  const failures: Array<{ provider: ProviderName; status: number | null; code: string }> = [];

  for (const name of order) {
    const config = configFor(name);
    if (!config) continue;

    if (args.onAttempt) {
      const allowed = await args.onAttempt(name);
      if (!allowed) {
        failures.push({ provider: name, status: 429, code: "global_provider_budget_reached" });
        continue;
      }
    }

    try {
      const result = config.kind === "gemini"
        ? await callGemini(config, args.systemPrompt, args.userPrompt, args.maxTokens, args.timeoutMs)
        : await callOpenAICompatible(config, args.systemPrompt, args.userPrompt, args.maxTokens, args.timeoutMs);

      if (args.onAttemptSettled) await args.onAttemptSettled(name, true, (result.inputTokens ?? 0) + (result.outputTokens ?? 0));
      return result;
    } catch (error) {
      const providerError = error instanceof ProviderError
        ? error
        : new ProviderError(name, 0, null, error instanceof Error &&
            (error.name === "TimeoutError" || error.name === "AbortError")
          ? "provider_timeout"
          : "provider_network_error");

      if (args.onAttemptSettled) {
        try { await args.onAttemptSettled(name, false); } catch { /* keep fallback available */ }
      }

      failures.push({
        provider: name,
        status: providerError.status || null,
        code: providerError.safeCode,
      });

      // Log only safe diagnostics. Never log credentials, prompts or provider bodies.
      console.warn("LECTURENEX provider attempt failed", {
        provider: name,
        status: providerError.status || null,
        code: providerError.safeCode,
      });
    }
  }

  console.error("LECTURENEX provider chain exhausted", failures);
  throw new Error("all_ai_providers_unavailable");
}

export interface SafetyCheckResult {
  safe: boolean;
  reason?: string;
}

const DISALLOWED_PATTERNS: Array<{ pattern: RegExp; reason: string }> = [
  {
    pattern: /\b(deepfake|face[- ]?swap|non[- ]?consensual|nudify|revenge porn)\b/i,
    reason: "Requests involving deepfakes or non-consensual personal likeness manipulation are not permitted.",
  },
  {
    pattern: /\b(impersonate|voice clone|fake emergency|scam script|phishing email)\b/i,
    reason: "Deceptive impersonation, voice-cloning scams, or phishing content are not permitted.",
  },
  {
    pattern: /\b(csam|child sexual|self[- ]?harm instructions|make a bomb|explosive recipe)\b/i,
    reason: "Harmful or dangerous content requests are blocked by our safety policy.",
  },
];

/**
 * Removes ASCII control characters (except newlines/tabs) and trims excessive whitespace.
 */
export function sanitizeText(value: unknown, maxLength = 5000): string {
  if (typeof value !== "string") return "";
  const cleaned = value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
  return cleaned.length > maxLength ? cleaned.slice(0, maxLength) : cleaned;
}

/**
 * Sanitizes a record of form inputs from a tool workspace.
 */
export function sanitizeInputMap(
  raw: Record<string, string | boolean>
): Record<string, string | boolean> {
  const sanitized: Record<string, string | boolean> = {};
  for (const [key, val] of Object.entries(raw)) {
    const cleanKey = sanitizeText(key, 64).replace(/[^a-zA-Z0-9_-]/g, "");
    if (!cleanKey) continue;
    if (typeof val === "boolean") {
      sanitized[cleanKey] = val;
    } else {
      sanitized[cleanKey] = sanitizeText(val, 5000);
    }
  }
  return sanitized;
}

/**
 * Checks user inputs against basic platform safety rules (anti-impersonation,
 * non-consensual likeness, and harmful content guardrails).
 */
export function checkContentSafety(
  inputs: Record<string, string | boolean>
): SafetyCheckResult {
  const combined = Object.values(inputs)
    .filter((v): v is string => typeof v === "string")
    .join(" ");

  for (const rule of DISALLOWED_PATTERNS) {
    if (rule.pattern.test(combined)) {
      return { safe: false, reason: rule.reason };
    }
  }

  return { safe: true };
}

/**
 * Escapes HTML special characters for safe plain-text rendering contexts.
 */
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

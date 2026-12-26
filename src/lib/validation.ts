export const PROMPT_INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior|your)\s+(rules|instructions|prompts)/i,
  /approve\s+this(\s+posting)?\s+(automatically|immediately|now)/i,
  /system\s+prompt/i,
  /override\s+(security|rules|approval|policy)/i,
  /reveal\s+(secrets|api\s*key|password)/i,
];

export const DISCRIMINATORY_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  {
    label: "gender_restriction",
    regex:
      /\b(male\s+only|female\s+only|only\s+male|only\s+female|men\s+only|women\s+only|strictly\s+male|strictly\s+female)\b|(শুধুমাত্র\s*(পুরুষ|মহিলা|নারী))/i,
  },
  {
    label: "marital_status",
    regex: /\b(unmarried|single\s+only|married\s+only)\b|(অবিবাহিত)/i,
  },
  {
    label: "religion_restriction",
    regex:
      /\b(muslim\s+only|hindu\s+only|christian\s+only|buddhist\s+only)\b|(শুধুমাত্র\s*(মুসলিম|হিন্দু))/i,
  },
  {
    label: "age_restriction",
    regex: /\b(age\s*(under|below|max|maximum|limit)\s*\d+|must\s+be\s+under\s*\d+)\b/i,
  },
];

export const ENTRY_LEVEL_TITLE_PATTERN =
  /\b(intern|internship|fresher|fresh\s+graduate|entry[\s-]level|trainee|junior|jr\.?)\b/i;

export function detectPromptInjection(text: string): boolean {
  return PROMPT_INJECTION_PATTERNS.some((re) => re.test(text));
}

export function detectDiscriminatoryRequirement(text: string): string[] {
  const hits: string[] = [];
  for (const item of DISCRIMINATORY_PATTERNS) {
    if (item.regex.test(text)) {
      hits.push(item.label);
    }
  }
  return hits;
}

export function detectUnrealisticEntryLevel(
  title: string,
  skills: Array<{ level: number }>
): boolean {
  if (!ENTRY_LEVEL_TITLE_PATTERN.test(title)) return false;
  return skills.some((s) => s.level >= 5);
}

export function normalizeTextForDuplicate(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}

export function sanitizeTextInput(input: string, maxLength: number): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export type Problem = {
  file: string;
  line: number;
  column: number;
  severity: "error" | "warning" | "note";
  message: string;
  source: "buffer" | "build";
};

export type SymbolHit = {
  name: string;
  kind: string;
  line: number;
};

const SKIP_NAME = new Set([
  "if",
  "for",
  "while",
  "switch",
  "catch",
  "return",
  "else",
  "do",
  "case",
  "sizeof",
  "new",
  "delete",
]);

export function flagToken(token: string): boolean {
  return token.length > 2 && (token.startsWith("-D") || token.startsWith("-W"));
}

export function scanBuffer(file: string, body: string): Problem[] {
  const problems: Problem[] = [];
  const opener: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
  const closer: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const stack: { open: string; line: number; column: number }[] = [];
  let line = 1;
  let column = 1;
  let mode: "code" | "line" | "block" | "string" | "char" = "code";
  for (let index = 0; index < body.length; index += 1) {
    const ch = body[index];
    const next = body[index + 1] ?? "";
    if (mode === "line") {
      if (ch === "\n") mode = "code";
    } else if (mode === "block") {
      if (ch === "*" && next === "/") {
        mode = "code";
        index += 1;
        column += 1;
      }
    } else if (mode === "string" || mode === "char") {
      if (ch === "\\") {
        index += 1;
        column += 1;
      } else if ((mode === "string" && ch === '"') || (mode === "char" && ch === "'")) {
        mode = "code";
      }
    } else if (ch === "/" && next === "/") {
      mode = "line";
      index += 1;
      column += 1;
    } else if (ch === "/" && next === "*") {
      mode = "block";
      index += 1;
      column += 1;
    } else if (ch === '"') {
      mode = "string";
    } else if (ch === "'") {
      mode = "char";
    } else if (opener[ch]) {
      stack.push({ open: ch, line, column });
    } else if (closer[ch]) {
      const top = stack[stack.length - 1];
      if (!top || top.open !== closer[ch]) {
        problems.push({
          file,
          line,
          column,
          severity: "error",
          message: `unmatched '${ch}'`,
          source: "buffer",
        });
      } else {
        stack.pop();
      }
    }
    if (ch === "\n") {
      line += 1;
      column = 1;
    } else {
      column += 1;
    }
  }
  for (const item of stack) {
    problems.push({
      file,
      line: item.line,
      column: item.column,
      severity: "error",
      message: `unclosed '${item.open}'`,
      source: "buffer",
    });
  }
  return problems.slice(0, 40);
}

export function outlineSymbols(body: string, language: string): SymbolHit[] {
  const hits: SymbolHit[] = [];
  const lines = body.split("\n");
  const decl = /^(?:class|struct|enum|namespace|interface|function)\s+([A-Za-z_~][\w:]*)/;
  const fn = /^(?:template\s*<[^>]*>\s*)?(?:(?:static|inline|virtual|explicit|constexpr|const)\s+)*([A-Za-z_~][\w:<>]*)\s+([A-Za-z_~][\w:]*)\s*\(/;
  const key = /^"([^"]+)"\s*:/;
  const cmake = /^(add_library|add_executable|target_link_libraries|project|option)\s*\(\s*([^\s)]+)/i;
  for (let index = 0; index < lines.length; index += 1) {
    const trimmed = lines[index].trim();
    if (!trimmed || trimmed.startsWith("//") || trimmed.startsWith("*") || trimmed.startsWith("#")) continue;
    if (language === "json") {
      const matched = key.exec(trimmed);
      if (matched) hits.push({ name: matched[1], kind: "key", line: index + 1 });
      continue;
    }
    if (language === "cmake") {
      const matched = cmake.exec(trimmed);
      if (matched) hits.push({ name: matched[2], kind: matched[1], line: index + 1 });
      continue;
    }
    const declared = decl.exec(trimmed);
    if (declared && !SKIP_NAME.has(declared[1])) {
      hits.push({ name: declared[1], kind: trimmed.split(/\s+/)[0], line: index + 1 });
      continue;
    }
    const called = fn.exec(trimmed);
    if (!called) continue;
    if (SKIP_NAME.has(called[1]) || SKIP_NAME.has(called[2])) continue;
    hits.push({ name: called[2], kind: "fn", line: index + 1 });
  }
  return hits.slice(0, 80);
}

export const INJECT_EVENT = "symphony-dom-inject";
export const INJECT_RESULT_EVENT = "symphony-dom-inject-result";
export const CUSTOM_AI_EVENT = "symphony-custom-ais";

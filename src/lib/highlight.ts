export type TokenKind = "plain" | "keyword" | "type" | "string" | "comment" | "number" | "preproc";

export type Token = { text: string; kind: TokenKind };

export const TOKEN_CLASS: Record<TokenKind, string> = {
  plain: "text-fg",
  keyword: "text-violet",
  type: "text-cyan",
  string: "text-ok",
  comment: "text-subtle",
  number: "text-warn",
  preproc: "text-violet",
};

const CPP_KEYWORDS = new Set(
  `alignas alignof and and_eq asm auto bitand bitor break case catch class compl concept const consteval constexpr
  constinit const_cast continue co_await co_return co_yield decltype default delete do dynamic_cast else enum explicit
  export extern false for friend goto if inline mutable namespace new noexcept not not_eq nullptr operator or or_eq
  private protected public register reinterpret_cast requires return sizeof static static_assert static_cast struct
  switch template this thread_local throw true try typedef typeid typename union using virtual volatile while xor
  xor_eq override final`.split(/\s+/),
);

const CPP_TYPES = new Set(
  "bool char char8_t char16_t char32_t double float int long short signed unsigned void wchar_t size_t int32_t int64_t uint32_t uint64_t QString QWidget".split(
    " ",
  ),
);

const CMAKE_KEYWORDS = new Set(
  `cmake_minimum_required project set if else elseif endif foreach endforeach while endwhile function endfunction
  macro endmacro option find_package add_compile_options add_compile_definitions target_link_libraries
  target_include_directories target_compile_definitions add_custom_command install include message return
  qt_add_executable qt_standard_project_setup check_ipo_supported`.split(/\s+/),
);

const JS_KEYWORDS = new Set(
  `break case catch class const continue debugger default delete do else export extends false finally for function if
  import in instanceof let new null return static super switch this throw true try typeof undefined var void while
  yield of async await`.split(/\s+/),
);

const JSON_KEYWORDS = new Set(["true", "false", "null"]);

function wordsFor(language: string): { keywords: Set<string>; types: Set<string> } {
  if (language === "cpp") return { keywords: CPP_KEYWORDS, types: CPP_TYPES };
  if (language === "cmake") return { keywords: CMAKE_KEYWORDS, types: new Set() };
  if (language === "javascript") return { keywords: JS_KEYWORDS, types: new Set() };
  if (language === "json") return { keywords: JSON_KEYWORDS, types: new Set() };
  return { keywords: new Set(), types: new Set() };
}

function scanString(line: string, start: number): number {
  const quote = line[start];
  let index = start + 1;
  while (index < line.length) {
    if (line[index] === "\\") {
      index += 2;
      continue;
    }
    if (line[index] === quote) return index + 1;
    index += 1;
  }
  return line.length;
}

export function highlightLine(
  line: string,
  language: string,
  inComment: boolean,
): { tokens: Token[]; inComment: boolean } {
  if (language === "text" || language === "") {
    return { tokens: [{ text: line || " ", kind: "plain" }], inComment: false };
  }
  const { keywords, types } = wordsFor(language);
  const block = language === "cpp" || language === "javascript";
  const tokens: Token[] = [];
  let index = 0;
  let comment = inComment && block;

  const push = (text: string, kind: TokenKind) => {
    if (!text) return;
    const last = tokens[tokens.length - 1];
    if (last && last.kind === kind) last.text += text;
    else tokens.push({ text, kind });
  };

  if (comment) {
    const end = line.indexOf("*/");
    if (end < 0) {
      push(line.length ? line : " ", "comment");
      return { tokens, inComment: true };
    }
    push(line.slice(0, end + 2), "comment");
    index = end + 2;
    comment = false;
  }

  while (index < line.length) {
    const ch = line[index];
    const two = line.slice(index, index + 2);
    if ((language === "cmake" && ch === "#") || ((language === "cpp" || language === "javascript") && two === "//")) {
      push(line.slice(index), "comment");
      index = line.length;
      break;
    }
    if (block && two === "/*") {
      const end = line.indexOf("*/", index + 2);
      if (end < 0) {
        push(line.slice(index), "comment");
        comment = true;
        index = line.length;
        break;
      }
      push(line.slice(index, end + 2), "comment");
      index = end + 2;
      continue;
    }
    if (ch === '"' || (ch === "'" && language !== "json" && language !== "cmake")) {
      const end = scanString(line, index);
      let look = end;
      while (look < line.length && line[look] === " ") look += 1;
      const key = language === "json" && line[look] === ":";
      push(line.slice(index, end), key ? "keyword" : "string");
      index = end;
      continue;
    }
    if (language === "cpp" && ch === "#") {
      let end = index + 1;
      while (end < line.length && /[A-Za-z_]/.test(line[end])) end += 1;
      push(line.slice(index, end), "preproc");
      index = end;
      continue;
    }
    if (/[0-9]/.test(ch)) {
      let end = index + 1;
      while (end < line.length && /[0-9xX.]/.test(line[end])) end += 1;
      push(line.slice(index, end), "number");
      index = end;
      continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      let end = index + 1;
      while (end < line.length && /[A-Za-z0-9_]/.test(line[end])) end += 1;
      const word = line.slice(index, end);
      push(word, keywords.has(word) ? "keyword" : types.has(word) ? "type" : "plain");
      index = end;
      continue;
    }
    push(ch, "plain");
    index += 1;
  }

  if (tokens.length === 0) tokens.push({ text: " ", kind: "plain" });
  return { tokens, inComment: comment };
}

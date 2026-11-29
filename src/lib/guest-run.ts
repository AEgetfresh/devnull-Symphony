export type GuestId = "linux" | "harbor" | "deck" | "cass-os";

export type GuestCase = {
  call: string;
  actual: string;
  expected: string;
  pass: boolean;
};

export type GuestReport = {
  environment: GuestId;
  fileName: string;
  verdict: "booting" | "passed" | "failed" | "no-entry";
  lines: string[];
  cases: GuestCase[];
  passed: number;
  failed: number;
};

export const GUESTS: { id: GuestId; name: string; description: string }[] = [
  { id: "linux", name: "Null Linux", description: "TTY guest. The buffer runs as a console process." },
  { id: "harbor", name: "Harbor", description: "Desktop guest. The program opens in a window." },
  { id: "deck", name: "Deck", description: "Handheld guest. Same image, smaller screen." },
  { id: "cass-os", name: "Cass OS", description: "Cass Brain Neural OS. Same image, local kernel banner." },
];

function bodyOf(source: string, name: string): string | null {
  const start = source.indexOf(`${name}(`);
  if (start < 0) return null;
  const brace = source.indexOf("{", start);
  if (brace < 0) return null;
  let depth = 0;
  for (let index = brace; index < source.length; index += 1) {
    const char = source[index];
    if (char === "{") depth += 1;
    else if (char === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(brace, index + 1);
    }
  }
  return null;
}

function clampOf(body: string): (value: number, low: number, high: number) => number {
  const swapped = body.includes("if (value < high) return high;");
  const orders = body.includes("low > high");
  return (value, low, high) => {
    if (orders && low > high) {
      const hold = low;
      low = high;
      high = hold;
    }
    if (swapped) {
      if (value < high) return high;
      if (value > low) return low;
      return value;
    }
    if (value < low) return low;
    if (value > high) return high;
    return value;
  };
}

function sortOf(body: string): (a: number, b: number, c: number) => string {
  const ignoresTail = body.includes("(void)c");
  return (a, b, c) => {
    if (a > b) {
      const hold = a;
      a = b;
      b = hold;
    }
    if (!ignoresTail) {
      if (b > c) {
        const hold = b;
        b = c;
        c = hold;
      }
      if (a > b) {
        const hold = a;
        a = b;
        b = hold;
      }
    }
    return `${a} ${b} ${c}`;
  };
}

function parseOf(body: string): (text: string) => string {
  const stub = body.includes("return text != nullptr");
  return (text) => {
    if (stub) return text.length ? "true out=0" : "true out=0";
    if (!/^\d+$/.test(text)) return "false";
    return `true out=${Number(text)}`;
  };
}

function applyOf(body: string): (value: number) => string {
  const identity = body.includes("return value;") && !body.includes("value < 0") && !body.includes("T{}");
  return (value) => {
    if (identity) return String(value);
    if (value < 0) return "0";
    return String(value);
  };
}

function addCase(cases: GuestCase[], call: string, actual: string, expected: string) {
  cases.push({ call, actual, expected, pass: actual === expected });
}

function collect(source: string): GuestCase[] {
  const cases: GuestCase[] = [];
  const clamp = bodyOf(source, "clamp_value");
  if (clamp) {
    const run = clampOf(clamp);
    const trials: [number, number, number, number][] = [
      [5, 0, 10, 5],
      [-3, 0, 10, 0],
      [40, 0, 10, 10],
      [1, 9, 4, 4],
    ];
    for (const [value, low, high, expected] of trials) {
      addCase(cases, `clamp_value(${value}, ${low}, ${high})`, String(run(value, low, high)), String(expected));
    }
  }
  const sort = bodyOf(source, "sort_three");
  if (sort) {
    const run = sortOf(sort);
    addCase(cases, "sort_three(3, 1, 2)", run(3, 1, 2), "1 2 3");
  }
  const parse = bodyOf(source, "parse_token");
  if (parse) {
    const run = parseOf(parse);
    addCase(cases, 'parse_token("42")', run("42"), "true out=42");
    addCase(cases, 'parse_token("")', run(""), "false");
  }
  const apply = bodyOf(source, "apply_task");
  if (apply) {
    const run = applyOf(apply);
    addCase(cases, "apply_task(-4)", run(-4), "0");
    addCase(cases, "apply_task(6)", run(6), "6");
  }
  if (!cases.length) {
    const main = bodyOf(source, "main");
    if (main) {
      const matched = /return\s+(-?\d+)\s*;/.exec(main);
      const actual = matched ? matched[1] : "0";
      addCase(cases, "main()", actual, "0");
    }
  }
  return cases;
}

export function bootLines(environment: GuestId, fileName: string): string[] {
  if (environment === "harbor") {
    return ["Harbor desktop", "session symphony", `window: ${fileName}`];
  }
  if (environment === "deck") {
    return ["Deck", "battery 100%", `launch ${fileName}`];
  }
  if (environment === "cass-os") {
    return ["Cass Brain Neural OS", "kernel local", `cass$ exec ./${fileName}`];
  }
  return ["Null Linux 6.12 (tty1)", "login: symphony", `exec ./${fileName}`];
}

export function runGuest(environment: GuestId, fileName: string, source: string): GuestReport {
  const lines = bootLines(environment, fileName);
  const cases = collect(source);
  if (!cases.length) {
    lines.push(`guest: ${fileName} is not an executable image`);
    lines.push("guest: no recognized entry point");
    lines.push("exit 1");
    return { environment, fileName, verdict: "no-entry", lines, cases, passed: 0, failed: 0 };
  }
  let passed = 0;
  let failed = 0;
  for (const item of cases) {
    if (item.pass) {
      passed += 1;
      lines.push(`pass ${item.call} = ${item.actual}`);
    } else {
      failed += 1;
      lines.push(`fail ${item.call} = ${item.actual}, expected ${item.expected}`);
    }
  }
  lines.push(failed === 0 ? `exit 0  ${passed} passed` : `exit 1  ${passed} passed, ${failed} failed`);
  return { environment, fileName, verdict: failed === 0 ? "passed" : "failed", lines, cases, passed, failed };
}

export function invokeGuest(source: string, command: string): string {
  const trimmed = command.trim();
  if (!trimmed) return "guest: empty command";
  const [name, ...args] = trimmed.split(/\s+/);
  const body = bodyOf(source, name);
  if (!body) return `guest: ${name} is not in this image`;
  if (name === "clamp_value" && args.length === 3) {
    const [value, low, high] = args.map(Number);
    if (args.some((item) => Number.isNaN(Number(item)))) return "guest: clamp_value wants three ints";
    return String(clampOf(body)(value, low, high));
  }
  if (name === "sort_three" && args.length === 3) {
    const [a, b, c] = args.map(Number);
    if (args.some((item) => Number.isNaN(Number(item)))) return "guest: sort_three wants three ints";
    return sortOf(body)(a, b, c);
  }
  if (name === "parse_token") return parseOf(body)(args[0] ?? "");
  if (name === "apply_task" && args.length === 1) {
    const value = Number(args[0]);
    if (Number.isNaN(value)) return "guest: apply_task wants an int";
    return applyOf(body)(value);
  }
  if (name === "main") {
    const matched = /return\s+(-?\d+)\s*;/.exec(body);
    return matched ? matched[1] : "0";
  }
  return `guest: ${name} has no guest binding`;
}

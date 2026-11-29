export type BuildState = "idle" | "configuring" | "building" | "succeeded" | "failed" | "cancelled";

export type Severity = "error" | "warning" | "note";

export type Diagnostic = {
  file: string;
  line: number;
  column: number;
  severity: Severity;
  message: string;
  raw: string;
};

export type ScriptLine = {
  level: "info" | "ok" | "warn" | "error";
  text: string;
  state?: BuildState;
};

const GCC = /^(.+?):(\d+):(\d+):\s+(fatal error|error|warning|note):\s+(.+)$/;
const GCC_SHORT = /^(.+?):(\d+):\s+(fatal error|error|warning|note):\s+(.+)$/;
const MSVC = /^(.+)\((\d+),(\d+)\):\s+(error|warning|note)\b.*?:\s+(.+)$/;
const MSVC_SHORT = /^(.+)\((\d+)\):\s+(error|warning|note)\b.*?:\s+(.+)$/;

function severityOf(word: string): Severity {
  if (word.startsWith("warn")) return "warning";
  if (word === "note") return "note";
  return "error";
}

export function parseDiagnostic(line: string): Diagnostic | null {
  const text = line.trim();
  const gnu = GCC.exec(text);
  if (gnu) {
    return {
      file: gnu[1],
      line: Number(gnu[2]),
      column: Number(gnu[3]),
      severity: severityOf(gnu[4]),
      message: gnu[5],
      raw: text,
    };
  }
  const gnuShort = GCC_SHORT.exec(text);
  if (gnuShort) {
    return {
      file: gnuShort[1],
      line: Number(gnuShort[2]),
      column: 1,
      severity: severityOf(gnuShort[3]),
      message: gnuShort[4],
      raw: text,
    };
  }
  const ms = MSVC.exec(text);
  if (ms) {
    return {
      file: ms[1],
      line: Number(ms[2]),
      column: Number(ms[3]),
      severity: severityOf(ms[4]),
      message: ms[5],
      raw: text,
    };
  }
  const msShort = MSVC_SHORT.exec(text);
  if (msShort) {
    return {
      file: msShort[1],
      line: Number(msShort[2]),
      column: 1,
      severity: severityOf(msShort[3]),
      message: msShort[4],
      raw: text,
    };
  }
  return null;
}

export function configureLine(flags: string[]): string {
  const extra = flags.length ? ` ${flags.join(" ")}` : "";
  return `cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_EXPORT_COMPILE_COMMANDS=ON${extra}`;
}

export function buildScript(kind: "build" | "clean" | "break", flags: string[]): { final: BuildState; lines: ScriptLine[] } {
  if (kind === "clean") {
    return {
      final: "succeeded",
      lines: [
        { level: "info", text: "cmake --build build --target clean", state: "building" },
        { level: "info", text: "[1/1] Cleaning devnull-symphony" },
        { level: "ok", text: "clean succeeded", state: "succeeded" },
      ],
    };
  }
  if (kind === "break") {
    return {
      final: "failed",
      lines: [
        { level: "info", text: configureLine(flags), state: "configuring" },
        { level: "info", text: "-- Build files have been written to: build", state: "building" },
        { level: "info", text: "[1/2] Building CXX object CMakeFiles/devnull-symphony.dir/src/window/MainWindow.cpp.o" },
        {
          level: "error",
          text: "src/window/MainWindow.cpp:48:12: error: 'BuildRunner' was not declared in this scope",
        },
        { level: "error", text: "ninja: build stopped: subcommand failed.", state: "failed" },
      ],
    };
  }
  return {
    final: "succeeded",
    lines: [
      { level: "info", text: configureLine(flags), state: "configuring" },
      { level: "info", text: "-- The CXX compiler identification is GNU 14.2.0" },
      { level: "info", text: "-- Configuring /dev/null: Symphony 0.1.0" },
      { level: "info", text: "-- Configuring done" },
      { level: "info", text: "-- Generating done" },
      { level: "info", text: "-- Build files have been written to: build", state: "building" },
      { level: "info", text: "[1/4] Building CXX object CMakeFiles/devnull-symphony.dir/src/build/BuildRunner.cpp.o" },
      { level: "info", text: "[2/4] Building CXX object CMakeFiles/devnull-symphony.dir/src/window/MainWindow.cpp.o" },
      { level: "info", text: "[3/4] Building CXX object CMakeFiles/devnull-symphony.dir/src/main.cpp.o" },
      { level: "info", text: "[4/4] Linking CXX executable devnull-symphony" },
      { level: "ok", text: "built devnull-symphony", state: "succeeded" },
    ],
  };
}

import { sha256Hex } from "@/lib/sha256";

export type SelfState = "idle" | "configuring" | "compiling" | "staged" | "applied" | "failed" | "cancelled";

export const SELF_MANIFEST =
  "symphony-self v1\ntarget: devnull-symphony\nconfiguration: Release\ndefine: SYMPHONY_SELF_BUILD=ON\n";

export function selfManifestDigest(): string {
  return sha256Hex(SELF_MANIFEST);
}

export function selfPlanText(): string {
  return [
    "cmake -S symphony -B build/self -G Ninja -DCMAKE_BUILD_TYPE=Release -DSYMPHONY_SELF_BUILD=ON -DCMAKE_EXPORT_COMPILE_COMMANDS=ON",
    "cmake --build build/self --target devnull-symphony --parallel",
  ].join("\n");
}

export type SelfLine = {
  level: "info" | "ok" | "warn" | "error";
  text: string;
  state?: SelfState;
};

export function selfScript(): SelfLine[] {
  const digest = selfManifestDigest();
  const bytes = new TextEncoder().encode(SELF_MANIFEST).length;
  return [
    {
      level: "info",
      state: "configuring",
      text: "cmake -S symphony -B build/self -G Ninja -DCMAKE_BUILD_TYPE=Release -DSYMPHONY_SELF_BUILD=ON -DCMAKE_EXPORT_COMPILE_COMMANDS=ON",
    },
    { level: "info", text: "-- The CXX compiler identification is GNU 14.2.0" },
    { level: "info", text: "-- Configuring Symphony 0.1.0" },
    { level: "ok", state: "compiling", text: "-- Build files have been written to: build/self" },
    { level: "info", text: "[1/4] Building CXX object CMakeFiles/devnull-symphony.dir/src/crypto/Sha256.cpp.o" },
    { level: "info", text: "[2/4] Building CXX object CMakeFiles/devnull-symphony.dir/src/sign/ArtifactSigner.cpp.o" },
    { level: "info", text: "[3/4] Building CXX object CMakeFiles/devnull-symphony.dir/src/update/SelfUpdater.cpp.o" },
    { level: "info", text: "[4/4] Linking CXX executable devnull-symphony" },
    { level: "ok", state: "staged", text: "staged build/self/devnull-symphony" },
    { level: "ok", text: `sha256 ${digest}  ${bytes} bytes  build/self/symphony.self.txt` },
  ];
}

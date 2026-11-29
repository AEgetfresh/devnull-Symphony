import cmakeText from "../../symphony/CMakeLists.txt?raw";
import qrcText from "../../symphony/resources/symphony.qrc?raw";
import modesText from "../../symphony/resources/config/workspace_modes.json?raw";
import selectorsText from "../../symphony/resources/config/ai_selectors.json?raw";
import mainText from "../../symphony/src/main.cpp?raw";
import themeHeader from "../../symphony/src/theme/ThemeEngine.h?raw";
import themeSource from "../../symphony/src/theme/ThemeEngine.cpp?raw";
import bridgeHeader from "../../symphony/src/bridge/DomBridge.h?raw";
import bridgeSource from "../../symphony/src/bridge/DomBridge.cpp?raw";
import scanHeader from "../../symphony/src/bridge/InterfaceScanner.h?raw";
import scanSource from "../../symphony/src/bridge/InterfaceScanner.cpp?raw";
import bridgeJs from "../../symphony/resources/bridge/dom_bridge.js?raw";
import orchHeader from "../../symphony/src/orchestrator/OrchestratorEngine.h?raw";
import orchSource from "../../symphony/src/orchestrator/OrchestratorEngine.cpp?raw";
import journalHeader from "../../symphony/src/orchestrator/DebateJournal.h?raw";
import journalSource from "../../symphony/src/orchestrator/DebateJournal.cpp?raw";
import dockHeader from "../../symphony/src/dock/HandlerDock.h?raw";
import dockSource from "../../symphony/src/dock/HandlerDock.cpp?raw";
import treeHeader from "../../symphony/src/dock/ProjectTree.h?raw";
import treeSource from "../../symphony/src/dock/ProjectTree.cpp?raw";
import consoleHeader from "../../symphony/src/dock/ConsoleDock.h?raw";
import consoleSource from "../../symphony/src/dock/ConsoleDock.cpp?raw";
import simHeader from "../../symphony/src/dock/SimDock.h?raw";
import simSource from "../../symphony/src/dock/SimDock.cpp?raw";
import brainDockHeader from "../../symphony/src/dock/BrainDock.h?raw";
import brainDockSource from "../../symphony/src/dock/BrainDock.cpp?raw";
import designDockHeader from "../../symphony/src/dock/DesignDock.h?raw";
import designDockSource from "../../symphony/src/dock/DesignDock.cpp?raw";
import paletteHeader from "../../symphony/src/dock/CommandPalette.h?raw";
import paletteSource from "../../symphony/src/dock/CommandPalette.cpp?raw";
import settingsHeader from "../../symphony/src/dock/SettingsDialog.h?raw";
import settingsSource from "../../symphony/src/dock/SettingsDialog.cpp?raw";
import embedHeader from "../../symphony/src/brain/LocalEmbedder.h?raw";
import embedSource from "../../symphony/src/brain/LocalEmbedder.cpp?raw";
import cablaHeader from "../../symphony/src/brain/Cabla.h?raw";
import cablaSource from "../../symphony/src/brain/Cabla.cpp?raw";
import cassHeader from "../../symphony/src/brain/CassBrain.h?raw";
import cassSource from "../../symphony/src/brain/CassBrain.cpp?raw";
import storeHeader from "../../symphony/src/brain/SettingsStore.h?raw";
import storeSource from "../../symphony/src/brain/SettingsStore.cpp?raw";
import guestHeader from "../../symphony/src/sim/GuestRun.h?raw";
import guestSource from "../../symphony/src/sim/GuestRun.cpp?raw";
import editorHeader from "../../symphony/src/editor/CodeEditor.h?raw";
import editorSource from "../../symphony/src/editor/CodeEditor.cpp?raw";
import tabsHeader from "../../symphony/src/editor/EditorTabs.h?raw";
import tabsSource from "../../symphony/src/editor/EditorTabs.cpp?raw";
import diffHeader from "../../symphony/src/editor/DiffEngine.h?raw";
import diffSource from "../../symphony/src/editor/DiffEngine.cpp?raw";
import patchHeader from "../../symphony/src/editor/PatchReview.h?raw";
import patchSource from "../../symphony/src/editor/PatchReview.cpp?raw";
import frameHeader from "../../symphony/src/protocol/FrameCodec.h?raw";
import frameSource from "../../symphony/src/protocol/FrameCodec.cpp?raw";
import lspHeader from "../../symphony/src/lsp/LspClient.h?raw";
import lspSource from "../../symphony/src/lsp/LspClient.cpp?raw";
import dapHeader from "../../symphony/src/dap/DapClient.h?raw";
import dapSource from "../../symphony/src/dap/DapClient.cpp?raw";
import windowHeader from "../../symphony/src/window/MainWindow.h?raw";
import windowSource from "../../symphony/src/window/MainWindow.cpp?raw";
import buildHeader from "../../symphony/src/build/BuildRunner.h?raw";
import buildSource from "../../symphony/src/build/BuildRunner.cpp?raw";
import shaHeader from "../../symphony/src/crypto/Sha256.h?raw";
import shaSource from "../../symphony/src/crypto/Sha256.cpp?raw";
import signHeader from "../../symphony/src/sign/ArtifactSigner.h?raw";
import signSource from "../../symphony/src/sign/ArtifactSigner.cpp?raw";
import selfHeader from "../../symphony/src/update/SelfUpdater.h?raw";
import selfSource from "../../symphony/src/update/SelfUpdater.cpp?raw";

export type CoreFile = {
  path: string;
  body: string;
  language: "cpp" | "cmake" | "json" | "javascript" | "text";
};

export const CORE_FILES: CoreFile[] = [
  { path: "CMakeLists.txt", body: cmakeText, language: "cmake" },
  { path: "resources/symphony.qrc", body: qrcText, language: "text" },
  { path: "resources/config/workspace_modes.json", body: modesText, language: "json" },
  { path: "resources/config/ai_selectors.json", body: selectorsText, language: "json" },
  { path: "resources/bridge/dom_bridge.js", body: bridgeJs, language: "javascript" },
  { path: "src/main.cpp", body: mainText, language: "cpp" },
  { path: "src/theme/ThemeEngine.h", body: themeHeader, language: "cpp" },
  { path: "src/theme/ThemeEngine.cpp", body: themeSource, language: "cpp" },
  { path: "src/bridge/DomBridge.h", body: bridgeHeader, language: "cpp" },
  { path: "src/bridge/DomBridge.cpp", body: bridgeSource, language: "cpp" },
  { path: "src/bridge/InterfaceScanner.h", body: scanHeader, language: "cpp" },
  { path: "src/bridge/InterfaceScanner.cpp", body: scanSource, language: "cpp" },
  { path: "src/orchestrator/OrchestratorEngine.h", body: orchHeader, language: "cpp" },
  { path: "src/orchestrator/OrchestratorEngine.cpp", body: orchSource, language: "cpp" },
  { path: "src/orchestrator/DebateJournal.h", body: journalHeader, language: "cpp" },
  { path: "src/orchestrator/DebateJournal.cpp", body: journalSource, language: "cpp" },
  { path: "src/dock/HandlerDock.h", body: dockHeader, language: "cpp" },
  { path: "src/dock/HandlerDock.cpp", body: dockSource, language: "cpp" },
  { path: "src/dock/ProjectTree.h", body: treeHeader, language: "cpp" },
  { path: "src/dock/ProjectTree.cpp", body: treeSource, language: "cpp" },
  { path: "src/dock/ConsoleDock.h", body: consoleHeader, language: "cpp" },
  { path: "src/dock/ConsoleDock.cpp", body: consoleSource, language: "cpp" },
  { path: "src/dock/SimDock.h", body: simHeader, language: "cpp" },
  { path: "src/dock/SimDock.cpp", body: simSource, language: "cpp" },
  { path: "src/dock/BrainDock.h", body: brainDockHeader, language: "cpp" },
  { path: "src/dock/BrainDock.cpp", body: brainDockSource, language: "cpp" },
  { path: "src/dock/DesignDock.h", body: designDockHeader, language: "cpp" },
  { path: "src/dock/DesignDock.cpp", body: designDockSource, language: "cpp" },
  { path: "src/dock/CommandPalette.h", body: paletteHeader, language: "cpp" },
  { path: "src/dock/CommandPalette.cpp", body: paletteSource, language: "cpp" },
  { path: "src/dock/SettingsDialog.h", body: settingsHeader, language: "cpp" },
  { path: "src/dock/SettingsDialog.cpp", body: settingsSource, language: "cpp" },
  { path: "src/brain/LocalEmbedder.h", body: embedHeader, language: "cpp" },
  { path: "src/brain/LocalEmbedder.cpp", body: embedSource, language: "cpp" },
  { path: "src/brain/Cabla.h", body: cablaHeader, language: "cpp" },
  { path: "src/brain/Cabla.cpp", body: cablaSource, language: "cpp" },
  { path: "src/brain/CassBrain.h", body: cassHeader, language: "cpp" },
  { path: "src/brain/CassBrain.cpp", body: cassSource, language: "cpp" },
  { path: "src/brain/SettingsStore.h", body: storeHeader, language: "cpp" },
  { path: "src/brain/SettingsStore.cpp", body: storeSource, language: "cpp" },
  { path: "src/sim/GuestRun.h", body: guestHeader, language: "cpp" },
  { path: "src/sim/GuestRun.cpp", body: guestSource, language: "cpp" },
  { path: "src/editor/CodeEditor.h", body: editorHeader, language: "cpp" },
  { path: "src/editor/CodeEditor.cpp", body: editorSource, language: "cpp" },
  { path: "src/editor/EditorTabs.h", body: tabsHeader, language: "cpp" },
  { path: "src/editor/EditorTabs.cpp", body: tabsSource, language: "cpp" },
  { path: "src/editor/DiffEngine.h", body: diffHeader, language: "cpp" },
  { path: "src/editor/DiffEngine.cpp", body: diffSource, language: "cpp" },
  { path: "src/editor/PatchReview.h", body: patchHeader, language: "cpp" },
  { path: "src/editor/PatchReview.cpp", body: patchSource, language: "cpp" },
  { path: "src/protocol/FrameCodec.h", body: frameHeader, language: "cpp" },
  { path: "src/protocol/FrameCodec.cpp", body: frameSource, language: "cpp" },
  { path: "src/lsp/LspClient.h", body: lspHeader, language: "cpp" },
  { path: "src/lsp/LspClient.cpp", body: lspSource, language: "cpp" },
  { path: "src/dap/DapClient.h", body: dapHeader, language: "cpp" },
  { path: "src/dap/DapClient.cpp", body: dapSource, language: "cpp" },
  { path: "src/window/MainWindow.h", body: windowHeader, language: "cpp" },
  { path: "src/window/MainWindow.cpp", body: windowSource, language: "cpp" },
  { path: "src/build/BuildRunner.h", body: buildHeader, language: "cpp" },
  { path: "src/build/BuildRunner.cpp", body: buildSource, language: "cpp" },
  { path: "src/crypto/Sha256.h", body: shaHeader, language: "cpp" },
  { path: "src/crypto/Sha256.cpp", body: shaSource, language: "cpp" },
  { path: "src/sign/ArtifactSigner.h", body: signHeader, language: "cpp" },
  { path: "src/sign/ArtifactSigner.cpp", body: signSource, language: "cpp" },
  { path: "src/update/SelfUpdater.h", body: selfHeader, language: "cpp" },
  { path: "src/update/SelfUpdater.cpp", body: selfSource, language: "cpp" },
];

export function fileByPath(path: string): CoreFile | undefined {
  return CORE_FILES.find((file) => file.path === path);
}

export function listDirectory(path: string): string[] {
  const prefix = path === "" ? "" : path.endsWith("/") ? path : `${path}/`;
  const names = new Set<string>();
  for (const file of CORE_FILES) {
    if (prefix && !file.path.startsWith(prefix)) continue;
    const rest = prefix ? file.path.slice(prefix.length) : file.path;
    const slash = rest.indexOf("/");
    names.add(slash < 0 ? rest : `${rest.slice(0, slash)}/`);
  }
  return [...names].sort((a, b) => a.localeCompare(b));
}

export type TreeNode = { name: string; path: string; directory: boolean; children: TreeNode[] };

export function projectTree(presentation: "hidden" | "simplified" | "full"): TreeNode[] {
  if (presentation === "hidden") return [];
  const root: TreeNode[] = [];
  const ensure = (nodes: TreeNode[], name: string, path: string, directory: boolean) => {
    let found = nodes.find((node) => node.name === name && node.directory === directory);
    if (!found) {
      found = { name, path, directory, children: [] };
      nodes.push(found);
    }
    return found;
  };
  for (const file of CORE_FILES) {
    const parts = file.path.split("/");
    if (presentation === "simplified") {
      if (parts.length === 1) {
        ensure(root, parts[0], file.path, false);
      } else {
        const folder = ensure(root, parts[0], parts[0], true);
        ensure(folder.children, parts.slice(1).join("/"), file.path, false);
      }
      continue;
    }
    let nodes = root;
    let walked = "";
    parts.forEach((part, index) => {
      walked = walked ? `${walked}/${part}` : part;
      const directory = index < parts.length - 1;
      const node = ensure(nodes, part, walked, directory);
      nodes = node.children;
    });
  }
  const sortNodes = (nodes: TreeNode[]) => {
    nodes.sort((a, b) => Number(b.directory) - Number(a.directory) || a.name.localeCompare(b.name));
    nodes.forEach((node) => sortNodes(node.children));
  };
  sortNodes(root);
  return root;
}

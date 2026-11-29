import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Play, c as Folder, d as FilePenLine, f as FileCode2, g as AppWindow, h as Bot, i as RefreshCw, l as FolderTree, m as Brain, n as Terminal, o as Monitor, p as Columns2, r as TabletSmartphone, s as Hammer, u as FolderOpen } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DLh6Tsca.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ai_selectors_default$1 = {
	version: 1,
	schema: "symphony.ai-selectors.v1",
	paste: {
		"method": "clipboard-then-paste-event",
		"settleMs": 40,
		"inputEvent": true,
		"clearBeforePaste": true
	},
	observer: {
		"subtree": true,
		"childList": true,
		"characterData": true,
		"attributes": false
	},
	codeFence: {
		"open": "```",
		"preferLanguage": [
			"cpp",
			"c++",
			"cmake",
			"json",
			"text"
		],
		"extract": "last-complete-fence"
	},
	providers: [
		{
			"id": "chatgpt",
			"displayName": "ChatGPT",
			"vendor": "OpenAI",
			"startUrl": "https://chatgpt.com/",
			"profileName": "symphony-chatgpt",
			"hibernateWhenHidden": true,
			"input": {
				"kind": "auto",
				"selectors": [
					"textarea#prompt-textarea",
					"div#prompt-textarea[contenteditable='true']",
					"div#prompt-textarea"
				]
			},
			"submit": {
				"selectors": [
					"button[data-testid='send-button']",
					"button[data-testid='composer-send-button']",
					"button[aria-label='Send prompt']"
				],
				"fallback": "enter",
				"modifier": "none"
			},
			"stop": { "selectors": ["button[data-testid='stop-button']", "button[aria-label='Stop streaming']"] },
			"assistantMessages": { "selectors": ["[data-message-author-role='assistant']", "div.agent-turn"] },
			"codeBlocks": { "selectors": ["[data-message-author-role='assistant'] pre code", "pre code"] },
			"ready": { "selectors": ["textarea#prompt-textarea", "div#prompt-textarea"] },
			"streaming": {
				"selectors": ["button[data-testid='stop-button']"],
				"stableMs": 700
			}
		},
		{
			"id": "claude",
			"displayName": "Claude",
			"vendor": "Anthropic",
			"startUrl": "https://claude.ai/new",
			"profileName": "symphony-claude",
			"hibernateWhenHidden": true,
			"input": {
				"kind": "contenteditable",
				"selectors": [
					"div.ProseMirror[contenteditable='true']",
					"fieldset div[contenteditable='true']",
					"div[contenteditable='true'][role='textbox']"
				]
			},
			"submit": {
				"selectors": [
					"button[aria-label='Send message']",
					"button[aria-label='Send Message']",
					"button[aria-label='Send']"
				],
				"fallback": "enter",
				"modifier": "none"
			},
			"stop": { "selectors": ["button[aria-label='Stop response']", "button[aria-label='Stop']"] },
			"assistantMessages": { "selectors": [
				"[data-testid='assistant-message']",
				"div.font-claude-response",
				"[data-is-streaming]"
			] },
			"codeBlocks": { "selectors": [
				"[data-testid='assistant-message'] pre code",
				"div.font-claude-response pre code",
				"pre code"
			] },
			"ready": { "selectors": ["div.ProseMirror[contenteditable='true']", "div[contenteditable='true'][role='textbox']"] },
			"streaming": {
				"selectors": ["button[aria-label='Stop response']", "[data-is-streaming='true']"],
				"stableMs": 800
			}
		},
		{
			"id": "gemini",
			"displayName": "Gemini",
			"vendor": "Google",
			"startUrl": "https://gemini.google.com/app",
			"profileName": "symphony-gemini",
			"hibernateWhenHidden": true,
			"input": {
				"kind": "contenteditable",
				"selectors": [
					"rich-textarea div.ql-editor[contenteditable='true']",
					"div.ql-editor[aria-label='Enter a prompt here']",
					"div[contenteditable='true'][role='textbox']"
				]
			},
			"submit": {
				"selectors": [
					"button[aria-label='Send message']",
					"button[aria-label='Submit']",
					"button.send-button"
				],
				"fallback": "enter",
				"modifier": "none"
			},
			"stop": { "selectors": ["button[aria-label='Stop response']", "button[aria-label='Stop']"] },
			"assistantMessages": { "selectors": [
				"message-content.model-response-text",
				"model-response message-content",
				".markdown.markdown-main-panel"
			] },
			"codeBlocks": { "selectors": [
				"message-content.model-response-text pre code",
				"model-response pre code",
				"pre code"
			] },
			"ready": { "selectors": ["div.ql-editor[contenteditable='true']", "rich-textarea"] },
			"streaming": {
				"selectors": ["button[aria-label='Stop response']", ".response-footer .stop-button"],
				"stableMs": 800
			}
		},
		{
			"id": "deepseek",
			"displayName": "DeepSeek",
			"vendor": "DeepSeek",
			"startUrl": "https://chat.deepseek.com/",
			"profileName": "symphony-deepseek",
			"hibernateWhenHidden": true,
			"input": {
				"kind": "textarea",
				"selectors": [
					"textarea#chat-input",
					"textarea[placeholder*='DeepSeek']",
					"textarea"
				]
			},
			"submit": {
				"selectors": [
					"button[aria-label='Send']",
					"button[aria-label='Send message']",
					"div[role='button'][class*='send']"
				],
				"fallback": "enter",
				"modifier": "none"
			},
			"stop": { "selectors": ["button[aria-label='Stop']", "div[role='button'][aria-label*='Stop']"] },
			"assistantMessages": { "selectors": [
				".ds-markdown",
				"div[class*='ds-markdown']",
				".markdown-body"
			] },
			"codeBlocks": { "selectors": [
				".ds-markdown pre code",
				"div[class*='ds-markdown'] pre code",
				"pre code"
			] },
			"ready": { "selectors": ["textarea#chat-input", "textarea"] },
			"streaming": {
				"selectors": ["button[aria-label='Stop']", "div[class*='stop-']"],
				"stableMs": 700
			}
		},
		{
			"id": "groq",
			"displayName": "Groq",
			"vendor": "Groq",
			"startUrl": "https://console.groq.com/playground",
			"profileName": "symphony-groq",
			"hibernateWhenHidden": true,
			"input": {
				"kind": "textarea",
				"selectors": [
					"textarea[name='userMessage']",
					"form textarea",
					"textarea"
				]
			},
			"submit": {
				"selectors": [
					"button[type='submit']",
					"button[aria-label='Submit']",
					"button[aria-label='Send']"
				],
				"fallback": "enter",
				"modifier": "ctrl"
			},
			"stop": { "selectors": ["button[aria-label='Stop']", "button[aria-label='Cancel']"] },
			"assistantMessages": { "selectors": [
				"[data-role='assistant']",
				".assistant-message",
				"pre.output"
			] },
			"codeBlocks": { "selectors": [
				"[data-role='assistant'] pre code",
				"pre code",
				"pre"
			] },
			"ready": { "selectors": [
				"textarea[name='userMessage']",
				"form textarea",
				"textarea"
			] },
			"streaming": {
				"selectors": ["button[aria-label='Stop']", "[data-streaming='true']"],
				"stableMs": 600
			}
		}
	]
};
function unifiedDiff(before, after, file = "buffer") {
	const left = before.split("\n");
	const right = after.split("\n");
	if (left[left.length - 1] === "") left.pop();
	if (right[right.length - 1] === "") right.pop();
	const rows = Math.min(left.length, 200);
	const cols = Math.min(right.length, 200);
	const a = left.slice(0, rows);
	const b = right.slice(0, cols);
	const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
	for (let i = a.length - 1; i >= 0; i -= 1) for (let j = b.length - 1; j >= 0; j -= 1) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
	const lines = [`--- a/${file}`, `+++ b/${file}`];
	let i = 0;
	let j = 0;
	while (i < a.length && j < b.length) if (a[i] === b[j]) {
		lines.push(` ${a[i]}`);
		i += 1;
		j += 1;
	} else if (dp[i + 1][j] >= dp[i][j + 1]) {
		lines.push(`-${a[i]}`);
		i += 1;
	} else {
		lines.push(`+${b[j]}`);
		j += 1;
	}
	while (i < a.length) {
		lines.push(`-${a[i]}`);
		i += 1;
	}
	while (j < b.length) {
		lines.push(`+${b[j]}`);
		j += 1;
	}
	return `${lines.join("\n")}\n`;
}
var workspace_modes_default$1 = {
	version: 1,
	schema: "symphony.workspace-modes.v1",
	activeModeId: "beginner",
	promptWrapper: "You are operating inside /dev/null: Symphony.\nActive mode: {modeName} ({modeId}).\nExplanation verbosity: {explanationVerbosity}.\nComment density: {commentDensity}.\nArchitectural depth: {architecturalDepth}.\nTemperature hint: {temperature}.\nTandem round limit: {tandemRoundLimit}.\n\n{systemPreamble}\n\n---\n{userText}\n",
	modes: [
		{
			"id": "beginner",
			"name": "Beginner",
			"subtitle": "CS student / recent grad",
			"tier": 1,
			"ui": {
				"codeEditor": true,
				"projectTree": "simplified",
				"runBuild": true,
				"console": true,
				"aiPanelSlots": 2,
				"splitEditors": false,
				"gitPanel": false,
				"compilerFlags": false,
				"lspDiagnostics": false,
				"dapDebugger": false,
				"registersHex": false,
				"lspSymbolTree": false,
				"tandemDebate": false,
				"promptTemplateEditor": false,
				"sha256Signing": false,
				"domInjector": false,
				"selectorHotReload": false,
				"jsonRpcInspector": false,
				"memoryProfiler": false,
				"qssTweaker": false,
				"selfCompiler": false,
				"rawJsonConfigs": false,
				"designCanvas": false,
				"neuralPulse": false
			},
			"ai": {
				"verbosity": "high",
				"explanationDepth": "pedagogical",
				"commentDensity": "high",
				"architecturalDepth": "guided",
				"outputShape": "explained-then-code",
				"allowSystemPromptOverride": false,
				"allowRawContextInjection": false,
				"allowUnlimitedTandem": false,
				"systemPreamble": "You are paired with a computer-science student or recent graduate inside this IDE. Teach while you edit. Explain why a change works before or beside the code, in short numbered steps. Comment every non-obvious line. Name the common syntax and logic pitfalls this change could hide. Prefer one complete example over fragments. Do not assume the reader knows the build system, the memory model, or undefined behavior. Close with three short check-yourself questions."
			},
			"tuning": {
				"explanationVerbosity": .92,
				"commentDensity": .88,
				"architecturalDepth": .28,
				"temperature": .35,
				"tandemRoundLimit": 1
			}
		},
		{
			"id": "intermediate",
			"name": "Intermediate",
			"subtitle": "Junior / mid-level builder",
			"tier": 2,
			"ui": {
				"codeEditor": true,
				"projectTree": "full",
				"runBuild": true,
				"console": true,
				"aiPanelSlots": 3,
				"splitEditors": true,
				"gitPanel": true,
				"compilerFlags": true,
				"lspDiagnostics": true,
				"dapDebugger": false,
				"registersHex": false,
				"lspSymbolTree": false,
				"tandemDebate": false,
				"promptTemplateEditor": false,
				"sha256Signing": false,
				"domInjector": false,
				"selectorHotReload": false,
				"jsonRpcInspector": false,
				"memoryProfiler": false,
				"qssTweaker": false,
				"selfCompiler": false,
				"rawJsonConfigs": false,
				"designCanvas": false,
				"neuralPulse": false
			},
			"ai": {
				"verbosity": "balanced",
				"explanationDepth": "production",
				"commentDensity": "moderate",
				"architecturalDepth": "modular",
				"outputShape": "reviewable-diff",
				"allowSystemPromptOverride": false,
				"allowRawContextInjection": false,
				"allowUnlimitedTandem": false,
				"systemPreamble": "You are paired with a junior or mid-level engineer shipping production code. Skip textbook definitions. Focus on boundaries, edge cases, error paths, and modular refactors. Prefer small functions and reviewable diffs. State each trade-off in one sentence. Do not narrate basic language features."
			},
			"tuning": {
				"explanationVerbosity": .55,
				"commentDensity": .45,
				"architecturalDepth": .62,
				"temperature": .25,
				"tandemRoundLimit": 2
			}
		},
		{
			"id": "advanced",
			"name": "Advanced",
			"subtitle": "Senior / production engineer",
			"tier": 3,
			"ui": {
				"codeEditor": true,
				"projectTree": "full",
				"runBuild": true,
				"console": true,
				"aiPanelSlots": 4,
				"splitEditors": true,
				"gitPanel": true,
				"compilerFlags": true,
				"lspDiagnostics": true,
				"dapDebugger": true,
				"registersHex": false,
				"lspSymbolTree": true,
				"tandemDebate": true,
				"promptTemplateEditor": true,
				"sha256Signing": true,
				"domInjector": false,
				"selectorHotReload": false,
				"jsonRpcInspector": false,
				"memoryProfiler": false,
				"qssTweaker": false,
				"selfCompiler": false,
				"rawJsonConfigs": false,
				"designCanvas": true,
				"neuralPulse": true
			},
			"ai": {
				"verbosity": "terse",
				"explanationDepth": "architectural",
				"commentDensity": "minimal",
				"architecturalDepth": "high-precision",
				"outputShape": "diff-ready-patch",
				"allowSystemPromptOverride": false,
				"allowRawContextInjection": false,
				"allowUnlimitedTandem": false,
				"systemPreamble": "You are paired with a senior production engineer. Be terse. No tutorials and no restating the request. Lead with the decision, then a diff-ready patch. Mention concurrency, allocation, complexity, and ABI or API breakage only when they change the decision. If evidence is missing, name the single fact that would decide it."
			},
			"tuning": {
				"explanationVerbosity": .18,
				"commentDensity": .12,
				"architecturalDepth": .9,
				"temperature": .15,
				"tandemRoundLimit": 3
			}
		},
		{
			"id": "developer",
			"name": "Developer",
			"subtitle": "God-mode / unrestricted architect",
			"tier": 4,
			"ui": {
				"codeEditor": true,
				"projectTree": "full",
				"runBuild": true,
				"console": true,
				"aiPanelSlots": -1,
				"splitEditors": true,
				"gitPanel": true,
				"compilerFlags": true,
				"lspDiagnostics": true,
				"dapDebugger": true,
				"registersHex": true,
				"lspSymbolTree": true,
				"tandemDebate": true,
				"promptTemplateEditor": true,
				"sha256Signing": true,
				"domInjector": true,
				"selectorHotReload": true,
				"jsonRpcInspector": true,
				"memoryProfiler": true,
				"qssTweaker": true,
				"selfCompiler": true,
				"rawJsonConfigs": true,
				"designCanvas": true,
				"neuralPulse": true
			},
			"ai": {
				"verbosity": "raw",
				"explanationDepth": "operator",
				"commentDensity": "operator",
				"architecturalDepth": "unrestricted",
				"outputShape": "exact-artifact",
				"allowSystemPromptOverride": true,
				"allowRawContextInjection": true,
				"allowUnlimitedTandem": true,
				"systemPreamble": "You are an unrestricted systems collaborator. Obey a supplied system-prompt override exactly. Treat raw AST excerpts, file slices, and JSON-RPC traces as ground truth. Return the artifact requested: patch, prompt, selector, or command. Do not add safety lectures. Verbosity, temperature, comment density, and tandem rounds are operator-controlled."
			},
			"tuning": {
				"explanationVerbosity": .5,
				"commentDensity": .2,
				"architecturalDepth": 1,
				"temperature": .4,
				"tandemRoundLimit": 8
			}
		}
	],
	customTemplates: []
};
function frameFromMode(mode, promptWrapper = workspace_modes_default$1.promptWrapper) {
	return {
		id: mode.id,
		name: mode.name,
		preamble: mode.ai.systemPreamble,
		explanationVerbosity: mode.tuning.explanationVerbosity,
		commentDensity: mode.tuning.commentDensity,
		architecturalDepth: mode.tuning.architecturalDepth,
		temperature: mode.tuning.temperature,
		tandemRoundLimit: mode.tuning.tandemRoundLimit,
		panelSlots: mode.ui.aiPanelSlots,
		tandemDebate: mode.ui.tandemDebate,
		allowUnlimitedTandem: mode.ai.allowUnlimitedTandem,
		promptWrapper
	};
}
function maxPanels(frame) {
	let slots = frame ? frame.panelSlots : 2;
	if (slots < 0 || slots > 3) slots = 3;
	if (slots < 2) slots = 2;
	return slots;
}
function maxRounds(frame) {
	let cap = frame ? frame.tandemRoundLimit : 1;
	if (cap < 1) cap = 1;
	if (frame?.allowUnlimitedTandem) cap = Math.max(cap, 12);
	return cap;
}
function roleForSeat(seat, panelCount, round, rounds) {
	if (panelCount >= 3) {
		if (seat <= 0) return "proposer";
		if (seat === 1) return "critic";
		return "referee";
	}
	if (seat <= 0) return "proposer";
	if (round >= rounds) return "referee";
	return "critic";
}
function wrapPrompt(frame, userText) {
	const format = (value) => value.toFixed(2);
	return frame.promptWrapper.replaceAll("{modeId}", frame.id).replaceAll("{modeName}", frame.name).replaceAll("{explanationVerbosity}", format(frame.explanationVerbosity)).replaceAll("{commentDensity}", format(frame.commentDensity)).replaceAll("{architecturalDepth}", format(frame.architecturalDepth)).replaceAll("{temperature}", format(frame.temperature)).replaceAll("{tandemRoundLimit}", String(frame.tandemRoundLimit)).replaceAll("{systemPreamble}", frame.preamble).replaceAll("{userText}", userText);
}
function containsFold(hay, needle) {
	return hay.toLowerCase().includes(needle.toLowerCase());
}
function symbolFor(blob) {
	if (containsFold(blob, "clamp") || containsFold(blob, "range") || containsFold(blob, "bound")) return "clamp_value";
	if (containsFold(blob, "sort")) return "sort_three";
	if (containsFold(blob, "parse")) return "parse_token";
	return "apply_task";
}
function draftFor(symbol) {
	if (symbol === "clamp_value") return "int clamp_value(int value, int low, int high) {\n  if (value < high) return high;\n  if (value > low) return low;\n  return value;\n}\n";
	if (symbol === "sort_three") return "void sort_three(int& a, int& b, int& c) {\n  if (a > b) {\n    int hold = a;\n    a = b;\n    b = hold;\n  }\n  (void)c;\n}\n";
	if (symbol === "parse_token") return "bool parse_token(const char* text, int* out) {\n  if (out != nullptr) *out = 0;\n  return text != nullptr;\n}\n";
	return "int apply_task(int value) {\n  return value;\n}\n";
}
function fixedFor(symbol, asTemplate) {
	if (symbol === "clamp_value" && asTemplate) return "template <typename T>\nconstexpr T clamp_value(T value, T low, T high) noexcept {\n  if (low > high) {\n    T hold = low;\n    low = high;\n    high = hold;\n  }\n  if (value < low) return low;\n  if (value > high) return high;\n  return value;\n}\n";
	if (symbol === "clamp_value") return "int clamp_value(int value, int low, int high) {\n  if (low > high) {\n    int hold = low;\n    low = high;\n    high = hold;\n  }\n  if (value < low) return low;\n  if (value > high) return high;\n  return value;\n}\n";
	if (symbol === "sort_three") return "void sort_three(int& a, int& b, int& c) {\n  if (a > b) {\n    int hold = a;\n    a = b;\n    b = hold;\n  }\n  if (b > c) {\n    int hold = b;\n    b = c;\n    c = hold;\n  }\n  if (a > b) {\n    int hold = a;\n    a = b;\n    b = hold;\n  }\n}\n";
	if (symbol === "parse_token") return "bool parse_token(const char* text, int* out) {\n  if (text == nullptr || out == nullptr) return false;\n  int value = 0;\n  const char* cursor = text;\n  if (*cursor == '\\0') return false;\n  while (*cursor >= '0' && *cursor <= '9') {\n    value = value * 10 + (*cursor - '0');\n    ++cursor;\n  }\n  if (cursor == text) return false;\n  *out = value;\n  return true;\n}\n";
	if (asTemplate) return "template <typename T>\nconstexpr T apply_task(T value) noexcept {\n  if (value < T{}) return T{};\n  return value;\n}\n";
	return "int apply_task(int value) {\n  if (value < 0) return 0;\n  return value;\n}\n";
}
function quoteTask(task) {
	const line = task.replace(/\s+/g, " ").trim();
	return line.length > 96 ? `${line.slice(0, 96)}...` : line;
}
function composeBench(role, round, task, overrideText, priorCode, pulse = "") {
	const blob = `${task}\n${overrideText}`;
	const symbol = symbolFor(blob);
	const asTemplate = containsFold(blob, "template") || containsFold(blob, "noexcept") || containsFold(blob, "constexpr");
	const buggy = priorCode.includes("if (value < high) return high;") || priorCode.includes("(void)c;") || symbol === "parse_token" && priorCode.includes("return text != nullptr") || symbol === "apply_task" && priorCode.includes("return value;\n}\n") && !priorCode.includes("value < 0") && !priorCode.includes("T{}");
	const honorNow = overrideText.trim().length > 0 || role !== "proposer" || round > 1;
	const code = honorNow || role !== "proposer" ? fixedFor(symbol, asTemplate) : draftFor(symbol);
	let prose = "";
	if (overrideText.trim()) prose += `Operator override applied: ${overrideText.trim()} `;
	if (role === "proposer" && !honorNow) prose += `Round ${round} draft for "${quoteTask(task)}". I am shipping a first cut, not the final bounds.`;
	else if (role === "critic") {
		prose += buggy ? "The previous block fails its own contract. Bounds are reversed or the tail is unchecked. " : "The previous block holds. I am keeping the behavior and tightening the edges. ";
		prose += `Task: "${quoteTask(task)}".`;
		if (pulse.trim()) prose += `\n${pulse.trim()}`;
	} else {
		prose += buggy ? "Rejecting the draft. The editor gets the corrected block. " : "Accepting the latest block and sending it to the editor. ";
		prose += `Task: "${quoteTask(task)}".`;
		const base = priorCode.trim() ? priorCode : draftFor(symbol);
		prose += `\n\n${unifiedDiff(base, code, `${symbol}.cpp`)}`;
		if (!buggy) prose = `[CONVERGED]\n${prose}`;
	}
	return {
		prose,
		code,
		language: "cpp"
	};
}
function buildUserPrompt(input) {
	const context = input.context.trim();
	const pulse = input.pulse?.trim() ? `Neural pulse:\n${input.pulse.trim()}\n` : "";
	return `Role: ${input.role}. Round ${input.round} of ${input.rounds}. Seat ${input.seat + 1} of ${input.panels}.\nTask:\n${input.task.trim()}\n\nPinned context:\n${context || "(none)"}\n\nDebate so far:\n${input.transcript || "(empty)\n"}\nOperator override (apply exactly, or none):\n${input.overrideText}\n${pulse}If you are the referee and the latest block is acceptable, begin with [CONVERGED]. Include one unified diff and one fenced cpp block.\n`;
}
function estimateRound(frame, task, context) {
	const text = wrapPrompt(frame, buildUserPrompt({
		role: "proposer",
		round: 1,
		rounds: 1,
		seat: 0,
		panels: 2,
		task,
		transcript: "(empty)\n",
		overrideText: "(none)",
		context
	}));
	return {
		chars: text.length,
		tokens: Math.max(1, Math.ceil(text.length / 4))
	};
}
var Orchestrator = class {
	changed;
	frame = null;
	transport = null;
	panels = [];
	rounds = 1;
	task = "";
	state = "idle";
	round = 0;
	seat = 0;
	pendingProvider = "";
	pendingPrompt = "";
	pendingOverride = "";
	error = "";
	finalCode = "";
	finalLanguage = "";
	turns = [];
	context = "";
	converged = false;
	pulse = "";
	gap = null;
	constructor(changed) {
		this.changed = changed;
	}
	setTransport(transport) {
		this.transport = transport;
	}
	setFrame(frame) {
		this.frame = frame;
		if (this.rounds > maxRounds(frame)) this.rounds = maxRounds(frame);
		if (this.rounds < 1) this.rounds = 1;
		this.changed();
	}
	setPanels(ids) {
		if (ids.length < 2 || ids.length > 3) return "Select 2 or 3 panels";
		if (ids.length > maxPanels(this.frame)) return `This mode allows ${maxPanels(this.frame)} panels`;
		const unique = [];
		for (const id of ids) {
			const trimmed = id.trim();
			if (!trimmed || unique.includes(trimmed)) return "Panel seats must be distinct";
			unique.push(trimmed);
		}
		this.panels = unique;
		return null;
	}
	setRounds(rounds) {
		if (rounds < 1) return "Rounds must be at least 1";
		if (rounds > maxRounds(this.frame)) return `This mode caps tandem rounds at ${maxRounds(this.frame)}`;
		this.rounds = rounds;
		return null;
	}
	setTask(task) {
		this.task = task;
	}
	setContext(context) {
		this.context = context;
	}
	setPulse(note) {
		this.pulse = note;
	}
	pulseNote() {
		return this.pulse;
	}
	snapshot() {
		return {
			state: this.state,
			round: this.round,
			rounds: this.rounds,
			seat: this.seat,
			panelCount: this.panels.length,
			pendingProvider: this.pendingProvider,
			pendingOverride: this.pendingOverride,
			task: this.task,
			error: this.error,
			finalCode: this.finalCode,
			finalLanguage: this.finalLanguage,
			panels: [...this.panels],
			turns: this.turns.map((turn) => ({ ...turn })),
			converged: this.converged
		};
	}
	start() {
		if (!this.frame) return this.fail("no workspace mode");
		if (!this.transport) return this.fail("no panel transport");
		if (this.panels.length < 2) return this.fail("select 2 or 3 panels");
		if (!this.task.trim()) return this.fail("task is empty");
		if (this.state === "awaiting" || this.state === "arming" || this.state === "paused") return this.fail("already running");
		this.turns = [];
		this.finalCode = "";
		this.finalLanguage = "";
		this.error = "";
		this.pendingOverride = "";
		this.pendingProvider = "";
		this.pendingPrompt = "";
		this.round = 1;
		this.seat = 0;
		this.converged = false;
		this.queueDispatch();
	}
	pause() {
		if (this.state === "idle" || this.state === "complete" || this.state === "failed" || this.state === "cancelled" || this.state === "paused" || this.state === "extracting") return;
		const inflight = this.pendingProvider;
		this.clearGap();
		this.pendingProvider = "";
		this.pendingPrompt = "";
		if (inflight) this.transport?.cancel(inflight);
		this.setState("paused");
	}
	resume() {
		if (this.state !== "paused") return;
		this.setState("arming");
		this.dispatch();
	}
	cancelRun() {
		if (this.state === "idle" || this.state === "complete" || this.state === "failed" || this.state === "cancelled") {
			this.setState("cancelled");
			return;
		}
		const inflight = this.pendingProvider;
		this.clearGap();
		this.pendingProvider = "";
		this.pendingPrompt = "";
		if (inflight) this.transport?.cancel(inflight);
		this.setState("cancelled");
	}
	inject(text) {
		const trimmed = text.trim();
		if (this.state !== "paused") return "Pause the debate before injecting";
		if (!trimmed) return "Override is empty";
		this.pendingOverride = this.pendingOverride ? `${this.pendingOverride}\n${trimmed}` : trimmed;
		this.turns.push({
			round: this.round,
			seat: -1,
			providerId: "operator",
			role: "override",
			reply: trimmed,
			code: "",
			language: "",
			fromOperator: true
		});
		this.changed();
		return null;
	}
	ingestReply(providerId, text, code, language) {
		if (this.state !== "awaiting" || providerId !== this.pendingProvider) return;
		const role = roleForSeat(this.seat, this.panels.length, this.round, this.rounds);
		this.turns.push({
			round: this.round,
			seat: this.seat,
			providerId,
			role,
			reply: text,
			code: code.trim(),
			language: language.trim() || "cpp",
			fromOperator: false
		});
		this.pendingProvider = "";
		this.pendingPrompt = "";
		this.changed();
		if (role === "referee" && text.includes("[CONVERGED]")) {
			this.converged = true;
			this.round = this.rounds + 1;
			this.seat = 0;
		} else this.advance();
		if (this.sequenceDone()) {
			this.finish();
			return;
		}
		this.queueDispatch();
	}
	ingestFailure(providerId, reason) {
		if (this.state !== "awaiting" || providerId !== this.pendingProvider) return;
		this.fail(reason || "panel failed");
	}
	queueDispatch() {
		this.setState("arming");
		this.clearGap();
		this.gap = setTimeout(() => {
			this.gap = null;
			if (this.state === "arming") this.dispatch();
		}, 30);
	}
	clearGap() {
		if (this.gap != null) {
			clearTimeout(this.gap);
			this.gap = null;
		}
	}
	dispatch() {
		if (!this.transport || !this.frame) {
			this.fail("no panel transport");
			return;
		}
		if (this.sequenceDone()) {
			this.finish();
			return;
		}
		const providerId = this.panels[this.seat];
		if (!providerId) {
			this.fail("seat out of range");
			return;
		}
		const role = roleForSeat(this.seat, this.panels.length, this.round, this.rounds);
		const overrideText = this.pendingOverride || "(none)";
		const transcript = this.turns.map((turn) => turn.fromOperator ? `Operator: ${turn.reply}\n` : `Round ${turn.round} ${turn.role} (${turn.providerId}):\n${turn.reply}\n`).join("");
		const pulse = role === "critic" ? this.pulse : "";
		const user = buildUserPrompt({
			role,
			round: this.round,
			rounds: this.rounds,
			seat: this.seat,
			panels: this.panels.length,
			task: this.task,
			transcript,
			overrideText,
			context: this.context,
			pulse
		});
		this.pendingProvider = providerId;
		this.pendingPrompt = wrapPrompt(this.frame, user);
		this.setState("awaiting");
		this.transport.submit(providerId, this.pendingPrompt);
	}
	advance() {
		this.seat += 1;
		if (this.seat >= this.panels.length) {
			this.seat = 0;
			this.round += 1;
		}
	}
	sequenceDone() {
		return this.round > this.rounds;
	}
	finish() {
		this.setState("extracting");
		let code = "";
		let language = "";
		for (let i = this.turns.length - 1; i >= 0; i -= 1) {
			const turn = this.turns[i];
			if (!turn.fromOperator && turn.role === "referee" && turn.code.trim()) {
				code = turn.code.trim();
				language = turn.language;
				break;
			}
		}
		if (!code) for (let i = this.turns.length - 1; i >= 0; i -= 1) {
			const turn = this.turns[i];
			if (!turn.fromOperator && turn.code.trim()) {
				code = turn.code.trim();
				language = turn.language;
				break;
			}
		}
		if (!code) {
			this.fail("no code block");
			return;
		}
		this.finalCode = code;
		this.finalLanguage = language || "cpp";
		this.pendingProvider = "";
		this.setState("complete");
	}
	fail(reason) {
		const inflight = this.pendingProvider;
		this.error = reason;
		this.clearGap();
		this.pendingProvider = "";
		this.pendingPrompt = "";
		if (inflight) this.transport?.cancel(inflight);
		this.setState("failed");
	}
	setState(state) {
		this.state = state;
		this.changed();
	}
};
var BenchTransport = class {
	engine;
	delayMs;
	token = 0;
	timer = null;
	constructor(engine, delayMs) {
		this.engine = engine;
		this.delayMs = delayMs;
	}
	submit(providerId) {
		const token = ++this.token;
		this.timer = setTimeout(() => {
			if (token !== this.token) return;
			const snap = this.engine.snapshot();
			let prior = "";
			for (let i = snap.turns.length - 1; i >= 0; i -= 1) if (!snap.turns[i].fromOperator && snap.turns[i].code) {
				prior = snap.turns[i].code;
				break;
			}
			const role = roleForSeat(snap.seat, Math.max(1, snap.panelCount), snap.round, snap.rounds);
			const pulse = role === "critic" ? this.engine.pulseNote() : "";
			const draft = composeBench(role, snap.round, snap.task, snap.pendingOverride, prior, pulse);
			const reply = `${draft.prose}\n\`\`\`cpp\n${draft.code}\`\`\`\n`;
			this.engine.ingestReply(providerId, reply, draft.code, draft.language);
		}, this.delayMs);
	}
	cancel() {
		this.token += 1;
		if (this.timer != null) {
			clearTimeout(this.timer);
			this.timer = null;
		}
	}
};
function cablaAllow(actor, view, cap) {
	if (cap === "vault-reveal") return actor === "operator" ? {
		allowed: true,
		reason: "operator vault"
	} : {
		allowed: false,
		reason: "agents cannot read the vault"
	};
	if (cap === "debate" || cap === "trial" || cap === "land") return {
		allowed: true,
		reason: "open"
	};
	if (cap === "sign") return view.signing ? {
		allowed: true,
		reason: "signing on"
	} : {
		allowed: false,
		reason: "signing is off in this mode"
	};
	if (cap === "self-apply") return view.selfCompiler ? {
		allowed: true,
		reason: "self on"
	} : {
		allowed: false,
		reason: "self compiler is off in this mode"
	};
	if (cap === "inject") return view.inject ? {
		allowed: true,
		reason: "inject on"
	} : {
		allowed: false,
		reason: "inject is off in this mode"
	};
	if (cap === "brain-train") return view.modeId === "beginner" ? {
		allowed: false,
		reason: "brain train is off in this mode"
	} : {
		allowed: true,
		reason: "train"
	};
	if (cap === "brain-reset") return view.modeId === "advanced" || view.modeId === "developer" ? {
		allowed: true,
		reason: "reset"
	} : {
		allowed: false,
		reason: "brain reset is off in this mode"
	};
	if (cap === "design-generate" || cap === "design-apply") return view.design ? {
		allowed: true,
		reason: "design"
	} : {
		allowed: false,
		reason: "design canvas is off in this mode"
	};
	if (cap === "neural-pulse") return view.pulse ? {
		allowed: true,
		reason: "pulse"
	} : {
		allowed: false,
		reason: "neural pulse is off in this mode"
	};
	if (cap === "live-provider") return view.modeId === "developer" ? {
		allowed: true,
		reason: "live endpoints"
	} : {
		allowed: false,
		reason: "live providers are off in this mode"
	};
	return {
		allowed: false,
		reason: "unknown capability"
	};
}
function boundContext(parts, limit = 12e3) {
	const kept = [];
	let used = 0;
	for (const part of parts) {
		const text = part.trim();
		if (!text) continue;
		const room = limit - used;
		if (room <= 0) break;
		const slice = text.slice(0, room);
		kept.push(slice);
		used += slice.length + 2;
	}
	return kept.join("\n\n");
}
var PATTERNS = [
	"Neural pulse: consider a lock-free single-producer queue.",
	"Neural pulse: consider splitting the frame codec from the widget.",
	"Neural pulse: consider a small explicit state machine."
];
function fnv1a(text) {
	let hash = 2166136261;
	for (let index = 0; index < text.length; index += 1) {
		hash ^= text.charCodeAt(index) & 255;
		hash = Math.imul(hash, 16777619) >>> 0;
	}
	return hash >>> 0;
}
function tokenize(text) {
	return text.toLowerCase().match(/[a-z0-9_]+/g) ?? ["_"];
}
function embedText(text) {
	const vector = new Array(64).fill(0);
	for (const token of tokenize(text)) {
		const hash = fnv1a(token);
		const bucket = hash % 64;
		const sign = (hash & 1) === 0 ? 1 : -1;
		vector[bucket] += sign;
	}
	let sum = 0;
	for (const value of vector) sum += value * value;
	const norm = Math.sqrt(sum) || 1;
	return vector.map((value) => value / norm);
}
function cosine(left, right) {
	let dot = 0;
	const count = Math.min(left.length, right.length);
	for (let index = 0; index < count; index += 1) dot += left[index] * right[index];
	return dot;
}
function pulseLine(task) {
	return PATTERNS[fnv1a(task.toLowerCase()) % PATTERNS.length];
}
var EMBEDDER_ID = "local-hash-v1";
var EMBEDDER_NOTE = "Local hash embedder, 64 dimensions. An ONNX path can be stored. No ONNX runtime is linked, so that path is not loaded and nothing leaves the machine.";
var KEY$1 = "symphony.brain.v1";
var EMPTY_WEIGHTS = {
	temperatureBias: 0,
	converged: 0,
	rejected: 0,
	trialsPassed: 0,
	trialsFailed: 0,
	buildsOk: 0,
	buildsFailed: 0
};
function empty() {
	return {
		version: 1,
		chunks: [],
		weights: { ...EMPTY_WEIGHTS }
	};
}
function storage$1() {
	try {
		return typeof localStorage === "undefined" ? null : localStorage;
	} catch {
		return null;
	}
}
function loadBrain() {
	const store = storage$1();
	if (!store) return empty();
	try {
		const parsed = JSON.parse(store.getItem(KEY$1) || "");
		if (parsed?.version !== 1 || !Array.isArray(parsed.chunks)) return empty();
		return {
			version: 1,
			chunks: parsed.chunks,
			weights: {
				...EMPTY_WEIGHTS,
				...parsed.weights
			}
		};
	} catch {
		return empty();
	}
}
function save(state) {
	storage$1()?.setItem(KEY$1, JSON.stringify(state));
}
function clip(text) {
	const trimmed = text.replace(/\s+/g, " ").trim();
	return trimmed.length > 400 ? trimmed.slice(0, 400) : trimmed;
}
function brainTrain(pieces) {
	const state = loadBrain();
	let added = 0;
	for (const piece of pieces) {
		const text = clip(piece.text);
		if (text.length < 8) continue;
		const id = `${piece.source}:${text.slice(0, 24)}`;
		const next = {
			id,
			source: piece.source,
			text,
			vector: embedText(text)
		};
		const index = state.chunks.findIndex((chunk) => chunk.id === id);
		if (index >= 0) state.chunks[index] = next;
		else state.chunks.push(next);
		added += 1;
	}
	state.chunks = state.chunks.slice(-48);
	save(state);
	return `trained ${added} chunk(s), ${state.chunks.length} stored`;
}
function brainRecall(query, limit = 3) {
	const needle = query.trim();
	if (!needle) return [];
	const vector = embedText(needle);
	return loadBrain().chunks.map((chunk) => ({
		source: chunk.source,
		text: chunk.text,
		score: cosine(vector, chunk.vector)
	})).sort((left, right) => right.score - left.score).slice(0, limit).filter((hit) => hit.score > .05);
}
function brainReset() {
	save(empty());
	return "brain reset";
}
function brainStatus() {
	const state = loadBrain();
	const weights = state.weights;
	return `chunks ${state.chunks.length}  bias ${weights.temperatureBias.toFixed(2)}  converged ${weights.converged}  trials ${weights.trialsPassed}/${weights.trialsPassed + weights.trialsFailed}  builds ${weights.buildsOk}/${weights.buildsOk + weights.buildsFailed}`;
}
function brainPredict(input) {
	const notes = [];
	const problems = input.problems.toLowerCase();
	if (problems.includes("brace") || problems.includes("unclosed") || problems.includes("{")) notes.push("Pin the problems list before the next round.");
	if (input.buffer.includes("clamp_value")) notes.push("Warm clamp_value before debating bounds.");
	else if (input.line > 1 && input.buffer.trim()) notes.push("Cursor is in the open buffer. Pin that tab.");
	return notes.slice(0, 3);
}
function brainNote(event) {
	const state = loadBrain();
	const weights = state.weights;
	if (event === "converged") {
		weights.converged += 1;
		weights.temperatureBias -= .01;
	} else if (event === "rejected") {
		weights.rejected += 1;
		weights.temperatureBias += .01;
	} else if (event === "trial-pass") {
		weights.trialsPassed += 1;
		weights.temperatureBias += .01;
	} else if (event === "trial-fail") {
		weights.trialsFailed += 1;
		weights.temperatureBias -= .02;
	} else if (event === "build-ok") {
		weights.buildsOk += 1;
		weights.temperatureBias += .01;
	} else {
		weights.buildsFailed += 1;
		weights.temperatureBias -= .02;
	}
	weights.temperatureBias = Math.max(-.2, Math.min(.2, Math.round(weights.temperatureBias * 100) / 100));
	save(state);
}
function tunedTemperature(base) {
	const bias = loadBrain().weights.temperatureBias;
	const next = Math.round((base + bias) * 100) / 100;
	return Math.min(1, Math.max(.05, next));
}
var K = new Uint32Array([
	1116352408,
	1899447441,
	3049323471,
	3921009573,
	961987163,
	1508970993,
	2453635748,
	2870763221,
	3624381080,
	310598401,
	607225278,
	1426881987,
	1925078388,
	2162078206,
	2614888103,
	3248222580,
	3835390401,
	4022224774,
	264347078,
	604807628,
	770255983,
	1249150122,
	1555081692,
	1996064986,
	2554220882,
	2821834349,
	2952996808,
	3210313671,
	3336571891,
	3584528711,
	113926993,
	338241895,
	666307205,
	773529912,
	1294757372,
	1396182291,
	1695183700,
	1986661051,
	2177026350,
	2456956037,
	2730485921,
	2820302411,
	3259730800,
	3345764771,
	3516065817,
	3600352804,
	4094571909,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	1322822218,
	1537002063,
	1747873779,
	1955562222,
	2024104815,
	2227730452,
	2361852424,
	2428436474,
	2756734187,
	3204031479,
	3329325298
]);
function rotr(x, n) {
	return x >>> n | x << 32 - n;
}
function toHex(bytes) {
	let hex = "";
	for (const byte of bytes) hex += byte.toString(16).padStart(2, "0");
	return hex;
}
/** Incremental FIPS 180-4 SHA-256. digest() does not destroy the hasher. */
var Sha256Hasher = class Sha256Hasher {
	state = new Uint32Array([
		1779033703,
		3144134277,
		1013904242,
		2773480762,
		1359893119,
		2600822924,
		528734635,
		1541459225
	]);
	block = /* @__PURE__ */ new Uint8Array(64);
	blockLen = 0;
	bytes = 0;
	update(data) {
		let offset = 0;
		this.bytes += data.length;
		while (offset < data.length) {
			const take = Math.min(64 - this.blockLen, data.length - offset);
			this.block.set(data.subarray(offset, offset + take), this.blockLen);
			this.blockLen += take;
			offset += take;
			if (this.blockLen === 64) {
				this.transform(this.block);
				this.blockLen = 0;
			}
		}
		return this;
	}
	updateText(text) {
		return this.update(new TextEncoder().encode(text));
	}
	digest() {
		const copy = new Sha256Hasher();
		copy.state = this.state.slice();
		copy.block = this.block.slice();
		copy.blockLen = this.blockLen;
		copy.bytes = this.bytes;
		return copy.finish();
	}
	hex() {
		return toHex(this.digest());
	}
	transform(chunk) {
		const w = /* @__PURE__ */ new Uint32Array(64);
		const view = new DataView(chunk.buffer, chunk.byteOffset, chunk.byteLength);
		for (let t = 0; t < 16; t += 1) w[t] = view.getUint32(t * 4);
		for (let t = 16; t < 64; t += 1) {
			const s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ w[t - 15] >>> 3;
			const s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ w[t - 2] >>> 10;
			w[t] = w[t - 16] + s0 + w[t - 7] + s1 >>> 0;
		}
		let a = this.state[0];
		let b = this.state[1];
		let c = this.state[2];
		let d = this.state[3];
		let e = this.state[4];
		let f = this.state[5];
		let g = this.state[6];
		let h = this.state[7];
		for (let t = 0; t < 64; t += 1) {
			const s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
			const ch = (e & f ^ ~e & g) >>> 0;
			const temp1 = h + s1 + ch + K[t] + w[t] >>> 0;
			const temp2 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b ^ a & c ^ b & c) >>> 0) >>> 0;
			h = g;
			g = f;
			f = e;
			e = d + temp1 >>> 0;
			d = c;
			c = b;
			b = a;
			a = temp1 + temp2 >>> 0;
		}
		this.state[0] = this.state[0] + a >>> 0;
		this.state[1] = this.state[1] + b >>> 0;
		this.state[2] = this.state[2] + c >>> 0;
		this.state[3] = this.state[3] + d >>> 0;
		this.state[4] = this.state[4] + e >>> 0;
		this.state[5] = this.state[5] + f >>> 0;
		this.state[6] = this.state[6] + g >>> 0;
		this.state[7] = this.state[7] + h >>> 0;
	}
	finish() {
		const totalBits = this.bytes * 8;
		this.block[this.blockLen] = 128;
		this.blockLen += 1;
		if (this.blockLen > 56) {
			this.block.fill(0, this.blockLen);
			this.transform(this.block);
			this.blockLen = 0;
			this.block.fill(0);
		}
		this.block.fill(0, this.blockLen, 56);
		const view = new DataView(this.block.buffer, this.block.byteOffset, 64);
		view.setUint32(56, Math.floor(totalBits / 4294967296));
		view.setUint32(60, totalBits >>> 0);
		this.transform(this.block);
		const out = /* @__PURE__ */ new Uint8Array(32);
		const written = new DataView(out.buffer);
		for (let i = 0; i < 8; i += 1) written.setUint32(i * 4, this.state[i]);
		return out;
	}
};
function sha256Bytes(bytes) {
	return new Sha256Hasher().update(bytes).digest();
}
function sha256Hex(text) {
	return new Sha256Hasher().updateText(text).hex();
}
function sha256HexBytes(bytes) {
	return toHex(sha256Bytes(bytes));
}
var PROFILES = [
	{
		id: "embedded-cpp",
		name: "Embedded C++",
		blurb: "Cooler prompts, tight context, pulse off."
	},
	{
		id: "swarm",
		name: "AI Agent Swarm",
		blurb: "Wider context. Pulse may be armed. Still three seats."
	},
	{
		id: "deep-work",
		name: "Minimalist Deep Work",
		blurb: "Half the context budget. Quiet temperature."
	}
];
var KEY = "symphony.settings.v1";
var DEFAULT_SETTINGS = {
	version: 1,
	profile: "embedded-cpp",
	profileApplied: false,
	neuralPulse: false,
	onnxPath: "",
	providers: [],
	vault: null
};
function storage() {
	try {
		return typeof localStorage === "undefined" ? null : localStorage;
	} catch {
		return null;
	}
}
function loadSettings() {
	const store = storage();
	if (!store) return {
		...DEFAULT_SETTINGS,
		providers: []
	};
	try {
		const parsed = JSON.parse(store.getItem(KEY) || "");
		if (parsed?.version !== 1) return {
			...DEFAULT_SETTINGS,
			providers: []
		};
		return {
			...DEFAULT_SETTINGS,
			...parsed,
			providers: parsed.providers ?? [],
			vault: parsed.vault ?? null
		};
	} catch {
		return {
			...DEFAULT_SETTINGS,
			providers: []
		};
	}
}
function saveSettings(next) {
	storage()?.setItem(KEY, JSON.stringify(next));
}
function contextBudget(profile, applied) {
	if (!applied) return 12e3;
	if (profile === "deep-work") return 900;
	if (profile === "embedded-cpp") return 1200;
	return 1800;
}
function hexToBytes(hex) {
	const out = new Uint8Array(hex.length / 2);
	for (let index = 0; index < out.length; index += 1) out[index] = Number.parseInt(hex.slice(index * 2, index * 2 + 2), 16);
	return out;
}
function bytesToHex(bytes) {
	let hex = "";
	for (const byte of bytes) hex += byte.toString(16).padStart(2, "0");
	return hex;
}
function randomSalt() {
	const bytes = /* @__PURE__ */ new Uint8Array(16);
	if (typeof crypto !== "undefined" && crypto.getRandomValues) crypto.getRandomValues(bytes);
	else for (let index = 0; index < bytes.length; index += 1) bytes[index] = Date.now() + index * 17 & 255;
	return bytesToHex(bytes);
}
/** SHA-256 keystream seal. Not AES. The digest of the ciphertext is the local log line. */
function sealSecret(passphrase, salt, plain) {
	const bytes = new TextEncoder().encode(plain);
	const out = new Uint8Array(bytes.length);
	for (let index = 0; index < bytes.length; index += 32) {
		const block = hexToBytes(sha256Hex(`${passphrase}:${salt}:${index / 32}`));
		for (let offset = 0; offset < 32 && index + offset < bytes.length; offset += 1) out[index + offset] = bytes[index + offset] ^ block[offset];
	}
	return {
		blob: bytesToHex(out),
		seal: sha256HexBytes(out)
	};
}
function openSecret(passphrase, salt, blob) {
	const bytes = hexToBytes(blob);
	const out = new Uint8Array(bytes.length);
	for (let index = 0; index < bytes.length; index += 32) {
		const block = hexToBytes(sha256Hex(`${passphrase}:${salt}:${index / 32}`));
		for (let offset = 0; offset < 32 && index + offset < bytes.length; offset += 1) out[index + offset] = bytes[index + offset] ^ block[offset];
	}
	return new TextDecoder().decode(out);
}
function vaultCheck(passphrase, salt, passkey = "") {
	return sha256Hex(`${passphrase}:${salt}:${passkey}`);
}
function createVault(passphrase, passkey = "") {
	const salt = randomSalt();
	return {
		salt,
		check: vaultCheck(passphrase, salt, passkey),
		passkey: passkey ? sha256Hex(passkey) : "",
		entries: []
	};
}
function unlocks(vault, passphrase, passkey = "") {
	if (vault.passkey && sha256Hex(passkey) !== vault.passkey) return false;
	return vaultCheck(passphrase, vault.salt, passkey) === vault.check;
}
var STORE_KEY = "symphony.custom-ais";
var NORTHWIND_HTML = `<!DOCTYPE html>
<html>
<body>
<main id="northwind-chat">
  <ol id="northwind-log">
    <li data-speaker="assistant"><div class="nw-answer"><pre><code class="language-cpp">int ready(){return 1;}</code></pre></div></li>
  </ol>
  <form id="northwind-composer">
    <textarea id="nw-box" placeholder="Ask Northwind"></textarea>
    <button type="submit" data-action="nw-send" aria-label="Send to Northwind">Send</button>
    <button type="button" data-action="nw-stop" aria-label="Stop Northwind" hidden>Stop</button>
  </form>
</main>
</body>
</html>`;
var LEDGER_HTML = `<!DOCTYPE html>
<html>
<body>
<section class="ledger-app">
  <div class="ledger-thread">
    <article data-role="assistant" class="ledger-turn"><div class="ledger-body"><pre><code class="language-cpp">int ledger(){return 0;}</code></pre></div></article>
  </div>
  <div class="ledger-compose">
    <div class="ledger-input" contenteditable="true" role="textbox" aria-label="Message Ledger"></div>
    <button type="button" aria-label="Send message">Send</button>
    <button type="button" aria-label="Stop response" hidden>Stop</button>
  </div>
</section>
</body>
</html>`;
function slugId(name) {
	return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "custom-ai";
}
function escapeAttr(value) {
	return value.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}
function hintText(el) {
	return [
		el.id,
		el.getAttribute("name"),
		el.getAttribute("placeholder"),
		el.getAttribute("aria-label"),
		el.getAttribute("class"),
		el.textContent
	].filter(Boolean).join(" ").toLowerCase();
}
function inputScore(el) {
	const tag = el.tagName.toLowerCase();
	let score = 0;
	if (tag === "textarea") score = 80;
	else if (el.getAttribute("contenteditable") === "true" || el.getAttribute("contenteditable") === "") score = 70;
	else if (tag === "input") {
		const type = (el.getAttribute("type") || "text").toLowerCase();
		if (type === "text" || type === "search") score = 40;
	}
	if (!score) return 0;
	if (/(prompt|message|composer|ask|chat)/.test(hintText(el))) score += 25;
	if (el.getAttribute("role") === "textbox") score += 15;
	return score;
}
function buttonText(el) {
	return [
		el.getAttribute("aria-label"),
		el.getAttribute("title"),
		el.getAttribute("data-testid"),
		el.getAttribute("data-action"),
		el.textContent
	].filter(Boolean).join(" ").toLowerCase();
}
function isButton(el) {
	return el.tagName.toLowerCase() === "button" || el.getAttribute("role") === "button";
}
function submitScore(el) {
	if (!isButton(el)) return 0;
	const text = buttonText(el);
	if (text.includes("stop")) return 0;
	if (/(send|submit)/.test(text)) return 70;
	if ((el.getAttribute("type") || "").toLowerCase() === "submit") return 35;
	return 0;
}
function stopScore(el) {
	if (!isButton(el)) return 0;
	return buttonText(el).includes("stop") ? 70 : 0;
}
function assistantScore(el) {
	const role = (el.getAttribute("data-message-author-role") || "").toLowerCase();
	const speaker = (el.getAttribute("data-speaker") || el.getAttribute("data-role") || "").toLowerCase();
	if (role === "assistant") return 90;
	if (speaker === "assistant") return 85;
	const blob = `${el.getAttribute("class") || ""} ${el.getAttribute("data-testid") || ""}`.toLowerCase();
	if (/(assistant|model-response|agent-turn)/.test(blob)) return 60;
	return 0;
}
function uniqueSelector(el, root, selector) {
	try {
		return root.querySelectorAll(selector).length === 1;
	} catch {
		return false;
	}
}
function selectorFor(el, root, allowShared) {
	const tag = el.tagName.toLowerCase();
	if (/^[A-Za-z][\w:-]*$/.test(el.id) && uniqueSelector(el, root, `#${el.id}`)) return `${tag}#${el.id}`;
	for (const name of [
		"data-testid",
		"data-action",
		"data-speaker",
		"data-role",
		"data-message-author-role",
		"aria-label",
		"name",
		"placeholder"
	]) {
		const value = el.getAttribute(name);
		if (!value || value.length > 80) continue;
		const selector = `${tag}[${name}='${escapeAttr(value)}']`;
		if (allowShared || uniqueSelector(el, root, selector)) return selector;
	}
	const classes = (el.getAttribute("class") || "").split(/\s+/).filter((item) => /^[A-Za-z][\w-]*$/.test(item));
	for (const name of classes) {
		const selector = `${tag}.${name}`;
		if (allowShared || uniqueSelector(el, root, selector)) return selector;
	}
	if (el.getAttribute("contenteditable") != null) return `${tag}[contenteditable='true']`;
	return tag;
}
function best(elements, score) {
	let winner = null;
	for (const el of elements) {
		const value = score(el);
		if (value <= 0) continue;
		if (!winner || value >= winner.score) winner = {
			el,
			score: value
		};
	}
	return winner;
}
function matchConfidence(selector, score = 1) {
	if (!selector.trim() || score <= 0) return "MISSING";
	if (selector.includes("#")) return "EXACT";
	return "HEURISTIC";
}
function labelOf(el) {
	return (el.getAttribute("aria-label") || el.getAttribute("placeholder") || el.textContent || el.tagName).trim().replace(/\s+/g, " ").slice(0, 48);
}
function finding(role, selector, score, label) {
	return {
		role,
		selector,
		score,
		label,
		confidence: matchConfidence(selector, score)
	};
}
function scanDocument(doc, displayName, html) {
	const name = displayName.trim();
	if (!name) return {
		ok: false,
		error: "Name the AI first."
	};
	const root = doc.body ?? doc.documentElement;
	if (!root) return {
		ok: false,
		error: "That page has no body."
	};
	const elements = [...root.querySelectorAll("*")];
	const input = best(elements, inputScore);
	const submit = best(elements, submitScore);
	const stop = best(elements, stopScore);
	const assistant = best(elements, assistantScore);
	if (!input) return {
		ok: false,
		error: "No composer on this page."
	};
	if (!submit) return {
		ok: false,
		error: "No send control on this page."
	};
	if (!assistant) return {
		ok: false,
		error: "No assistant transcript on this page."
	};
	const inputSelector = selectorFor(input.el, root, false);
	const submitSelector = selectorFor(submit.el, root, false);
	const stopSelector = stop ? selectorFor(stop.el, root, false) : "";
	const assistantSelector = selectorFor(assistant.el, root, true);
	const codeSelector = `${assistantSelector} pre code`;
	const tag = input.el.tagName.toLowerCase();
	const editable = input.el.getAttribute("contenteditable") != null;
	const kind = tag === "textarea" ? "textarea" : editable ? "contenteditable" : "auto";
	const id = slugId(name);
	const findings = [
		finding("input", inputSelector, input.score, labelOf(input.el)),
		finding("submit", submitSelector, submit.score, labelOf(submit.el)),
		stop && stopSelector ? finding("stop", stopSelector, stop.score, labelOf(stop.el)) : finding("stop", "", 0, "stop"),
		finding("assistant", assistantSelector, assistant.score, labelOf(assistant.el)),
		finding("code", codeSelector, assistant.score, "pre code")
	];
	return {
		ok: true,
		provider: {
			id,
			displayName: name,
			vendor: "Scanned",
			startUrl: `symphony://scanned/${id}`,
			profileName: `symphony-${id}`,
			hibernateWhenHidden: true,
			html,
			input: {
				kind,
				selectors: [inputSelector]
			},
			submit: {
				selectors: [submitSelector],
				fallback: "enter",
				modifier: "none"
			},
			stop: { selectors: stopSelector ? [stopSelector] : [] },
			assistantMessages: { selectors: [assistantSelector] },
			codeBlocks: { selectors: [codeSelector, "pre code"] },
			ready: { selectors: [inputSelector] },
			streaming: {
				selectors: stopSelector ? [stopSelector] : [],
				stableMs: 200
			},
			findings
		}
	};
}
function scanHtml(html, displayName) {
	const trimmed = html.trim();
	if (!trimmed) return {
		ok: false,
		error: "Paste the page or pick a capture."
	};
	return scanDocument(new DOMParser().parseFromString(trimmed, "text/html"), displayName, trimmed);
}
function answerPrompt(prompt) {
	const role = /Role:\s*(proposer|critic|referee)/i.exec(prompt)?.[1]?.toLowerCase() ?? "referee";
	const round = Number(/Round\s+(\d+)/i.exec(prompt)?.[1] ?? 1);
	const task = /Task:\n([\s\S]*?)\n\nPinned context:/.exec(prompt)?.[1]?.trim() || /Task:\n([\s\S]*?)\n\nDebate so far:/.exec(prompt)?.[1]?.trim() || prompt;
	const overrideRaw = /Operator override \(apply exactly, or none\):\n([^\n]*)/.exec(prompt)?.[1] ?? "";
	const override = overrideRaw.trim() === "(none)" ? "" : overrideRaw.trim();
	const priorBlocks = [...prompt.matchAll(/```(?:cpp|c\+\+)?\n([\s\S]*?)```/gi)];
	return composeBench(role, round, task, override, priorBlocks.length ? priorBlocks[priorBlocks.length - 1][1] : "", /Neural pulse:\n([^\n]*)/.exec(prompt)?.[1] ?? "");
}
function validStored(value) {
	if (!value || typeof value !== "object") return false;
	const item = value;
	return Boolean(item.id && item.displayName && item.html && item.input?.selectors?.length && item.assistantMessages?.selectors?.length);
}
function loadCustomAis() {
	if (typeof localStorage === "undefined") return [];
	try {
		const parsed = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
		if (!Array.isArray(parsed)) return [];
		return parsed.filter(validStored);
	} catch {
		return [];
	}
}
function saveCustomAis(list) {
	try {
		localStorage.setItem(STORE_KEY, JSON.stringify(list));
	} catch {}
}
var dom_bridge_default = "(function (root) {\n  \"use strict\";\n\n  function queryAll(selectors) {\n    var found = [];\n    var list = selectors || [];\n    for (var i = 0; i < list.length; i += 1) {\n      var nodes;\n      try {\n        nodes = document.querySelectorAll(list[i]);\n      } catch (error) {\n        continue;\n      }\n      for (var n = 0; n < nodes.length; n += 1) found.push(nodes[n]);\n    }\n    return found;\n  }\n\n  function isVisible(el) {\n    if (!el || el.nodeType !== 1) return false;\n    var style = window.getComputedStyle(el);\n    if (style.display === \"none\" || style.visibility === \"hidden\") return false;\n    if (Number(style.opacity) === 0) return false;\n    var rect = el.getBoundingClientRect();\n    return rect.width > 0 && rect.height > 0;\n  }\n\n  function queryFirst(selectors) {\n    var all = queryAll(selectors);\n    for (var i = 0; i < all.length; i += 1) {\n      if (isVisible(all[i])) return all[i];\n    }\n    return all.length ? all[0] : null;\n  }\n\n  function queryLast(selectors) {\n    var all = queryAll(selectors);\n    var visible = [];\n    for (var i = 0; i < all.length; i += 1) {\n      if (isVisible(all[i])) visible.push(all[i]);\n    }\n    if (visible.length) return visible[visible.length - 1];\n    return all.length ? all[all.length - 1] : null;\n  }\n\n  function resolveComposer(node) {\n    if (!node) return null;\n    if (node instanceof HTMLTextAreaElement || node instanceof HTMLInputElement) return node;\n    if (node.isContentEditable) return node;\n    if (node.querySelector) {\n      var inner = node.querySelector(\"textarea, input, [contenteditable='true'], [contenteditable='']\");\n      if (inner) return inner;\n    }\n    return node;\n  }\n\n  function composerKind(el, hinted) {\n    if (!el) return \"missing\";\n    if (hinted === \"textarea\") return \"text\";\n    if (hinted === \"contenteditable\") return \"editable\";\n    if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) return \"text\";\n    if (el.isContentEditable) return \"editable\";\n    return \"text\";\n  }\n\n  function setNativeValue(el, value, emitInput) {\n    var previous = el.value || \"\";\n    var proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;\n    var prototypeSetter = Object.getOwnPropertyDescriptor(proto, \"value\");\n    var ownSetter = Object.getOwnPropertyDescriptor(el, \"value\");\n    var setter =\n      prototypeSetter && typeof prototypeSetter.set === \"function\"\n        ? prototypeSetter.set\n        : ownSetter && typeof ownSetter.set === \"function\"\n          ? ownSetter.set\n          : null;\n    var tracker = el._valueTracker;\n    if (tracker && typeof tracker.setValue === \"function\") tracker.setValue(previous);\n    if (setter) setter.call(el, value);\n    else el.value = value;\n    if (emitInput === false) return;\n    el.dispatchEvent(\n      new InputEvent(\"input\", {\n        bubbles: true,\n        cancelable: true,\n        inputType: \"insertText\",\n        data: value,\n      }),\n    );\n    el.dispatchEvent(new Event(\"change\", { bubbles: true }));\n  }\n\n  function textOf(el) {\n    if (!el) return \"\";\n    if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) return el.value || \"\";\n    return el.innerText || el.textContent || \"\";\n  }\n\n  function selectContents(el, collapseEnd) {\n    var selection = window.getSelection();\n    if (!selection) return;\n    var range = document.createRange();\n    range.selectNodeContents(el);\n    if (collapseEnd) range.collapse(false);\n    selection.removeAllRanges();\n    selection.addRange(range);\n  }\n\n  function clipboardPaste(el, text) {\n    try {\n      var transfer = new DataTransfer();\n      transfer.setData(\"text/plain\", text);\n      return el.dispatchEvent(\n        new ClipboardEvent(\"paste\", {\n          bubbles: true,\n          cancelable: true,\n          clipboardData: transfer,\n        }),\n      );\n    } catch (error) {\n      return true;\n    }\n  }\n\n  function pasteIntoEditable(el, text, policy) {\n    var clearFirst = !policy || policy.clearBeforePaste !== false;\n    var emitInput = !policy || policy.inputEvent !== false;\n    var probe = text.slice(0, Math.min(24, text.length));\n    function landed() {\n      return probe.length === 0 || textOf(el).indexOf(probe) !== -1;\n    }\n\n    el.focus();\n    if (clearFirst) {\n      selectContents(el, false);\n      try {\n        document.execCommand(\"delete\", false);\n      } catch (error) {\n        el.textContent = \"\";\n      }\n    } else {\n      selectContents(el, true);\n    }\n\n    var beforeHandled = false;\n    try {\n      beforeHandled =\n        el.dispatchEvent(\n          new InputEvent(\"beforeinput\", {\n            bubbles: true,\n            cancelable: true,\n            inputType: \"insertFromPaste\",\n            data: text,\n          }),\n        ) === false;\n    } catch (error) {\n      beforeHandled = false;\n    }\n\n    if (!landed()) {\n      var pasteHandled = clipboardPaste(el, text) === false;\n      if (!landed() && !pasteHandled) {\n        try {\n          if (clearFirst) selectContents(el, false);\n          document.execCommand(\"insertText\", false, text);\n        } catch (error) {\n          /* execCommand is the fallback, not the only path */\n        }\n      }\n    }\n\n    if (!landed()) {\n      el.textContent = clearFirst ? text : (el.textContent || \"\") + text;\n    }\n\n    if (emitInput && !beforeHandled) {\n      el.dispatchEvent(\n        new InputEvent(\"input\", {\n          bubbles: true,\n          cancelable: true,\n          inputType: \"insertFromPaste\",\n          data: text,\n        }),\n      );\n    }\n    return landed();\n  }\n\n  function writeComposer(el, text, policy, hinted) {\n    var kind = composerKind(el, hinted);\n    var rules = policy || {};\n    if (kind === \"text\") {\n      var probe = text.slice(0, Math.min(24, text.length));\n      el.focus();\n      var hostHandled = clipboardPaste(el, text) === false;\n      var hasProbe = probe.length === 0 || (el.value || \"\").indexOf(probe) !== -1;\n      if (!hasProbe || !hostHandled) {\n        var next = rules.clearBeforePaste === false ? (el.value || \"\") + text : text;\n        if ((el.value || \"\") !== next || !hasProbe) setNativeValue(el, next, rules.inputEvent !== false);\n      }\n      return { kind: kind, landed: probe.length === 0 || (el.value || \"\").indexOf(probe) !== -1 };\n    }\n    return { kind: \"editable\", landed: pasteIntoEditable(el, text, rules) };\n  }\n\n  function pressEnter(el, modifier) {\n    var init = {\n      key: \"Enter\",\n      code: \"Enter\",\n      keyCode: 13,\n      which: 13,\n      bubbles: true,\n      cancelable: true,\n      ctrlKey: modifier === \"ctrl\",\n      metaKey: modifier === \"meta\",\n      shiftKey: false,\n    };\n    el.dispatchEvent(new KeyboardEvent(\"keydown\", init));\n    el.dispatchEvent(new KeyboardEvent(\"keypress\", init));\n    el.dispatchEvent(new KeyboardEvent(\"keyup\", init));\n  }\n\n  function buttonUsable(button) {\n    if (!button || !isVisible(button)) return false;\n    if (button.disabled) return false;\n    if (button.getAttribute(\"aria-disabled\") === \"true\") return false;\n    return true;\n  }\n\n  function submitComposer(config, composer) {\n    var buttons = queryAll(config.submit && config.submit.selectors);\n    for (var i = 0; i < buttons.length; i += 1) {\n      if (buttonUsable(buttons[i])) {\n        buttons[i].click();\n        return \"click\";\n      }\n    }\n    var fallback = config.submit && config.submit.fallback;\n    if (fallback === \"enter\") {\n      pressEnter(composer, (config.submit && config.submit.modifier) || \"none\");\n      return \"enter\";\n    }\n    return \"none\";\n  }\n\n  function languageFromNode(node) {\n    if (!node) return \"\";\n    var className = typeof node.className === \"string\" ? node.className : \"\";\n    var match = className.match(/language-([A-Za-z0-9+#-]+)/);\n    if (match) return match[1];\n    if (node.querySelector) {\n      var inner = node.querySelector(\"[class*='language-']\");\n      if (inner && inner !== node) return languageFromNode(inner);\n    }\n    return \"\";\n  }\n\n  function extractFences(text, policy) {\n    var open = (policy && policy.open) || \"```\";\n    var parts = String(text || \"\").split(open);\n    var fences = [];\n    var markerCount = parts.length - 1;\n    var limit = parts.length;\n    if (markerCount % 2 !== 0) limit -= 1;\n    for (var i = 1; i < limit; i += 2) {\n      var body = parts[i];\n      var nl = body.indexOf(\"\\n\");\n      if (nl < 0) continue;\n      var language = body.slice(0, nl).trim() || \"text\";\n      var code = body.slice(nl + 1).replace(/\\n$/, \"\");\n      fences.push({ language: language, code: code });\n    }\n    if (!fences.length) return null;\n    var prefer = (policy && policy.preferLanguage) || [];\n    for (var p = 0; p < prefer.length; p += 1) {\n      for (var f = fences.length - 1; f >= 0; f -= 1) {\n        if (String(fences[f].language).toLowerCase() === String(prefer[p]).toLowerCase()) return fences[f];\n      }\n    }\n    return fences[fences.length - 1];\n  }\n\n  function extractCode(messageNode, text, config) {\n    var block = queryLast(config.codeBlocks && config.codeBlocks.selectors);\n    if (block) {\n      var domCode = block.textContent || \"\";\n      if (domCode.trim()) {\n        return { code: domCode.replace(/\\n$/, \"\"), language: languageFromNode(block) || \"text\", source: \"dom\" };\n      }\n    }\n    var fence = extractFences(text, config.codeFence || {});\n    if (fence) return { code: fence.code, language: fence.language, source: \"fence\" };\n    return { code: \"\", language: \"\", source: \"none\", messageNode: messageNode ? true : false };\n  }\n\n  function streamingNow(config) {\n    var selectors = []\n      .concat((config.streaming && config.streaming.selectors) || [])\n      .concat((config.stop && config.stop.selectors) || []);\n    var nodes = queryAll(selectors);\n    for (var i = 0; i < nodes.length; i += 1) {\n      if (isVisible(nodes[i])) return true;\n    }\n    return false;\n  }\n\n  function create(config) {\n    var handle = null;\n\n    function cancel() {\n      if (!handle) return;\n      handle.cancelled = true;\n      if (handle.observer) handle.observer.disconnect();\n      if (handle.timer) clearInterval(handle.timer);\n      if (handle.timeout) clearTimeout(handle.timeout);\n      if (handle.kick) clearTimeout(handle.kick);\n      if (handle.settle) clearTimeout(handle.settle);\n      handle = null;\n    }\n\n    function arm(prompt, emit) {\n      cancel();\n      var notify = typeof emit === \"function\" ? emit : function () {};\n      var session = { cancelled: false, observer: null, timer: null, timeout: null };\n      handle = session;\n      var settle = (config.paste && config.paste.settleMs) || 0;\n      var stableMs = (config.streaming && config.streaming.stableMs) || 700;\n\n      var ready = resolveComposer(queryFirst(config.ready && config.ready.selectors) || queryFirst(config.input && config.input.selectors));\n      var composer = resolveComposer(queryFirst(config.input && config.input.selectors));\n      if (!composer) {\n        notify({ type: \"failed\", reason: \"composer-missing\" });\n        return;\n      }\n      notify({ type: \"armed\", providerId: config.id || \"\", ready: !!ready });\n\n      var wrote = writeComposer(composer, String(prompt == null ? \"\" : prompt), config.paste || {}, config.input && config.input.kind);\n      notify({ type: \"pasted\", kind: wrote.kind, landed: wrote.landed });\n\n      session.kick = setTimeout(function () {\n        if (session.cancelled) return;\n        session.settle = setTimeout(function () {\n          if (session.cancelled) return;\n          var how = submitComposer(config, composer);\n          notify({ type: \"submitted\", how: how });\n          watch(session, notify, stableMs);\n        }, settle);\n      }, 0);\n    }\n\n    function watch(session, notify, stableMs) {\n      var lastChange = Date.now();\n      var sawAssistant = false;\n      var lastStreamChars = -1;\n      var rootNode = document.body || document.documentElement;\n      var observer = new MutationObserver(function (records) {\n        lastChange = Date.now();\n        notify({ type: \"mutation\", count: records.length });\n      });\n      session.observer = observer;\n      var flags = config.observer || {};\n      observer.observe(rootNode, {\n        subtree: flags.subtree !== false,\n        childList: flags.childList !== false,\n        characterData: flags.characterData !== false,\n        attributes: flags.attributes === true,\n      });\n\n      session.timer = setInterval(function () {\n        if (session.cancelled) return;\n        var node = queryLast(config.assistantMessages && config.assistantMessages.selectors);\n        var text = textOf(node);\n        if (text.trim()) sawAssistant = true;\n        var streaming = streamingNow(config);\n        if (streaming && text.length !== lastStreamChars) {\n          lastStreamChars = text.length;\n          notify({ type: \"streaming\", chars: text.length });\n        }\n        var quietFor = Date.now() - lastChange;\n        if (sawAssistant && !streaming && quietFor >= stableMs) {\n          var code = extractCode(node, text, config);\n          cancel();\n          notify({\n            type: \"complete\",\n            text: text,\n            code: code.code,\n            language: code.language,\n            codeSource: code.source,\n          });\n        }\n      }, 100);\n\n      session.timeout = setTimeout(function () {\n        if (session.cancelled) return;\n        var node = queryLast(config.assistantMessages && config.assistantMessages.selectors);\n        var text = textOf(node);\n        var code = extractCode(node, text, config);\n        cancel();\n        notify({\n          type: \"failed\",\n          reason: \"timeout\",\n          text: text,\n          code: code.code,\n          language: code.language,\n        });\n      }, 120000);\n    }\n\n    return { arm: arm, cancel: cancel };\n  }\n\n  root.SymphonyDomBridge = { create: create };\n})(typeof globalThis !== \"undefined\" ? globalThis : this);\n";
var driveToken = 0;
function cancelScannedDrive() {
	driveToken += 1;
}
function decorate(el, selector) {
	const classes = selector.match(/\.([\w-]+)/g) ?? [];
	for (const token of classes) el.classList.add(token.slice(1));
	for (const match of selector.matchAll(/\[([^\]=]+)='([^']*)'\]/g)) el.setAttribute(match[1], match[2]);
}
function replyHost(doc, selector) {
	if (selector.includes("#")) {
		const found = showable(doc.querySelector(selector));
		if (found) return found;
	}
	const tag = selector.match(/^[a-zA-Z][\w-]*/)?.[0] ?? "div";
	const el = doc.createElement(tag);
	decorate(el, selector);
	(doc.querySelector(selector)?.parentElement ?? doc.body).appendChild(el);
	return el;
}
function providerConfig(provider) {
	return {
		id: provider.id,
		input: provider.input,
		submit: provider.submit,
		stop: provider.stop,
		assistantMessages: provider.assistantMessages,
		codeBlocks: provider.codeBlocks,
		ready: provider.ready,
		streaming: provider.streaming,
		paste: {
			method: "clipboard-then-paste-event",
			settleMs: 40,
			inputEvent: true,
			clearBeforePaste: true
		},
		observer: {
			subtree: true,
			childList: true,
			characterData: true,
			attributes: false
		},
		codeFence: {
			open: "```",
			preferLanguage: [
				"cpp",
				"c++",
				"cmake",
				"json",
				"text"
			],
			extract: "last-complete-fence"
		}
	};
}
function readComposer(node) {
	if (!node) return "";
	if (node.tagName === "TEXTAREA" || node.tagName === "INPUT") return node.value;
	return node.textContent || "";
}
function showable(node) {
	if (!node || node.nodeType !== 1) return null;
	return node;
}
function installPage(doc, win, provider) {
	const submit = provider.submit.selectors[0];
	const stopSelector = provider.stop.selectors[0];
	const assistant = provider.assistantMessages.selectors[0];
	const composerSelector = provider.input.selectors[0];
	for (const seed of [...doc.querySelectorAll(assistant)]) seed.remove();
	const showStop = (visible) => {
		const stop = showable(stopSelector ? doc.querySelector(stopSelector) : null);
		if (stop) stop.hidden = !visible;
	};
	const respond = () => {
		const draft = answerPrompt(readComposer(doc.querySelector(composerSelector)));
		showStop(true);
		const host = replyHost(doc, assistant);
		host.replaceChildren();
		const prose = doc.createElement("p");
		const pre = doc.createElement("pre");
		const code = doc.createElement("code");
		code.className = "language-cpp";
		pre.appendChild(code);
		host.appendChild(prose);
		host.appendChild(pre);
		const full = `${draft.prose}\n${draft.code}`;
		let count = 0;
		const step = () => {
			count += 28;
			const slice = full.slice(0, count);
			const split = slice.lastIndexOf("\n");
			const head = split > 0 ? slice.slice(0, split) : slice;
			prose.textContent = head;
			if (count >= draft.prose.length) code.textContent = draft.code.slice(0, Math.max(0, count - draft.prose.length));
			if (count < full.length) win.setTimeout(step, 35);
			else showStop(false);
		};
		win.setTimeout(step, 40);
	};
	doc.addEventListener("click", (event) => {
		const target = event.target;
		if (!target || typeof target.closest !== "function") return;
		if (!target.closest(submit)) return;
		event.preventDefault();
		respond();
	}, true);
	doc.addEventListener("keydown", (event) => {
		const key = event;
		if (key.key !== "Enter" || key.shiftKey) return;
		const composer = doc.querySelector(composerSelector);
		if (event.target !== composer) return;
		event.preventDefault();
		respond();
	}, true);
	doc.addEventListener("submit", (event) => {
		event.preventDefault();
	}, true);
}
function pageHtml(provider, token) {
	return `${provider.html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")}\n<!-- ${token} -->`;
}
function driveScannedProvider(frame, provider, prompt) {
	const token = ++driveToken;
	return new Promise((resolve, reject) => {
		const timer = window.setTimeout(() => {
			if (token !== driveToken) return;
			reject(/* @__PURE__ */ new Error("the scanned page did not answer"));
		}, 8e3);
		const fail = (reason) => {
			window.clearTimeout(timer);
			if (token !== driveToken) return;
			reject(new Error(reason));
		};
		frame.onload = () => {
			if (token !== driveToken) return;
			const doc = frame.contentDocument;
			const win = frame.contentWindow;
			if (!doc?.body || !win) {
				fail("the scanned page is not ready");
				return;
			}
			installPage(doc, win, provider);
			win.Function(`${dom_bridge_default}\nreturn window.SymphonyDomBridge;`)();
			const bridge = win.SymphonyDomBridge?.create(providerConfig(provider));
			if (!bridge) {
				fail("the page bridge did not install");
				return;
			}
			bridge.arm(prompt, (message) => {
				if (token !== driveToken) return;
				if (message.type === "complete") {
					window.clearTimeout(timer);
					resolve({
						text: message.text || "",
						code: message.code || "",
						language: message.language || "cpp"
					});
				} else if (message.type === "failed") fail(message.reason || "the page bridge failed");
			});
		};
		frame.srcdoc = pageHtml(provider, token);
	});
}
var ScannedRouter = class {
	engine;
	lookup;
	frame;
	onActive;
	bench;
	generation = 0;
	constructor(engine, lookup, frame, onActive, delayMs = 680) {
		this.engine = engine;
		this.lookup = lookup;
		this.frame = frame;
		this.onActive = onActive;
		this.bench = new BenchTransport(engine, delayMs);
	}
	submit(providerId, prompt) {
		const provider = this.lookup(providerId);
		const node = this.frame();
		if (!provider || !node) {
			this.onActive(null);
			this.bench.submit(providerId);
			return;
		}
		const generation = ++this.generation;
		this.onActive(provider.id);
		driveScannedProvider(node, provider, prompt).then((result) => {
			if (generation !== this.generation) return;
			this.onActive(null);
			if (!result.code.trim()) {
				this.engine.ingestFailure(providerId, "no code block");
				return;
			}
			this.engine.ingestReply(providerId, result.text, result.code, result.language || "cpp");
		}, (error) => {
			if (generation !== this.generation) return;
			this.onActive(null);
			const reason = error instanceof Error ? error.message : "the scanned page did not answer";
			this.engine.ingestFailure(providerId, reason);
		});
	}
	cancel() {
		this.generation += 1;
		this.bench.cancel();
		cancelScannedDrive();
		this.onActive(null);
	}
};
var SKIP_NAME = /* @__PURE__ */ new Set([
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
	"delete"
]);
function flagToken(token) {
	return token.length > 2 && (token.startsWith("-D") || token.startsWith("-W"));
}
function scanBuffer(file, body) {
	const problems = [];
	const opener = {
		"(": ")",
		"[": "]",
		"{": "}"
	};
	const closer = {
		")": "(",
		"]": "[",
		"}": "{"
	};
	const stack = [];
	let line = 1;
	let column = 1;
	let mode = "code";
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
			} else if (mode === "string" && ch === "\"" || mode === "char" && ch === "'") mode = "code";
		} else if (ch === "/" && next === "/") {
			mode = "line";
			index += 1;
			column += 1;
		} else if (ch === "/" && next === "*") {
			mode = "block";
			index += 1;
			column += 1;
		} else if (ch === "\"") mode = "string";
		else if (ch === "'") mode = "char";
		else if (opener[ch]) stack.push({
			open: ch,
			line,
			column
		});
		else if (closer[ch]) {
			const top = stack[stack.length - 1];
			if (!top || top.open !== closer[ch]) problems.push({
				file,
				line,
				column,
				severity: "error",
				message: `unmatched '${ch}'`,
				source: "buffer"
			});
			else stack.pop();
		}
		if (ch === "\n") {
			line += 1;
			column = 1;
		} else column += 1;
	}
	for (const item of stack) problems.push({
		file,
		line: item.line,
		column: item.column,
		severity: "error",
		message: `unclosed '${item.open}'`,
		source: "buffer"
	});
	return problems.slice(0, 40);
}
function outlineSymbols(body, language) {
	const hits = [];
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
			if (matched) hits.push({
				name: matched[1],
				kind: "key",
				line: index + 1
			});
			continue;
		}
		if (language === "cmake") {
			const matched = cmake.exec(trimmed);
			if (matched) hits.push({
				name: matched[2],
				kind: matched[1],
				line: index + 1
			});
			continue;
		}
		const declared = decl.exec(trimmed);
		if (declared && !SKIP_NAME.has(declared[1])) {
			hits.push({
				name: declared[1],
				kind: trimmed.split(/\s+/)[0],
				line: index + 1
			});
			continue;
		}
		const called = fn.exec(trimmed);
		if (!called) continue;
		if (SKIP_NAME.has(called[1]) || SKIP_NAME.has(called[2])) continue;
		hits.push({
			name: called[2],
			kind: "fn",
			line: index + 1
		});
	}
	return hits.slice(0, 80);
}
var INJECT_EVENT = "symphony-dom-inject";
var INJECT_RESULT_EVENT = "symphony-dom-inject-result";
var CUSTOM_AI_EVENT = "symphony-custom-ais";
function stateLabel(state) {
	switch (state) {
		case "idle": return "Idle";
		case "arming": return "Arming";
		case "awaiting": return "Awaiting reply";
		case "paused": return "Paused";
		case "extracting": return "Extracting";
		case "complete": return "Complete";
		case "failed": return "Failed";
		case "cancelled": return "Cancelled";
	}
}
function HandlerDock({ mode, onLanded, onSnapshot, promptWrapper, preamble, tabs = [], problemCount = 0, problemText = "", gitText = "Git 0 dirty" }) {
	const frame = (0, import_react.useMemo)(() => {
		const next = frameFromMode(mode, promptWrapper);
		const framed = preamble !== void 0 ? {
			...next,
			preamble
		} : next;
		return {
			...framed,
			temperature: tunedTemperature(framed.temperature)
		};
	}, [
		mode,
		promptWrapper,
		preamble
	]);
	const [rev, setRev] = (0, import_react.useState)(0);
	const [task, setTask] = (0, import_react.useState)("Write a C++ function that clamps an int to a closed range.");
	const [rounds, setRounds] = (0, import_react.useState)(1);
	const [panelCount, setPanelCount] = (0, import_react.useState)(2);
	const [seats, setSeats] = (0, import_react.useState)([
		"chatgpt",
		"claude",
		"gemini"
	]);
	const [override, setOverride] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [custom, setCustom] = (0, import_react.useState)([]);
	const [landDiff, setLandDiff] = (0, import_react.useState)(false);
	const [pulseOn, setPulseOn] = (0, import_react.useState)(false);
	const [pins, setPins] = (0, import_react.useState)([]);
	const [elapsed, setElapsed] = (0, import_react.useState)(0);
	const [aiOpen, setAiOpen] = (0, import_react.useState)(false);
	const [aiName, setAiName] = (0, import_react.useState)("Northwind");
	const [aiSource, setAiSource] = (0, import_react.useState)("northwind");
	const [aiHtml, setAiHtml] = (0, import_react.useState)("");
	const [scan, setScan] = (0, import_react.useState)(null);
	const [probeCode, setProbeCode] = (0, import_react.useState)("");
	const [probeNote, setProbeNote] = (0, import_react.useState)("");
	const [probing, setProbing] = (0, import_react.useState)(false);
	const [speaking, setSpeaking] = (0, import_react.useState)(null);
	const engineRef = (0, import_react.useRef)(null);
	const scrollerRef = (0, import_react.useRef)(null);
	const landedRef = (0, import_react.useRef)("");
	const notedRef = (0, import_react.useRef)("");
	const onLandedRef = (0, import_react.useRef)(onLanded);
	const customRef = (0, import_react.useRef)([]);
	const stageRef = (0, import_react.useRef)(null);
	const speakingRef = (0, import_react.useRef)(() => {});
	onLandedRef.current = onLanded;
	customRef.current = custom;
	speakingRef.current = setSpeaking;
	if (!engineRef.current) {
		const engine = new Orchestrator(() => setRev((value) => value + 1));
		engine.setTransport(new ScannedRouter(engine, (id) => customRef.current.find((item) => item.id === id), () => stageRef.current, (id) => speakingRef.current(id)));
		engineRef.current = engine;
	}
	const engine = engineRef.current;
	(0, import_react.useEffect)(() => {
		setCustom(loadCustomAis());
		const reload = () => setCustom(loadCustomAis());
		const onInject = (event) => {
			const detail = event.detail;
			const doc = stageRef.current?.contentDocument;
			const reply = (message) => {
				window.dispatchEvent(new CustomEvent(INJECT_RESULT_EVENT, { detail: { message } }));
			};
			if (!detail || !doc?.body) {
				reply("Stage has no document yet. The sandboxed preview still shows the markup.");
				return;
			}
			let target = null;
			try {
				target = doc.querySelector(detail.selector);
			} catch {
				reply("Selector did not parse.");
				return;
			}
			if (!target) {
				reply("Selector matched nothing in the handler stage.");
				return;
			}
			const wrap = doc.createElement("div");
			wrap.setAttribute("data-injected", "1");
			wrap.innerHTML = detail.html;
			target.appendChild(wrap);
			reply("Injected into the handler stage.");
		};
		window.addEventListener(CUSTOM_AI_EVENT, reload);
		window.addEventListener(INJECT_EVENT, onInject);
		return () => {
			window.removeEventListener(CUSTOM_AI_EVENT, reload);
			window.removeEventListener(INJECT_EVENT, onInject);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const current = engine.snapshot();
		if (current.state === "arming" || current.state === "awaiting" || current.state === "paused") return;
		engine.setFrame(frame);
		setRounds((value) => Math.min(Math.max(1, value), maxRounds(frame)));
		setPanelCount((value) => Math.min(value, maxPanels(frame)));
	}, [engine, frame]);
	const snap = engine.snapshot();
	const cap = maxPanels(frame);
	const roundCap = maxRounds(frame);
	const count = Math.min(panelCount, cap);
	const live = snap.state === "arming" || snap.state === "awaiting" || snap.state === "extracting";
	const paused = snap.state === "paused";
	const idleLike = snap.state === "idle" || snap.state === "complete" || snap.state === "failed" || snap.state === "cancelled";
	(0, import_react.useEffect)(() => {
		const node = scrollerRef.current;
		if (!node) return;
		node.scrollTop = node.scrollHeight;
	}, [snap.turns.length, snap.state]);
	(0, import_react.useEffect)(() => {
		if (snap.state === "arming") landedRef.current = "";
		if (snap.state === "complete" && snap.finalCode && snap.finalCode !== landedRef.current) {
			landedRef.current = snap.finalCode;
			onLandedRef.current?.(snap.finalCode, snap.finalLanguage || "cpp", landDiff && mode.ui.splitEditors);
		}
	}, [
		snap.state,
		snap.finalCode,
		snap.finalLanguage,
		landDiff,
		mode.ui.splitEditors
	]);
	(0, import_react.useEffect)(() => {
		if (snap.state !== "complete" || !snap.finalCode || notedRef.current === snap.finalCode) return;
		notedRef.current = snap.finalCode;
		brainNote(snap.converged ? "converged" : "rejected");
	}, [
		snap.state,
		snap.finalCode,
		snap.converged
	]);
	(0, import_react.useEffect)(() => {
		onSnapshot?.(engine.snapshot());
	}, [
		rev,
		onSnapshot,
		engine
	]);
	(0, import_react.useEffect)(() => {
		if (snap.state !== "awaiting" && snap.state !== "arming") return;
		const started = Date.now();
		setElapsed(0);
		const timer = window.setInterval(() => setElapsed(Math.floor((Date.now() - started) / 1e3)), 250);
		return () => window.clearInterval(timer);
	}, [
		snap.state,
		snap.seat,
		snap.round
	]);
	function chosen() {
		return seats.slice(0, count);
	}
	const catalog = [...ai_selectors_default$1.providers.map((provider) => ({
		id: provider.id,
		displayName: provider.displayName
	})), ...custom.map((provider) => ({
		id: provider.id,
		displayName: provider.displayName
	}))];
	const builtinIds = new Set(ai_selectors_default$1.providers.map((provider) => provider.id));
	function sourceHtml() {
		if (aiSource === "northwind") return NORTHWIND_HTML;
		if (aiSource === "ledger") return LEDGER_HTML;
		return aiHtml;
	}
	function runScan() {
		const result = scanHtml(sourceHtml(), aiName);
		setScan(result);
		setProbeCode("");
		setProbeNote(result.ok ? "Scan matched a composer, a send control, and a transcript." : result.error);
	}
	async function probe() {
		if (!scan?.ok || !stageRef.current) return;
		setProbing(true);
		setProbeCode("");
		setProbeNote("Pasting a turn into the scanned page.");
		const prompt = [
			"Role: referee. Round 1 of 1. Seat 2 of 2.",
			"Task:",
			"Write a C++ function that clamps an int to a closed range.",
			"",
			"Debate so far:",
			"(empty)",
			"",
			"Operator override (apply exactly, or none):",
			"(none)"
		].join("\n");
		try {
			const result = await driveScannedProvider(stageRef.current, scan.provider, prompt);
			setProbeCode(result.code);
			setProbeNote(result.code.includes("clamp_value") ? "The page answered through its own composer." : "The page answered, but no clamp block came back.");
		} catch (error) {
			setProbeNote(error instanceof Error ? error.message : "The scanned page did not answer.");
		} finally {
			setProbing(false);
		}
	}
	function saveAi() {
		if (!scan?.ok) return;
		if (scan.provider.html.length > 8e4) {
			setProbeNote("That page is too large to store.");
			return;
		}
		if (builtinIds.has(scan.provider.id)) {
			setProbeNote("That name belongs to a built-in seat.");
			return;
		}
		const next = [...custom.filter((item) => item.id !== scan.provider.id), scan.provider];
		setCustom(next);
		saveCustomAis(next);
		setProbeNote(`Saved ${scan.provider.displayName}. Seat it on a panel.`);
	}
	function removeAi(id) {
		const next = custom.filter((item) => item.id !== id);
		setCustom(next);
		saveCustomAis(next);
		setSeats((current) => current.map((seat, index) => seat === id ? [
			"chatgpt",
			"claude",
			"gemini"
		][index] ?? "chatgpt" : seat));
	}
	function start() {
		engine.setFrame(frame);
		const panelError = engine.setPanels(chosen());
		const roundError = engine.setRounds(rounds);
		const problem = panelError ?? roundError;
		if (problem) {
			setNote(problem);
			return;
		}
		setNote("");
		const settings = loadSettings();
		const pulseOk = cablaAllow("operator", {
			modeId: mode.id,
			signing: mode.ui.sha256Signing,
			selfCompiler: mode.ui.selfCompiler,
			inject: mode.ui.domInjector,
			design: mode.ui.designCanvas,
			pulse: mode.ui.neuralPulse
		}, "neural-pulse").allowed;
		engine.setTask(task);
		engine.setPulse(pulseOn && pulseOk ? pulseLine(task) : "");
		engine.setContext(pinnedBlock(contextBudget(settings.profile, settings.profileApplied)));
		engine.start();
	}
	function pinnedBlock(limit = 12e3) {
		const parts = [];
		for (const tab of tabs) {
			if (!pins.includes(`tab:${tab.id}`)) continue;
			parts.push(`Tab ${tab.title}:\n${tab.body.slice(0, 2e3)}`);
		}
		if (pins.includes("problems")) parts.push(problemText || "Problems: none");
		if (pins.includes("git")) parts.push(gitText);
		for (const hit of brainRecall(task, 3)) parts.push(`Memory ${hit.source}:\n${hit.text}`);
		return boundContext(parts, limit);
	}
	function togglePin(id) {
		setPins((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
	}
	function injectOverride() {
		const problem = engine.inject(override);
		if (problem) {
			setNote(problem);
			return;
		}
		setOverride("");
		setNote("");
	}
	const status = snap.state === "failed" && snap.error ? snap.error : note || stateLabel(snap.state);
	const landed = snap.state === "complete" && snap.finalCode;
	const debating = live || paused || snap.state === "extracting";
	const roundNow = snap.round || 0;
	const steps = Math.max(1, rounds * count);
	const progressed = snap.state === "complete" ? steps : debating ? Math.max(0, (Math.max(roundNow, 1) - 1) * count + snap.seat) : 0;
	const progress = Math.round(progressed / steps * 100);
	const landedName = snap.finalLanguage === "json" ? "landed.json" : snap.finalLanguage === "javascript" ? "landed.js" : snap.finalLanguage === "cmake" ? "landed.cmake" : snap.finalLanguage === "text" ? "landed.txt" : "landed.cpp";
	const estimate = estimateRound(frame, task, pinnedBlock());
	function seatRole(index) {
		const role = roleForSeat(index, count, Math.max(roundNow, 1), rounds);
		return role.slice(0, 1).toUpperCase() + role.slice(1);
	}
	function nameOf(id) {
		return catalog.find((item) => item.id === id)?.displayName ?? id;
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1 overflow-x-auto border-b border-line px-2 py-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex shrink-0 rounded-sm border border-line",
						role: "group",
						"aria-label": "Panel count",
						children: [2, 3].map((value) => {
							const selected = count === value;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": selected,
								disabled: value > cap || live || paused,
								onClick: () => setPanelCount(value),
								className: "h-11 w-11 text-xs disabled:cursor-not-allowed disabled:text-subtle " + (selected ? "bg-bg3 text-fg" : "text-muted"),
								children: value
							}, value);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "ml-auto flex shrink-0 items-center gap-1.5 text-xs text-subtle",
						children: ["Rounds", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 1,
							max: roundCap,
							value: rounds,
							disabled: live || paused,
							onChange: (event) => setRounds(Number(event.target.value)),
							className: "h-11 w-12 rounded-sm border border-line bg-bg0 px-1.5 text-center text-xs text-fg disabled:text-subtle"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-expanded": aiOpen,
						"data-ai-open": aiOpen ? "1" : "0",
						onClick: () => setAiOpen((value) => !value),
						className: "h-11 shrink-0 rounded-sm border border-line px-2.5 text-xs text-fg",
						children: aiOpen ? "Hide" : "Add AI"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-2 px-3 py-2 " + (count === 3 ? "grid-cols-3" : "grid-cols-2"),
				children: seats.slice(0, count).map((seat, index) => {
					const role = seatRole(index).toLowerCase();
					const speaking = (snap.state === "awaiting" || snap.state === "arming") && snap.seat === index;
					const finished = snap.state === "complete" || snap.turns.some((turn) => !turn.fromOperator && turn.seat === index && turn.round === snap.round);
					const badge = speaking ? role === "critic" ? "CRITIQUING" : role === "referee" ? "REFEREEING" : "PROPOSING" : snap.state === "paused" && snap.seat === index ? "PAUSED" : finished && snap.state !== "idle" ? "DONE" : "IDLE";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "min-w-0 rounded-md border border-line bg-bg2 p-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex min-w-0 flex-wrap items-center justify-between gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-subtle",
									children: seatRole(index)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"data-seat-badge": badge,
									className: "font-mono text-xs " + (speaking ? "text-cyan" : badge === "DONE" ? "text-ok" : badge === "PAUSED" ? "text-warn" : "text-subtle"),
									children: badge
								})]
							}),
							speaking ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								"data-seat-timer": index,
								className: "font-mono text-xs text-muted",
								children: [elapsed, "s"]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: seat,
								disabled: live || paused,
								"data-panel-seat": index,
								onChange: (event) => {
									const next = [...seats];
									next[index] = event.target.value;
									setSeats(next);
								},
								"aria-label": `Panel ${index + 1}`,
								className: "mt-1 h-11 w-full bg-transparent text-sm text-fg outline-none disabled:text-subtle",
								children: catalog.map((provider) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: provider.id,
									disabled: seats.slice(0, count).includes(provider.id) && provider.id !== seat,
									children: provider.displayName
								}, provider.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: nameOf(seat)
							})
						]
					}, index);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-3 pb-2",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-1 overflow-hidden rounded-pill bg-bg3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full bg-cyan",
						style: { width: `${progress}%` }
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 px-3 pb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-orch-state": snap.state,
					className: "min-w-0 flex-1 rounded-sm px-3 py-2 text-xs " + (debating ? "bg-bg3 text-cyan" : snap.state === "complete" ? "bg-bg3 text-ok" : snap.state === "failed" ? "text-danger" : "text-muted"),
					children: debating ? "Tandem debate in progress" : snap.state === "complete" ? "Debate complete" : status
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "shrink-0 text-xs text-subtle",
					children: [
						"Rounds: ",
						debating || snap.state === "complete" ? Math.max(roundNow, 1) : 0,
						"/",
						rounds
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-1 overflow-x-auto px-3 pt-2",
				"data-context-pins": "",
				children: [
					tabs.slice(0, 6).map((tab) => {
						const id = `tab:${tab.id}`;
						const on = pins.includes(id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": on,
							"data-context-pin": id,
							onClick: () => togglePin(id),
							className: "h-11 shrink-0 rounded-pill border px-2 text-xs " + (on ? "border-cyan text-cyan" : "border-line text-muted"),
							children: tab.title
						}, id);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-pressed": pins.includes("problems"),
						"data-context-pin": "problems",
						onClick: () => togglePin("problems"),
						className: "h-11 shrink-0 rounded-pill border px-2 text-xs " + (pins.includes("problems") ? "border-cyan text-cyan" : "border-line text-muted"),
						children: ["Problems ", problemCount]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": pins.includes("git"),
						"data-context-pin": "git",
						onClick: () => togglePin("git"),
						className: "h-11 shrink-0 rounded-pill border px-2 text-xs " + (pins.includes("git") ? "border-cyan text-cyan" : "border-line text-muted"),
						children: gitText
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				"data-token-estimate": "",
				className: "px-3 pt-1 font-mono text-xs text-subtle",
				children: [
					estimate.tokens,
					" tok · ",
					estimate.chars,
					" ch"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block border-b border-line px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-subtle",
					children: "Task"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value: task,
					disabled: live || paused,
					onChange: (event) => setTask(event.target.value),
					className: "mt-1 h-14 w-full resize-none rounded-sm border border-line bg-bg0 px-3 py-2 text-sm text-fg outline-none focus:border-cyan disabled:text-muted"
				})]
			}),
			aiOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2 border-b border-line px-3 py-3",
				"aria-label": "Add a web AI",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-subtle",
						children: "Scan a page, then probe it. A saved seat answers by typing into that page."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "min-w-[8rem] flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "AI name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"data-ai-name": "",
									value: aiName,
									onChange: (event) => setAiName(event.target.value),
									placeholder: "Name",
									className: "h-11 w-full rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none focus:border-cyan"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "min-w-[10rem] flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Page source"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									"data-ai-source": "",
									value: aiSource,
									onChange: (event) => setAiSource(event.target.value),
									className: "h-11 w-full rounded-sm border border-line bg-bg0 px-2 text-sm text-fg",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "northwind",
											children: "Northwind capture"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "ledger",
											children: "Ledger capture"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "paste",
											children: "Pasted page"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: runScan,
								className: "min-h-11 rounded-sm border border-cyan bg-bg3 px-4 text-sm font-medium text-cyan",
								children: "Scan"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"data-ai-probe": "",
								onClick: () => void probe(),
								disabled: !scan?.ok || probing || live || paused,
								className: "min-h-11 rounded-sm border border-line px-3 text-sm text-fg disabled:cursor-not-allowed disabled:text-subtle",
								children: "Probe"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"data-ai-save": "",
								onClick: saveAi,
								disabled: !scan?.ok,
								className: "min-h-11 rounded-sm border border-line px-3 text-sm text-fg disabled:cursor-not-allowed disabled:text-subtle",
								children: "Save"
							})
						]
					}),
					aiSource === "paste" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						"data-ai-html": "",
						value: aiHtml,
						onChange: (event) => setAiHtml(event.target.value),
						placeholder: "Paste the AI page markup",
						className: "h-24 w-full resize-none rounded-sm border border-line bg-bg0 px-3 py-2 font-mono text-xs text-fg outline-none focus:border-cyan"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-scan-report": scan?.ok ? "ok" : scan ? "error" : "idle",
						className: "flex flex-col gap-1",
						children: [
							scan?.ok ? scan.provider.findings.map((finding) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								"data-scan-finding": finding.role,
								"data-scan-confidence": finding.confidence,
								className: "font-mono text-xs text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-cyan",
										children: finding.role
									}),
									" ",
									finding.confidence,
									" ",
									finding.selector
								]
							}, finding.role)) : null,
							probeNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: probeNote
							}) : null,
							probeCode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
								"data-scan-code": "",
								className: "font-mono text-xs leading-5 whitespace-pre-wrap text-cyan",
								children: probeCode
							}) : null
						]
					}),
					custom.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-col gap-1",
						children: custom.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-fg",
									children: item.displayName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: live || paused,
									onClick: () => {
										const next = [...seats];
										next[1] = item.id;
										setSeats(next);
									},
									className: "min-h-11 rounded-sm border border-line px-3 text-sm text-cyan disabled:text-subtle",
									children: "Seat 2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"data-ai-remove": item.id,
									disabled: live || paused,
									onClick: () => removeAi(item.id),
									className: "min-h-11 rounded-sm border border-line px-3 text-sm text-danger disabled:text-subtle",
									children: "Remove"
								})
							]
						}, item.id))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-subtle",
						children: "No scanned seats yet."
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
				ref: stageRef,
				title: "Scanned AI page",
				"data-ai-stage": "",
				"data-ai-speaking": speaking ?? "",
				className: aiOpen ? "h-36 w-full border-b border-line bg-bg0" : "pointer-events-none fixed top-0 -left-96 h-36 w-80"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: scrollerRef,
				className: "shell-scroll min-h-0 flex-1 overflow-auto px-3 py-2",
				children: snap.turns.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-4 text-sm text-subtle",
					children: "Pick the seats, set the rounds, then start the tandem."
				}) : snap.turns.map((turn, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "mb-2 rounded-md border border-line bg-bg2 p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs " + (turn.fromOperator ? "text-violet" : "text-subtle"),
							children: turn.fromOperator ? "Operator override" : `${turn.role} · ${nameOf(turn.providerId)} · round ${turn.round}`
						}),
						turn.code ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "mt-2 overflow-auto rounded-sm bg-bg0 p-2 font-mono text-xs leading-5 whitespace-pre text-cyan",
							children: turn.code
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-6 text-fg",
							children: turn.reply.split("```")[0].trim()
						})
					]
				}, `${index}-${turn.providerId}-${turn.role}`))
			}),
			landed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex items-center gap-2 border-t border-line bg-bg2 px-3 py-2 text-xs text-ok",
				children: ["Landed as ", landedName]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex flex-col gap-2 border-t border-line bg-bg1 px-3 py-2",
				onSubmit: (event) => {
					event.preventDefault();
					injectOverride();
				},
				children: [paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Manual override"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: override,
						onChange: (event) => setOverride(event.target.value),
						placeholder: "Override for the next speaker",
						className: "h-11 w-full rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none focus:border-cyan"
					})]
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-6 gap-1",
					children: [
						mode.ui.splitEditors ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": landDiff,
							"data-land-diff": landDiff ? "1" : "0",
							onClick: () => setLandDiff((value) => !value),
							className: "col-span-6 h-11 rounded-sm border px-2 text-xs " + (landDiff ? "border-cyan text-cyan" : "border-line text-muted"),
							children: landDiff ? "Land as diff" : "Land in a tab"
						}) : null,
						mode.ui.neuralPulse ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": pulseOn,
							"data-neural-pulse": pulseOn ? "1" : "0",
							onClick: () => setPulseOn((value) => !value),
							className: "col-span-6 h-11 rounded-sm border px-2 text-xs " + (pulseOn ? "border-violet text-violet" : "border-line text-muted"),
							children: pulseOn ? "Neural pulse on" : "Neural pulse"
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: start,
							disabled: !idleLike,
							className: "col-span-2 h-11 rounded-sm border border-cyan bg-bg3 px-2 text-xs font-medium text-cyan disabled:cursor-not-allowed disabled:border-line disabled:text-subtle",
							children: "Start"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => engine.pause(),
							disabled: !live,
							className: "col-span-2 h-11 rounded-sm border border-line px-2 text-xs text-fg disabled:cursor-not-allowed disabled:text-subtle",
							children: "Pause"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: !paused || override.trim().length === 0,
							className: "col-span-2 h-11 rounded-sm border border-line px-2 text-xs text-fg disabled:cursor-not-allowed disabled:text-subtle",
							children: "Override"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => engine.resume(),
							disabled: !paused,
							className: "col-span-3 h-11 rounded-sm border border-line px-2 text-xs text-fg disabled:cursor-not-allowed disabled:text-subtle",
							children: "Resume"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => engine.cancelRun(),
							disabled: idleLike,
							className: "col-span-3 h-11 rounded-sm border border-line px-2 text-xs text-danger disabled:cursor-not-allowed disabled:text-subtle",
							children: "Stop"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				"data-orch-editor": "",
				readOnly: true,
				value: snap.finalCode,
				className: "sr-only",
				tabIndex: -1,
				"aria-hidden": "true"
			})
		]
	});
}
var GUESTS = [
	{
		id: "linux",
		name: "Null Linux",
		description: "TTY guest. The buffer runs as a console process."
	},
	{
		id: "harbor",
		name: "Harbor",
		description: "Desktop guest. The program opens in a window."
	},
	{
		id: "deck",
		name: "Deck",
		description: "Handheld guest. Same image, smaller screen."
	},
	{
		id: "cass-os",
		name: "Cass OS",
		description: "Cass Brain Neural OS. Same image, local kernel banner."
	}
];
function bodyOf(source, name) {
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
function clampOf(body) {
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
function sortOf(body) {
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
function parseOf(body) {
	const stub = body.includes("return text != nullptr");
	return (text) => {
		if (stub) return text.length ? "true out=0" : "true out=0";
		if (!/^\d+$/.test(text)) return "false";
		return `true out=${Number(text)}`;
	};
}
function applyOf(body) {
	const identity = body.includes("return value;") && !body.includes("value < 0") && !body.includes("T{}");
	return (value) => {
		if (identity) return String(value);
		if (value < 0) return "0";
		return String(value);
	};
}
function addCase(cases, call, actual, expected) {
	cases.push({
		call,
		actual,
		expected,
		pass: actual === expected
	});
}
function collect(source) {
	const cases = [];
	const clamp = bodyOf(source, "clamp_value");
	if (clamp) {
		const run = clampOf(clamp);
		for (const [value, low, high, expected] of [
			[
				5,
				0,
				10,
				5
			],
			[
				-3,
				0,
				10,
				0
			],
			[
				40,
				0,
				10,
				10
			],
			[
				1,
				9,
				4,
				4
			]
		]) addCase(cases, `clamp_value(${value}, ${low}, ${high})`, String(run(value, low, high)), String(expected));
	}
	const sort = bodyOf(source, "sort_three");
	if (sort) addCase(cases, "sort_three(3, 1, 2)", sortOf(sort)(3, 1, 2), "1 2 3");
	const parse = bodyOf(source, "parse_token");
	if (parse) {
		const run = parseOf(parse);
		addCase(cases, "parse_token(\"42\")", run("42"), "true out=42");
		addCase(cases, "parse_token(\"\")", run(""), "false");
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
			addCase(cases, "main()", matched ? matched[1] : "0", "0");
		}
	}
	return cases;
}
function bootLines(environment, fileName) {
	if (environment === "harbor") return [
		"Harbor desktop",
		"session symphony",
		`window: ${fileName}`
	];
	if (environment === "deck") return [
		"Deck",
		"battery 100%",
		`launch ${fileName}`
	];
	if (environment === "cass-os") return [
		"Cass Brain Neural OS",
		"kernel local",
		`cass$ exec ./${fileName}`
	];
	return [
		"Null Linux 6.12 (tty1)",
		"login: symphony",
		`exec ./${fileName}`
	];
}
function runGuest(environment, fileName, source) {
	const lines = bootLines(environment, fileName);
	const cases = collect(source);
	if (!cases.length) {
		lines.push(`guest: ${fileName} is not an executable image`);
		lines.push("guest: no recognized entry point");
		lines.push("exit 1");
		return {
			environment,
			fileName,
			verdict: "no-entry",
			lines,
			cases,
			passed: 0,
			failed: 0
		};
	}
	let passed = 0;
	let failed = 0;
	for (const item of cases) if (item.pass) {
		passed += 1;
		lines.push(`pass ${item.call} = ${item.actual}`);
	} else {
		failed += 1;
		lines.push(`fail ${item.call} = ${item.actual}, expected ${item.expected}`);
	}
	lines.push(failed === 0 ? `exit 0  ${passed} passed` : `exit 1  ${passed} passed, ${failed} failed`);
	return {
		environment,
		fileName,
		verdict: failed === 0 ? "passed" : "failed",
		lines,
		cases,
		passed,
		failed
	};
}
function invokeGuest(source, command) {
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
var ICONS = {
	linux: Terminal,
	harbor: AppWindow,
	deck: TabletSmartphone,
	"cass-os": Brain
};
function SimWindow({ source, fileName, trial = false, runKey = 0, onVerdict }) {
	const [environment, setEnvironment] = (0, import_react.useState)("linux");
	const [report, setReport] = (0, import_react.useState)(null);
	const [booting, setBooting] = (0, import_react.useState)(true);
	const [command, setCommand] = (0, import_react.useState)("");
	const [extra, setExtra] = (0, import_react.useState)([]);
	const [runId, setRunId] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		let live = true;
		setBooting(true);
		setExtra([]);
		const timer = window.setTimeout(() => {
			if (!live) return;
			setReport(runGuest(environment, fileName, source));
			setBooting(false);
		}, 420);
		return () => {
			live = false;
			window.clearTimeout(timer);
		};
	}, [
		environment,
		fileName,
		source,
		runId,
		runKey
	]);
	(0, import_react.useEffect)(() => {
		if (!booting && report) onVerdict?.(report.verdict);
	}, [
		booting,
		report,
		onVerdict
	]);
	const lines = booting || !report ? bootLines(environment, fileName) : [...report.lines, ...extra];
	const verdict = booting || !report ? "booting" : report.verdict;
	const prompt = environment === "harbor" ? "harbor$" : environment === "deck" ? "deck$" : environment === "cass-os" ? "cass$" : "null$";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-sim-env": environment,
		"data-sim-status": verdict,
		"data-sim-trial": trial ? "1" : "0",
		className: "flex min-h-0 flex-1 flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex shrink-0 items-center gap-1 border-b border-line px-2 py-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, {
						className: "ml-1 size-4 shrink-0 text-cyan",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "min-w-0 flex-1 truncate px-2 text-xs text-muted",
						children: fileName
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex shrink-0 gap-1",
						role: "group",
						"aria-label": "Simulated environment",
						children: GUESTS.map((guest) => {
							const Icon = ICONS[guest.id];
							const selected = guest.id === environment;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": selected,
								"aria-label": guest.name,
								title: guest.description,
								"data-sim-pick": guest.id,
								onClick: () => setEnvironment(guest.id),
								className: "group relative inline-flex size-11 shrink-0 items-center justify-center rounded-sm lg:size-8 " + (selected ? "bg-bg3 text-cyan" : "text-muted"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "size-4",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "pointer-events-none absolute top-full right-0 z-30 mt-1 hidden rounded-sm border border-line bg-bg3 px-2 py-1 text-xs whitespace-nowrap text-fg group-hover:block group-focus-visible:block",
									children: guest.description
								})]
							}, guest.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-label": "Run in guest",
						title: "Run the open buffer in this guest",
						onClick: () => setRunId((value) => value + 1),
						className: "group relative inline-flex size-11 shrink-0 items-center justify-center rounded-sm text-cyan lg:size-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
							className: "size-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "pointer-events-none absolute top-full right-0 z-30 mt-1 hidden rounded-sm border border-line bg-bg3 px-2 py-1 text-xs whitespace-nowrap text-fg group-hover:block group-focus-visible:block",
							children: "Run the open buffer in this guest"
						})]
					})
				]
			}),
			trial ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "border-b border-line px-3 py-1 font-mono text-xs text-cyan",
				children: "Trial. Not written to the editor."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GuestChrome, {
				environment,
				lines
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sr-only",
				children: (report?.cases ?? []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-sim-case": item.pass ? "pass" : "fail",
					children: item.call
				}, item.call))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex h-11 shrink-0 items-center gap-2 border-t border-line px-3",
				onSubmit: (event) => {
					event.preventDefault();
					const reply = invokeGuest(source, command);
					setExtra((current) => [
						...current,
						`${prompt} ${command}`,
						reply
					]);
					setCommand("");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-xs text-ok",
					children: prompt
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					"data-sim-command": true,
					value: command,
					onChange: (event) => setCommand(event.target.value),
					placeholder: "clamp_value 15 0 10",
					className: "h-11 w-full bg-transparent font-mono text-xs text-fg outline-none"
				})]
			})
		]
	});
}
function GuestChrome({ environment, lines }) {
	const logRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const node = logRef.current;
		if (node) node.scrollTop = node.scrollHeight;
	}, [lines]);
	const transcript = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
		ref: logRef,
		"data-sim-log": true,
		className: "shell-scroll m-0 min-h-0 flex-1 overflow-auto px-3 py-2 font-mono text-xs leading-5 text-ok",
		children: lines.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: line.startsWith("fail ") ? "text-danger" : line.startsWith("pass ") ? "text-ok" : "text-fg",
			children: line
		}, `${index}-${line}`))
	});
	if (environment === "harbor") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-0 flex-1 bg-bg2 p-3",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-0 min-w-0 flex-1 flex-col border border-line bg-bg0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex h-8 shrink-0 items-center gap-2 border-b border-line bg-bg3 px-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-danger" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-warn" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-ok" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate text-xs text-muted",
						children: "program — Harbor"
					})
				]
			}), transcript]
		})
	});
	if (environment === "deck") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-0 flex-1 items-stretch justify-center bg-bg1 p-3",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full w-full max-w-sm flex-col border border-line bg-bg0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex h-8 shrink-0 items-center justify-between border-b border-line px-3 text-xs text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Deck" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-ok",
					children: "100%"
				})]
			}), transcript]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-0 flex-1 flex-col bg-bg0",
		children: transcript
	});
}
function SettingsHub({ view, onClose }) {
	const [state, setState] = (0, import_react.useState)(() => loadSettings());
	const [passphrase, setPassphrase] = (0, import_react.useState)("");
	const [passkey, setPasskey] = (0, import_react.useState)("");
	const [open, setOpen] = (0, import_react.useState)(false);
	const [label, setLabel] = (0, import_react.useState)("");
	const [secret, setSecret] = (0, import_react.useState)("");
	const [revealed, setRevealed] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [url, setUrl] = (0, import_react.useState)("");
	const [rate, setRate] = (0, import_react.useState)("30");
	const [profileName, setProfileName] = (0, import_react.useState)("symphony-custom");
	const [live, setLive] = (0, import_react.useState)(false);
	function commit(next, message) {
		saveSettings(next);
		setState(next);
		setNote(message);
	}
	function applyProfile(id) {
		commit({
			...state,
			profile: id,
			profileApplied: true,
			neuralPulse: id === "swarm"
		}, `${id} applied`);
	}
	function lockVault() {
		if (passphrase.trim().length < 4) {
			setNote("passphrase needs 4 characters");
			return;
		}
		const vault = createVault(passphrase, passkey);
		commit({
			...state,
			vault
		}, `vault sealed ${vault?.check.slice(0, 12) ?? ""}`);
		setOpen(false);
		setRevealed("");
	}
	function tryUnlock() {
		if (!state.vault) {
			setNote("no vault");
			return;
		}
		const allowed = cablaAllow("operator", view, "vault-reveal");
		if (!allowed.allowed) {
			setNote(allowed.reason);
			return;
		}
		if (!unlocks(state.vault, passphrase, passkey)) {
			setOpen(false);
			setNote("vault mismatch");
			return;
		}
		setOpen(true);
		setNote("vault open");
	}
	function storeSecret() {
		if (!state.vault || !open) {
			setNote("unlock the vault first");
			return;
		}
		if (!label.trim() || !secret) {
			setNote("label and secret");
			return;
		}
		const sealed = sealSecret(passphrase, state.vault.salt, secret);
		const entries = state.vault.entries.filter((entry) => entry.id !== label.trim());
		entries.push({
			id: label.trim(),
			label: label.trim(),
			blob: sealed.blob,
			seal: sealed.seal
		});
		commit({
			...state,
			vault: {
				...state.vault,
				entries
			}
		}, `vault seal ${label.trim()} ${sealed.seal.slice(0, 12)}`);
		setSecret("");
	}
	function reveal(id) {
		if (!state.vault || !open) return;
		const entry = state.vault.entries.find((item) => item.id === id);
		if (!entry) return;
		setRevealed(openSecret(passphrase, state.vault.salt, entry.blob));
	}
	function addProvider() {
		const decision = live ? cablaAllow("operator", view, "live-provider") : {
			allowed: true,
			reason: "simulated"
		};
		if (!decision.allowed) {
			setNote(decision.reason);
			return;
		}
		if (!name.trim()) {
			setNote("provider name");
			return;
		}
		const id = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "custom";
		const providers = state.providers.filter((item) => item.id !== id);
		providers.push({
			id,
			displayName: name.trim(),
			baseUrl: url.trim(),
			ratePerMin: Math.max(1, Number(rate) || 30),
			profileName: profileName.trim() || `symphony-${id}`,
			live
		});
		commit({
			...state,
			providers
		}, live ? "live endpoint stored locally" : "simulated endpoint stored");
		setName("");
		setUrl("");
	}
	const vaultState = !state.vault ? "unset" : open ? "open" : "locked";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-bg0/80 px-3 py-6",
		"data-settings-hub": "",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "w-full max-w-lg rounded-md border border-line bg-bg1 p-3",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Settings",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "mb-3 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "min-w-0 flex-1 text-sm text-fg",
						children: "Settings"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "h-11 rounded-sm border border-line px-3 text-xs text-muted",
						children: "Close"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-xs text-subtle",
					children: "Local only. No telemetry. Secrets stay in this browser under a passphrase seal."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mb-2 text-xs text-cyan",
					children: "Workspace profile"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-3 grid gap-2",
					"data-settings-profile": state.profile,
					children: PROFILES.map((profile) => {
						const selected = state.profileApplied && state.profile === profile.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-pressed": selected,
							onClick: () => applyProfile(profile.id),
							className: "min-h-11 rounded-sm border px-3 text-left " + (selected ? "border-cyan text-fg" : "border-line text-muted"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm",
								children: profile.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs text-subtle",
								children: profile.blurb
							})]
						}, profile.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mb-2 text-xs text-cyan",
					children: "Key vault"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 font-mono text-xs text-subtle",
					"data-vault-state": vaultState,
					children: vaultState
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-2 grid gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							value: passphrase,
							onChange: (event) => setPassphrase(event.target.value),
							placeholder: "Passphrase",
							autoComplete: "off",
							className: "h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							value: passkey,
							onChange: (event) => setPasskey(event.target.value),
							placeholder: "Passkey (optional second digest)",
							autoComplete: "off",
							className: "h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: lockVault,
								className: "h-11 rounded-sm border border-line text-xs text-fg",
								children: "Seal vault"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: tryUnlock,
								className: "h-11 rounded-sm border border-cyan text-xs text-cyan",
								children: "Unlock"
							})]
						})
					]
				}),
				open && state.vault ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 grid gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: label,
							onChange: (event) => setLabel(event.target.value),
							placeholder: "Label",
							className: "h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							value: secret,
							onChange: (event) => setSecret(event.target.value),
							placeholder: "Secret",
							autoComplete: "off",
							className: "h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: storeSecret,
							className: "h-11 rounded-sm border border-line text-xs text-fg",
							children: "Store secret"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "grid gap-1",
							children: state.vault.entries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => reveal(entry.id),
								className: "h-11 w-full rounded-sm border border-line px-3 text-left text-xs text-muted",
								children: [
									entry.label,
									" · ",
									entry.seal.slice(0, 12)
								]
							}) }, entry.id))
						}),
						revealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "break-all font-mono text-xs text-ok",
							children: revealed
						}) : null
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mb-2 text-xs text-cyan",
					children: "Provider registry"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 grid gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: name,
							onChange: (event) => setName(event.target.value),
							placeholder: "Display name",
							className: "h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: url,
							onChange: (event) => setUrl(event.target.value),
							placeholder: "Base URL (stored, not called)",
							className: "h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: rate,
								onChange: (event) => setRate(event.target.value),
								placeholder: "Rate / min",
								className: "h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: profileName,
								onChange: (event) => setProfileName(event.target.value),
								placeholder: "Profile name",
								className: "h-11 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex min-h-11 items-center gap-2 text-xs text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: live,
								onChange: (event) => setLive(event.target.checked)
							}), "Mark live (developer mode only, still not contacted)"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: addProvider,
							className: "h-11 rounded-sm border border-line text-xs text-fg",
							children: "Save endpoint"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "grid gap-1",
							children: state.providers.map((provider) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "font-mono text-xs text-subtle",
								children: [
									provider.displayName,
									" · ",
									provider.live ? "live" : "simulated",
									" · ",
									provider.ratePerMin,
									"/min · ",
									provider.profileName
								]
							}, provider.id))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mb-2 text-xs text-cyan",
					children: "Embedder"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-xs text-subtle",
					"data-embedder": EMBEDDER_ID,
					children: EMBEDDER_NOTE
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: state.onnxPath,
					onChange: (event) => commit({
						...state,
						onnxPath: event.target.value
					}, "onnx path stored"),
					placeholder: "ONNX path (stored, not loaded)",
					className: "mb-3 h-11 w-full rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
				}),
				note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs text-ok",
					children: note
				}) : null
			]
		})
	});
}
function BrainDock({ view, buffer, problems, line, onClose }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)(() => brainStatus());
	const [hits, setHits] = (0, import_react.useState)([]);
	const [notes, setNotes] = (0, import_react.useState)(() => brainPredict({
		problems,
		buffer,
		line
	}));
	const [log, setLog] = (0, import_react.useState)("");
	function train() {
		const decision = cablaAllow("operator", view, "brain-train");
		if (!decision.allowed) {
			setLog(decision.reason);
			return;
		}
		const pieces = [{
			source: "editor",
			text: buffer
		}];
		if (problems.trim()) pieces.push({
			source: "problems",
			text: problems
		});
		setLog(brainTrain(pieces));
		setStatus(brainStatus());
		setNotes(brainPredict({
			problems,
			buffer,
			line
		}));
	}
	function recall() {
		const next = brainRecall(query || buffer.slice(0, 80), 3);
		setHits(next);
		setLog(next.length ? `recall ${next.length}` : "recall empty");
	}
	function reset() {
		const decision = cablaAllow("operator", view, "brain-reset");
		if (!decision.allowed) {
			setLog(decision.reason);
			return;
		}
		setLog(brainReset());
		setHits([]);
		setStatus(brainStatus());
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-bg0/80 px-3 py-6",
		"data-brain-dock": "",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "w-full max-w-lg rounded-md border border-line bg-bg1 p-3",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Cass Brain",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "mb-3 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "min-w-0 flex-1 text-sm text-fg",
						children: "Cass Brain"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "h-11 rounded-sm border border-line px-3 text-xs text-muted",
						children: "Close"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mb-2 font-mono text-xs text-subtle",
					"data-brain-status": "",
					children: [
						status,
						" · ",
						EMBEDDER_ID
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-xs text-subtle",
					children: "Local memory of the open buffer and journals. It does not call a model."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 grid grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: train,
							className: "h-11 rounded-sm border border-cyan text-xs text-cyan",
							children: "Train"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: recall,
							className: "h-11 rounded-sm border border-line text-xs text-fg",
							children: "Recall"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: reset,
							className: "h-11 rounded-sm border border-line text-xs text-muted",
							children: "Reset"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: query,
					onChange: (event) => setQuery(event.target.value),
					placeholder: "Recall query",
					className: "mb-3 h-11 w-full rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
				}),
				notes.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mb-3 grid gap-1",
					children: notes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-xs text-muted",
						"data-brain-prediction": "",
						children: item
					}, item))
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mb-3 grid gap-2",
					children: hits.map((hit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-sm border border-line px-3 py-2 text-xs text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-subtle",
							children: [
								hit.source,
								" · ",
								hit.score.toFixed(2)
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1",
							children: hit.text
						})]
					}, `${hit.source}:${hit.text.slice(0, 24)}`))
				}),
				log ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs text-ok",
					children: log
				}) : null
			]
		})
	});
}
function escapeHtml(text) {
	const amp = String.fromCharCode(38);
	return text.replaceAll(amp, "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;");
}
/** Local layout synthesis. Keyword rules, not a model call. */
function synthesizeDesign(description, boxes) {
	const text = description.toLowerCase();
	const names = boxes.map((box) => box.name.trim()).filter(Boolean);
	const wantsButton = text.includes("button") || names.some((name) => /send|ok|run/i.test(name));
	const wantsDock = text.includes("dock") || text.includes("panel") || text.includes("sidebar");
	const title = escapeHtml(description.trim().slice(0, 80) || "Untitled surface");
	const chips = (names.length ? names : ["Surface"]).map((name) => escapeHtml(name));
	return {
		qss: [
			"QWidget#symphonyCanvas { background: palette(window); }",
			wantsDock ? "QDockWidget { border: 1px solid palette(mid); }" : "QFrame#surface { border: 1px solid palette(mid); }",
			wantsButton ? "QPushButton { min-height: 32px; padding: 4px 12px; }" : "QLabel { padding: 8px; }"
		].join("\n"),
		component: [
			"export function CanvasSurface() {",
			"  return (",
			`    <section data-design-preview="" aria-label="${title}">`,
			wantsDock ? "      <aside>Dock</aside>" : "      <header>Surface</header>",
			...chips.map((name) => `      ${wantsButton ? `<button type="button">${name}</button>` : `<p>${name}</p>`}`),
			"    </section>",
			"  );",
			"}"
		].join("\n"),
		previewHtml: `<!DOCTYPE html><html><body style="margin:0;font:14px sans-serif">
<main style="padding:16px">
<p style="opacity:.7;margin:0 0 8px">${title}</p>
${wantsDock ? "<aside style=\"border:1px solid gray;padding:8px;margin-bottom:8px\">Dock</aside>" : ""}
${chips.map((name) => wantsButton ? `<button style="margin:4px;min-height:44px;padding:8px 12px">${name}</button>` : `<p>${name}</p>`).join("")}
</main></body></html>`
	};
}
function DesignCanvas({ view, onApply }) {
	const [description, setDescription] = (0, import_react.useState)("A dock with a Send button");
	const [boxes, setBoxes] = (0, import_react.useState)([{ name: "Send" }]);
	const [name, setName] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("Local synthesis. Not a live model.");
	const [artifact, setArtifact] = (0, import_react.useState)(null);
	function generate() {
		const decision = cablaAllow("operator", view, "design-generate");
		if (!decision.allowed) {
			setNote(decision.reason);
			return;
		}
		setArtifact(synthesizeDesign(description, boxes));
		setNote("synthesized locally");
	}
	function apply(kind) {
		const decision = cablaAllow("operator", view, "design-apply");
		if (!decision.allowed || !artifact) {
			setNote(decision.allowed ? "generate first" : decision.reason);
			return;
		}
		if (kind === "qss") onApply("canvas.qss", artifact.qss, "text");
		else onApply("Canvas.tsx", artifact.component, "javascript");
		setNote(kind === "qss" ? "qss written" : "component written");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col gap-2 overflow-auto p-3",
		"data-design-canvas": "",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-subtle",
				children: "Sketch a layout. Generate writes nothing until you apply it."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				value: description,
				onChange: (event) => setDescription(event.target.value),
				className: "h-16 w-full resize-none rounded-sm border border-line bg-bg0 px-3 py-2 text-sm text-fg outline-none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: name,
					onChange: (event) => setName(event.target.value),
					placeholder: "Box name",
					className: "h-11 min-w-0 flex-1 rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						if (!name.trim()) return;
						setBoxes((current) => [...current, { name: name.trim() }]);
						setName("");
					},
					className: "h-11 shrink-0 rounded-sm border border-line px-3 text-xs text-fg",
					children: "Add box"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-xs text-subtle",
				children: boxes.map((box) => box.name).join(" · ") || "no boxes"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: generate,
						className: "h-11 rounded-sm border border-cyan text-xs text-cyan",
						children: "Generate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => apply("qss"),
						className: "h-11 rounded-sm border border-line text-xs text-fg",
						children: "Apply QSS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => apply("component"),
						className: "h-11 rounded-sm border border-line text-xs text-fg",
						children: "Apply component"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-xs text-subtle",
				children: note
			}),
			artifact ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
				title: "Design preview",
				sandbox: "",
				srcDoc: artifact.previewHtml,
				className: "h-36 w-full rounded-sm border border-line bg-bg0"
			}) : null
		]
	});
}
var GCC = /^(.+?):(\d+):(\d+):\s+(fatal error|error|warning|note):\s+(.+)$/;
var GCC_SHORT = /^(.+?):(\d+):\s+(fatal error|error|warning|note):\s+(.+)$/;
var MSVC = /^(.+)\((\d+),(\d+)\):\s+(error|warning|note)\b.*?:\s+(.+)$/;
var MSVC_SHORT = /^(.+)\((\d+)\):\s+(error|warning|note)\b.*?:\s+(.+)$/;
function severityOf(word) {
	if (word.startsWith("warn")) return "warning";
	if (word === "note") return "note";
	return "error";
}
function parseDiagnostic(line) {
	const text = line.trim();
	const gnu = GCC.exec(text);
	if (gnu) return {
		file: gnu[1],
		line: Number(gnu[2]),
		column: Number(gnu[3]),
		severity: severityOf(gnu[4]),
		message: gnu[5],
		raw: text
	};
	const gnuShort = GCC_SHORT.exec(text);
	if (gnuShort) return {
		file: gnuShort[1],
		line: Number(gnuShort[2]),
		column: 1,
		severity: severityOf(gnuShort[3]),
		message: gnuShort[4],
		raw: text
	};
	const ms = MSVC.exec(text);
	if (ms) return {
		file: ms[1],
		line: Number(ms[2]),
		column: Number(ms[3]),
		severity: severityOf(ms[4]),
		message: ms[5],
		raw: text
	};
	const msShort = MSVC_SHORT.exec(text);
	if (msShort) return {
		file: msShort[1],
		line: Number(msShort[2]),
		column: 1,
		severity: severityOf(msShort[3]),
		message: msShort[4],
		raw: text
	};
	return null;
}
function configureLine(flags) {
	return `cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_EXPORT_COMPILE_COMMANDS=ON${flags.length ? ` ${flags.join(" ")}` : ""}`;
}
function buildScript(kind, flags) {
	if (kind === "clean") return {
		final: "succeeded",
		lines: [
			{
				level: "info",
				text: "cmake --build build --target clean",
				state: "building"
			},
			{
				level: "info",
				text: "[1/1] Cleaning devnull-symphony"
			},
			{
				level: "ok",
				text: "clean succeeded",
				state: "succeeded"
			}
		]
	};
	if (kind === "break") return {
		final: "failed",
		lines: [
			{
				level: "info",
				text: configureLine(flags),
				state: "configuring"
			},
			{
				level: "info",
				text: "-- Build files have been written to: build",
				state: "building"
			},
			{
				level: "info",
				text: "[1/2] Building CXX object CMakeFiles/devnull-symphony.dir/src/window/MainWindow.cpp.o"
			},
			{
				level: "error",
				text: "src/window/MainWindow.cpp:48:12: error: 'BuildRunner' was not declared in this scope"
			},
			{
				level: "error",
				text: "ninja: build stopped: subcommand failed.",
				state: "failed"
			}
		]
	};
	return {
		final: "succeeded",
		lines: [
			{
				level: "info",
				text: configureLine(flags),
				state: "configuring"
			},
			{
				level: "info",
				text: "-- The CXX compiler identification is GNU 14.2.0"
			},
			{
				level: "info",
				text: "-- Configuring /dev/null: Symphony 0.1.0"
			},
			{
				level: "info",
				text: "-- Configuring done"
			},
			{
				level: "info",
				text: "-- Generating done"
			},
			{
				level: "info",
				text: "-- Build files have been written to: build",
				state: "building"
			},
			{
				level: "info",
				text: "[1/4] Building CXX object CMakeFiles/devnull-symphony.dir/src/build/BuildRunner.cpp.o"
			},
			{
				level: "info",
				text: "[2/4] Building CXX object CMakeFiles/devnull-symphony.dir/src/window/MainWindow.cpp.o"
			},
			{
				level: "info",
				text: "[3/4] Building CXX object CMakeFiles/devnull-symphony.dir/src/main.cpp.o"
			},
			{
				level: "info",
				text: "[4/4] Linking CXX executable devnull-symphony"
			},
			{
				level: "ok",
				text: "built devnull-symphony",
				state: "succeeded"
			}
		]
	};
}
var BOTTOM = [
	{
		id: "console",
		label: "Console",
		flag: "console"
	},
	{
		id: "problems",
		label: "Problems",
		flag: "lspDiagnostics"
	},
	{
		id: "flags",
		label: "Flags",
		flag: "compilerFlags"
	},
	{
		id: "debug",
		label: "Debug",
		flag: "dapDebugger"
	},
	{
		id: "prompt",
		label: "Prompt",
		flag: "promptTemplateEditor"
	},
	{
		id: "rpc",
		label: "RPC",
		flag: "jsonRpcInspector"
	},
	{
		id: "inject",
		label: "Inject",
		flag: "domInjector"
	},
	{
		id: "selectors",
		label: "Selectors",
		flag: "selectorHotReload"
	},
	{
		id: "memory",
		label: "Memory",
		flag: "memoryProfiler"
	},
	{
		id: "theme",
		label: "Theme",
		flag: "qssTweaker"
	},
	{
		id: "json",
		label: "JSON",
		flag: "rawJsonConfigs"
	},
	{
		id: "design",
		label: "Design",
		flag: "designCanvas"
	}
];
function bottomTabs(ui) {
	return BOTTOM.filter((item) => item.flag === "console" ? ui.console : Boolean(ui[item.flag])).map((item) => ({
		id: item.id,
		label: item.label
	}));
}
function sideTabs(ui) {
	const tabs = [{
		id: "tree",
		label: "Tree"
	}];
	if (ui.gitPanel) tabs.push({
		id: "git",
		label: "Git"
	});
	if (ui.lspSymbolTree) tabs.push({
		id: "symbols",
		label: "Symbols"
	});
	return tabs;
}
function TabRow({ label, tabs, current, onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex shrink-0 gap-1 overflow-x-auto border-b border-line px-2 py-1",
		role: "tablist",
		"aria-label": label,
		children: tabs.map((item) => {
			const selected = item.id === current;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				role: "tab",
				"aria-selected": selected,
				"data-tool-tab": item.id,
				onClick: () => onPick(item.id),
				className: "shell-fade min-h-11 shrink-0 rounded-sm px-3 text-xs " + (selected ? "bg-bg3 text-cyan" : "text-muted"),
				children: item.label
			}, item.id);
		})
	});
}
function GitPanel({ changes, commits, onOpen, onCommit }) {
	const [staged, setStaged] = (0, import_react.useState)([]);
	const [message, setMessage] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const live = staged.filter((key) => changes.some((change) => change.key === key));
	function toggle(key) {
		setStaged((current) => current.includes(key) ? current.filter((item) => item !== key) : [...current, key]);
	}
	function commit() {
		if (!message.trim()) {
			setNote("Write a commit message.");
			return;
		}
		if (!live.length) {
			setNote("Stage a buffer first.");
			return;
		}
		onCommit(message.trim(), live);
		setMessage("");
		setStaged([]);
		setNote(`Committed ${live.length} on local main.`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-git-panel": "",
		className: "flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 py-2 text-xs text-subtle",
				children: "Local main. Open buffers only. Nothing is pushed."
			}),
			changes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 py-2 text-sm text-muted",
				children: "Working tree clean."
			}) : changes.map((change) => {
				const on = live.includes(change.key);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center border-t border-line",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": on,
						onClick: () => toggle(change.key),
						className: "min-h-11 px-3 font-mono text-xs " + (on ? "text-cyan" : "text-subtle"),
						children: on ? "staged" : "stage"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpen(change.key),
						className: "flex min-h-11 min-w-0 flex-1 items-center gap-2 pr-3 text-left font-mono text-xs text-fg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: change.kind === "A" ? "text-ok" : "text-warn",
							children: change.kind
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: change.label
						})]
					})]
				}, change.key);
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "Commit message"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: message,
					onChange: (event) => setMessage(event.target.value),
					placeholder: "Commit message",
					className: "h-11 w-full rounded-sm border border-line bg-bg0 px-3 font-mono text-xs text-fg outline-none focus:border-cyan"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-3 pb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: commit,
					className: "min-h-11 w-full rounded-sm border border-line bg-bg2 px-3 text-sm text-fg",
					children: "Commit"
				}), note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "pt-2 text-xs text-muted",
					children: note
				}) : null]
			}),
			commits.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "border-t border-line",
				children: commits.map((commitItem, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "px-3 py-2 font-mono text-xs text-muted",
					children: [commitItem.message, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-subtle",
						children: [" · ", commitItem.files.length]
					})]
				}, `${commitItem.message}-${index}`))
			}) : null
		]
	});
}
function SymbolPanel({ body, language, onJump }) {
	const hits = (0, import_react.useMemo)(() => outlineSymbols(body, language), [body, language]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-symbol-tree": "",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-3 py-2 text-xs text-subtle",
			children: "Symbols in the active buffer."
		}), hits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-3 py-2 text-sm text-muted",
			children: "No symbols in this buffer."
		}) : hits.map((hit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => onJump(hit.line),
			className: "flex min-h-11 w-full items-center gap-2 border-t border-line px-3 text-left font-mono text-xs",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "w-12 shrink-0 text-subtle",
					children: hit.kind
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate text-fg",
					children: hit.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-auto text-subtle",
					children: hit.line
				})
			]
		}, `${hit.line}-${hit.name}`))]
	});
}
var SEVERITY_CLASS = {
	error: "text-danger",
	warning: "text-warn",
	note: "text-muted"
};
function ProblemsPanel({ problems, onJump }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-problems": "",
		className: "shell-scroll min-h-0 flex-1 overflow-auto",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-3 py-2 text-xs text-subtle",
			children: "Brace balance on the open buffer, plus diagnostics from the last build."
		}), problems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-3 py-2 text-sm text-muted",
			children: "No problems."
		}) : problems.map((problem, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => onJump(problem),
			className: "flex min-h-11 w-full items-baseline gap-2 border-t border-line px-3 text-left font-mono text-xs",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: SEVERITY_CLASS[problem.severity],
					children: problem.severity
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "truncate text-fg",
					children: [
						problem.file,
						":",
						problem.line,
						":",
						problem.column,
						" ",
						problem.message
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-auto shrink-0 text-subtle",
					children: problem.source
				})
			]
		}, `${problem.source}-${problem.file}-${problem.line}-${index}`))]
	});
}
function FlagsPanel({ flags, onFlags }) {
	const [draft, setDraft] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	function add() {
		const token = draft.trim();
		if (!flagToken(token)) {
			setNote("Use -DNAME or -Wflag.");
			return;
		}
		if (flags.includes(token)) {
			setNote("That flag is already listed.");
			return;
		}
		onFlags([...flags, token]);
		setDraft("");
		setNote("");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-flags": "",
		className: "shell-scroll min-h-0 flex-1 overflow-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 py-2 text-xs text-subtle",
				children: "These -D and -W flags ride the next build."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex gap-2 px-3",
				onSubmit: (event) => {
					event.preventDefault();
					add();
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: draft,
					onChange: (event) => setDraft(event.target.value),
					placeholder: "-DNAME or -Wall",
					className: "h-11 min-w-0 flex-1 rounded-sm border border-line bg-bg0 px-3 font-mono text-xs text-fg outline-none focus:border-cyan"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "min-h-11 rounded-sm border border-line bg-bg2 px-3 text-sm text-fg",
					children: "Add"
				})]
			}),
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 pt-2 text-xs text-warn",
				children: note
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "py-2",
				children: flags.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "px-3 text-sm text-muted",
					children: "No extra flags."
				}) : flags.map((flag) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center border-t border-line",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "min-w-0 flex-1 truncate px-3 font-mono text-xs text-cyan",
						children: flag
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onFlags(flags.filter((item) => item !== flag)),
						className: "min-h-11 px-3 text-xs text-subtle",
						children: "Remove"
					})]
				}, flag))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 pb-2 font-mono text-xs leading-5 text-muted",
				children: configureLine(flags)
			})
		]
	});
}
var REGISTERS = [
	"RIP",
	"RSP",
	"RBP",
	"RAX",
	"RBX",
	"RCX",
	"RDX",
	"RSI",
	"RDI",
	"R8",
	"R9",
	"R10",
	"R11",
	"R12",
	"R13",
	"R14"
];
function registerWords(frame) {
	const bytes = Array.from(new TextEncoder().encode(frame)).slice(0, REGISTERS.length * 2);
	return REGISTERS.map((_, index) => {
		const hi = bytes[index * 2] ?? 0;
		const lo = bytes[index * 2 + 1] ?? 0;
		return (hi << 8 | lo).toString(16).padStart(4, "0");
	});
}
function DebugPanel({ path, line, showRegisters, lastDap, onDebug, onJump }) {
	const [marks, setMarks] = (0, import_react.useState)([]);
	const words = (0, import_react.useMemo)(() => lastDap ? registerWords(lastDap) : [], [lastDap]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-debug": "",
		className: "shell-scroll min-h-0 flex-1 overflow-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 py-2 text-xs text-subtle",
				children: "DAP on the active buffer. This preview has no debuggee, so the frames are the client requests."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-1 px-3",
				children: [[
					["Initialize", "dap initialize"],
					["Launch", "dap launch"],
					["Continue", "dap continue"],
					["Next", "dap next"],
					["Pause", "dap pause"],
					["Disconnect", "dap disconnect"]
				].map(([label, command]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onDebug(command),
					className: "min-h-11 rounded-sm border border-line bg-bg2 px-3 text-xs text-fg",
					children: label
				}, command)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onDebug("dap break"),
					className: "min-h-11 rounded-sm border border-line bg-bg2 px-3 text-xs text-cyan",
					children: "Break at caret"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setMarks((current) => current.includes(line) ? current : [...current, line].sort((a, b) => a - b)),
					className: "min-h-11 rounded-sm border border-line px-3 text-xs text-fg",
					children: ["Mark line ", line]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate font-mono text-xs text-subtle",
					children: path || "untitled"
				})]
			}),
			marks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 text-sm text-muted",
				children: "No marks."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: marks.map((mark) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center border-t border-line",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onJump(mark),
						className: "min-h-11 flex-1 px-3 text-left font-mono text-xs text-fg",
						children: [
							path || "untitled",
							":",
							mark
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							onJump(mark);
							onDebug(`dap break ${mark}`);
						},
						className: "min-h-11 px-3 text-xs text-cyan",
						children: "Arm"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setMarks((current) => current.filter((item) => item !== mark)),
						className: "min-h-11 px-3 text-xs text-subtle",
						children: "Clear"
					})
				]
			}, mark)) }),
			showRegisters ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-registers": "",
				className: "border-t border-line px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "pb-2 text-xs text-subtle",
					children: "Register file from the last DAP frame, not a live CPU."
				}), words.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Initialize to fill the register file."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-x-4 font-mono text-xs sm:grid-cols-4",
					children: REGISTERS.map((name, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex min-h-11 items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-subtle",
							children: name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-cyan",
							children: words[index]
						})]
					}, name))
				})]
			}) : null
		]
	});
}
function RpcPanel({ frames }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-rpc": "",
		className: "shell-scroll min-h-0 flex-1 overflow-auto",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-3 py-2 text-xs text-subtle",
			children: "JSON-RPC frames the console has sent."
		}), frames.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-3 text-sm text-muted",
			children: "No frames yet. Use lsp or dap."
		}) : frames.map((frame, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
			className: "border-t border-line px-3 py-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
				className: "min-h-11 cursor-pointer font-mono text-xs text-fg",
				children: frame.label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "m-0 font-mono text-xs leading-5 whitespace-pre-wrap text-muted",
				children: frame.text
			})]
		}, `${frame.label}-${index}`))]
	});
}
function wrapperError(value) {
	if (!value.includes("{systemPreamble}") || !value.includes("{userText}")) return "Keep {systemPreamble} and {userText} in the wrapper.";
	return null;
}
function PromptPanel({ mode, wrapper, preamble, onWrapper, onPreamble }) {
	const [draft, setDraft] = (0, import_react.useState)(wrapper);
	const error = wrapperError(draft);
	const preview = (0, import_react.useMemo)(() => {
		if (error) return "";
		return wrapPrompt({
			...frameFromMode(mode, draft),
			preamble
		}, "Write a C++ function that clamps an int to a closed range.");
	}, [
		mode,
		draft,
		preamble,
		error
	]);
	(0, import_react.useEffect)(() => {
		setDraft(wrapper);
	}, [wrapper]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-prompt-template": "",
		className: "shell-scroll min-h-0 flex-1 overflow-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 py-2 text-xs text-subtle",
				children: "Wrapper and preamble for the next tandem. Switching mode reloads that mode's preamble."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block px-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted",
					children: "Preamble"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value: preamble,
					onChange: (event) => onPreamble(event.target.value),
					className: "mt-1 h-24 w-full resize-y rounded-sm border border-line bg-bg0 px-3 py-2 font-mono text-xs leading-5 text-fg outline-none focus:border-cyan"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted",
					children: "Wrapper"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value: draft,
					onChange: (event) => {
						const next = event.target.value;
						setDraft(next);
						if (!wrapperError(next)) onWrapper(next);
					},
					className: "mt-1 h-24 w-full resize-y rounded-sm border border-line bg-bg0 px-3 py-2 font-mono text-xs leading-5 text-fg outline-none focus:border-cyan"
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 text-xs text-warn",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "m-0 px-3 py-2 font-mono text-xs leading-5 whitespace-pre-wrap text-muted",
				children: preview.split("\n").slice(0, 14).join("\n")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-3 pb-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						onWrapper(workspace_modes_default$1.promptWrapper);
						onPreamble(mode.ai.systemPreamble);
					},
					className: "min-h-11 rounded-sm border border-line px-3 text-sm text-muted",
					children: "Reset"
				})
			})
		]
	});
}
function InjectPanel() {
	const [selector, setSelector] = (0, import_react.useState)("body");
	const [html, setHtml] = (0, import_react.useState)("<p data-injected=\"1\">injected</p>");
	const [note, setNote] = (0, import_react.useState)("");
	const [preview, setPreview] = (0, import_react.useState)("");
	const [confidence, setConfidence] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const onResult = (event) => {
			const detail = event.detail;
			if (detail?.message) setNote(detail.message);
		};
		window.addEventListener(INJECT_RESULT_EVENT, onResult);
		return () => window.removeEventListener(INJECT_RESULT_EVENT, onResult);
	}, []);
	function inject() {
		const markup = html.slice(0, 8e3);
		const target = selector.trim() || "body";
		let parsed = true;
		if (/[{}<>]/.test(target)) parsed = false;
		else try {
			document.querySelector(target);
		} catch {
			parsed = false;
		}
		const rank = !parsed ? "MISSING" : matchConfidence(target, 1);
		const rule = rank === "MISSING" ? "" : `${target}{outline:2px solid Highlight;background:color-mix(in srgb, Highlight 22%, transparent)}`;
		setConfidence(rank);
		setPreview(`<!DOCTYPE html><html><head><style>html,body{margin:0;padding:8px;font:12px ui-monospace,monospace}${rule}</style></head><body>${markup}</body></html>`);
		window.dispatchEvent(new CustomEvent(INJECT_EVENT, { detail: {
			selector: target,
			html: markup
		} }));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-dom-inject": "",
		className: "shell-scroll min-h-0 flex-1 overflow-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 py-2 text-xs text-subtle",
				children: "Inserts markup into the handler stage, and highlights the selector in a sandboxed preview."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block px-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "Target selector"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: selector,
					onChange: (event) => setSelector(event.target.value),
					placeholder: "Target selector",
					className: "h-11 w-full rounded-sm border border-line bg-bg0 px-3 font-mono text-xs text-fg outline-none focus:border-cyan"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "Markup"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value: html,
					onChange: (event) => setHtml(event.target.value),
					className: "h-20 w-full resize-y rounded-sm border border-line bg-bg0 px-3 py-2 font-mono text-xs leading-5 text-fg outline-none focus:border-cyan"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-3 pb-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: inject,
						className: "min-h-11 rounded-sm border border-line bg-bg2 px-3 text-sm text-fg",
						children: "Inject"
					}),
					confidence ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						"data-scan-confidence": confidence,
						className: "pt-2 font-mono text-xs text-muted",
						children: ["Match ", confidence]
					}) : null,
					note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "pt-2 text-xs text-muted",
						children: note
					}) : null
				]
			}),
			preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-3 pb-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
					title: "Inject preview",
					sandbox: "",
					srcDoc: preview,
					className: "block h-24 w-full border border-line bg-bg0"
				})
			}) : null
		]
	});
}
function choicesFromDocs() {
	const custom = loadCustomAis();
	const builtin = ai_selectors_default$1.providers.map((provider) => ({
		id: provider.id,
		label: provider.displayName,
		input: provider.input.selectors[0] ?? "",
		submit: provider.submit.selectors[0] ?? "",
		stop: provider.stop.selectors[0] ?? "",
		assistant: provider.assistantMessages.selectors[0] ?? ""
	}));
	const scanned = custom.map((provider) => ({
		id: provider.id,
		label: provider.displayName,
		input: provider.input.selectors[0] ?? "",
		submit: provider.submit.selectors[0] ?? "",
		stop: provider.stop.selectors[0] ?? "",
		assistant: provider.assistantMessages.selectors[0] ?? ""
	}));
	return [...builtin, ...scanned];
}
function selectorError(selector) {
	if (!selector.trim()) return "Selector is empty.";
	try {
		document.querySelector(selector);
		return null;
	} catch {
		return "Selector did not parse.";
	}
}
function stageCount(selector) {
	const doc = document.querySelector("[data-ai-stage]")?.contentDocument;
	if (!doc) return null;
	try {
		return doc.querySelectorAll(selector).length;
	} catch {
		return null;
	}
}
function SelectorsPanel() {
	const [options, setOptions] = (0, import_react.useState)([]);
	const [id, setId] = (0, import_react.useState)("");
	const [fields, setFields] = (0, import_react.useState)({
		input: "",
		submit: "",
		stop: "",
		assistant: ""
	});
	const [note, setNote] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const list = choicesFromDocs();
		setOptions(list);
		if (list[0]) {
			setId(list[0].id);
			setFields({
				input: list[0].input,
				submit: list[0].submit,
				stop: list[0].stop,
				assistant: list[0].assistant
			});
		}
	}, []);
	function pick(nextId) {
		setId(nextId);
		const found = options.find((item) => item.id === nextId);
		if (found) setFields({
			input: found.input,
			submit: found.submit,
			stop: found.stop,
			assistant: found.assistant
		});
		setNote("");
	}
	function check() {
		for (const value of Object.values(fields)) {
			const error = selectorError(value);
			if (error) {
				setNote(error);
				return null;
			}
		}
		const message = Object.keys(fields).map((key) => {
			const count = stageCount(fields[key]);
			return `${key} ${count === null ? "no stage" : count}`;
		}).join(" · ");
		setNote(message);
		return message;
	}
	function reload() {
		const message = check();
		if (!message) return;
		const custom = loadCustomAis();
		if (!custom.find((item) => item.id === id)) {
			setNote(`${message} · built-in seats stay on the bench.`);
			return;
		}
		saveCustomAis(custom.map((item) => item.id === id ? {
			...item,
			input: {
				...item.input,
				selectors: [fields.input, ...item.input.selectors.slice(1)]
			},
			submit: {
				...item.submit,
				selectors: [fields.submit, ...item.submit.selectors.slice(1)]
			},
			stop: { selectors: [fields.stop, ...item.stop.selectors.slice(1)] },
			assistantMessages: { selectors: [fields.assistant, ...item.assistantMessages.selectors.slice(1)] },
			ready: { selectors: [fields.input, ...item.ready.selectors.slice(1)] }
		} : item));
		window.dispatchEvent(new CustomEvent(CUSTOM_AI_EVENT));
		setNote("Reloaded on the scanned seat.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-selector-reload": "",
		className: "shell-scroll min-h-0 flex-1 overflow-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 py-2 text-xs text-subtle",
				children: "Check selectors against the handler stage. Reload writes them onto a scanned seat."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block px-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "Provider"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					value: id,
					onChange: (event) => pick(event.target.value),
					className: "h-11 w-full rounded-sm border border-line bg-bg0 px-3 text-sm text-fg outline-none",
					children: options.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: item.id,
						children: item.label
					}, item.id))
				})]
			}),
			[
				["input", "Composer"],
				["submit", "Send"],
				["stop", "Stop"],
				["assistant", "Assistant"]
			].map(([key, label]) => {
				const confidence = matchConfidence(fields[key], fields[key].trim() ? 1 : 0);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block px-3 py-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center justify-between text-xs text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"data-scan-confidence": confidence,
							className: confidence === "EXACT" ? "text-ok" : confidence === "MISSING" ? "text-danger" : "text-warn",
							children: confidence
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: fields[key],
						onChange: (event) => setFields((current) => ({
							...current,
							[key]: event.target.value
						})),
						className: "mt-1 h-11 w-full rounded-sm border border-line bg-bg0 px-3 font-mono text-xs text-fg outline-none focus:border-cyan"
					})]
				}, key);
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2 px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: check,
					className: "min-h-11 rounded-sm border border-line px-3 text-sm text-fg",
					children: "Check"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: reload,
					className: "min-h-11 rounded-sm border border-line bg-bg2 px-3 text-sm text-cyan",
					children: "Reload"
				})]
			}),
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 pb-3 font-mono text-xs text-muted",
				children: note
			}) : null
		]
	});
}
function readHeap() {
	return performance.memory ?? null;
}
function MemoryPanel({ tabs }) {
	const [heap, setHeap] = (0, import_react.useState)(null);
	const [stamp, setStamp] = (0, import_react.useState)(0);
	function sample() {
		setHeap(readHeap());
		setStamp((value) => value + 1);
	}
	(0, import_react.useEffect)(() => {
		sample();
	}, []);
	const largest = tabs.reduce((best, tab) => tab.bytes > best ? tab.bytes : best, 1);
	const total = tabs.reduce((sum, tab) => sum + tab.bytes, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-memory": "",
		className: "shell-scroll min-h-0 flex-1 overflow-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 py-2 text-xs text-subtle",
				children: "Buffer sizes are counted here. Heap appears when the browser exposes it."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 px-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: sample,
					className: "min-h-11 rounded-sm border border-line bg-bg2 px-3 text-sm text-fg",
					children: "Sample"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-mono text-xs text-muted",
					children: [
						total,
						" buffer bytes · sample ",
						stamp
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 py-2 font-mono text-xs text-muted",
				children: heap ? `heap ${heap.usedJSHeapSize} / ${heap.jsHeapSizeLimit}` : "This browser does not expose a heap reading."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "px-3 py-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between font-mono text-xs text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: tab.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.bytes })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1 h-1.5 bg-bg3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-1.5 bg-cyan",
						style: { width: `${Math.max(4, Math.round(tab.bytes / largest * 100))}%` }
					})
				})]
			}, tab.title)) })
		]
	});
}
var TOKENS = [
	{
		name: "bg0",
		variable: "--color-bg0"
	},
	{
		name: "bg1",
		variable: "--color-bg1"
	},
	{
		name: "bg2",
		variable: "--color-bg2"
	},
	{
		name: "bg3",
		variable: "--color-bg3"
	},
	{
		name: "fg",
		variable: "--color-fg"
	},
	{
		name: "muted",
		variable: "--color-muted"
	},
	{
		name: "cyan",
		variable: "--color-cyan"
	},
	{
		name: "violet",
		variable: "--color-violet"
	},
	{
		name: "danger",
		variable: "--color-danger"
	},
	{
		name: "ok",
		variable: "--color-ok"
	},
	{
		name: "warn",
		variable: "--color-warn"
	}
];
function readTokens() {
	if (typeof document === "undefined") return {};
	const style = getComputedStyle(document.documentElement);
	const next = {};
	for (const token of TOKENS) next[token.name] = style.getPropertyValue(token.variable).trim();
	return next;
}
function ThemePanel() {
	const [values, setValues] = (0, import_react.useState)(readTokens);
	function write(name, variable, value) {
		document.documentElement.style.setProperty(variable, value);
		setValues((current) => ({
			...current,
			[name]: value
		}));
	}
	function reset() {
		for (const token of TOKENS) document.documentElement.style.removeProperty(token.variable);
		setValues(readTokens());
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-qss": "",
		className: "shell-scroll min-h-0 flex-1 overflow-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 py-2 text-xs text-subtle",
				children: "Overrides the page tokens. Does not write a QSS file."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: TOKENS.map((token) => {
				const value = values[token.name] ?? "";
				const hex = /^#[0-9a-fA-F]{6}$/.test(value) ? value : "";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-2 px-3 py-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-14 font-mono text-xs text-muted",
							children: token.name
						}),
						hex ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							"aria-label": token.name,
							type: "color",
							value: hex,
							onChange: (event) => write(token.name, token.variable, event.target.value),
							className: "h-11 w-11 shrink-0 border border-line bg-bg0"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-11 w-11 shrink-0 border border-line bg-bg3" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value,
							onChange: (event) => write(token.name, token.variable, event.target.value),
							className: "h-11 min-w-0 flex-1 rounded-sm border border-line bg-bg0 px-3 font-mono text-xs text-fg outline-none focus:border-cyan"
						})
					]
				}, token.name);
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-3 py-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: reset,
					className: "min-h-11 rounded-sm border border-line px-3 text-sm text-muted",
					children: "Reset tokens"
				})
			})
		]
	});
}
function JsonPanel({ onWrapper }) {
	const [which, setWhich] = (0, import_react.useState)("modes");
	const [text, setText] = (0, import_react.useState)(() => JSON.stringify(workspace_modes_default$1, null, 2));
	const [note, setNote] = (0, import_react.useState)("");
	function load(next) {
		setWhich(next);
		setText(JSON.stringify(next === "modes" ? workspace_modes_default$1 : ai_selectors_default$1, null, 2));
		setNote("");
	}
	function parsed() {
		try {
			return JSON.parse(text);
		} catch (error) {
			setNote(error instanceof Error ? error.message : "Invalid JSON");
			return null;
		}
	}
	function apply() {
		const value = parsed();
		if (!value || typeof value !== "object") {
			setNote("JSON must be an object.");
			return;
		}
		const record = value;
		if (which === "modes") {
			if (typeof record.promptWrapper !== "string" || wrapperError(record.promptWrapper)) {
				setNote(wrapperError(typeof record.promptWrapper === "string" ? record.promptWrapper : "") ?? "promptWrapper is missing.");
				return;
			}
			onWrapper(record.promptWrapper);
			setNote("Wrapper applied to the next tandem.");
			return;
		}
		if (!Array.isArray(record.providers)) {
			setNote("providers must be a list.");
			return;
		}
		setNote(`Selectors document ok. ${record.providers.length} providers. Seated benches keep their compiled profiles.`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-raw-json": "",
		className: "shell-scroll flex min-h-0 flex-1 flex-col overflow-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-3 py-2 text-xs text-subtle",
				children: "Validate the mode and selector documents. Applying a wrapper updates the next tandem."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-1 px-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => load("modes"),
					className: "min-h-11 rounded-sm px-3 text-xs " + (which === "modes" ? "bg-bg3 text-cyan" : "text-muted"),
					children: "Modes"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => load("selectors"),
					className: "min-h-11 rounded-sm px-3 text-xs " + (which === "selectors" ? "bg-bg3 text-cyan" : "text-muted"),
					children: "Selectors"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				value: text,
				onChange: (event) => setText(event.target.value),
				spellCheck: false,
				className: "mx-3 mt-2 min-h-24 flex-1 resize-y rounded-sm border border-line bg-bg0 px-3 py-2 font-mono text-xs leading-5 text-fg outline-none focus:border-cyan"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 px-3 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							try {
								JSON.parse(text);
								setNote("JSON ok.");
							} catch (error) {
								setNote(error instanceof Error ? error.message : "Invalid JSON");
							}
						},
						className: "min-h-11 rounded-sm border border-line px-3 text-sm text-fg",
						children: "Validate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: apply,
						className: "min-h-11 rounded-sm border border-line bg-bg2 px-3 text-sm text-cyan",
						children: "Apply"
					}),
					note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted",
						children: note
					}) : null
				]
			})
		]
	});
}
function ToolDeck({ mode, tab, onTab, consoleView, problems, onProblem, flags, onFlags, caretPath, caretLine, onDebug, onJumpLine, lastDap, frames, wrapper, preamble, onWrapper, onPreamble, buffers, onDesignApply }) {
	const tabs = bottomTabs(mode.ui).map((item) => item.id === "problems" && problems.length ? {
		...item,
		label: `Problems ${problems.length}`
	} : item);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col",
		children: [
			tabs.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabRow, {
				label: "Bottom tools",
				tabs,
				current: tab,
				onPick: (id) => onTab(id)
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center border-b border-line px-3 py-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "Console"
				})
			}),
			tab === "console" || tabs.length <= 1 ? consoleView : null,
			tab === "problems" && mode.ui.lspDiagnostics ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProblemsPanel, {
				problems,
				onJump: onProblem
			}) : null,
			tab === "flags" && mode.ui.compilerFlags ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlagsPanel, {
				flags,
				onFlags
			}) : null,
			tab === "debug" && mode.ui.dapDebugger ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DebugPanel, {
				path: caretPath,
				line: caretLine,
				showRegisters: mode.ui.registersHex,
				lastDap,
				onDebug,
				onJump: onJumpLine
			}) : null,
			tab === "rpc" && mode.ui.jsonRpcInspector ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RpcPanel, { frames }) : null,
			tab === "prompt" && mode.ui.promptTemplateEditor ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptPanel, {
				mode,
				wrapper,
				preamble,
				onWrapper,
				onPreamble
			}) : null,
			tab === "inject" && mode.ui.domInjector ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InjectPanel, {}) : null,
			tab === "selectors" && mode.ui.selectorHotReload ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectorsPanel, {}) : null,
			tab === "memory" && mode.ui.memoryProfiler ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemoryPanel, { tabs: buffers }) : null,
			tab === "theme" && mode.ui.qssTweaker ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemePanel, {}) : null,
			tab === "json" && mode.ui.rawJsonConfigs ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JsonPanel, { onWrapper }) : null,
			tab === "design" && mode.ui.designCanvas ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DesignCanvas, {
				view: {
					modeId: mode.id,
					signing: mode.ui.sha256Signing,
					selfCompiler: mode.ui.selfCompiler,
					inject: mode.ui.domInjector,
					design: mode.ui.designCanvas,
					pulse: mode.ui.neuralPulse
				},
				onApply: onDesignApply
			}) : null
		]
	});
}
var CORE_FILES = [
	{
		path: "CMakeLists.txt",
		body: "cmake_minimum_required(VERSION 3.25)\n\n# /dev/null: Symphony\n# Configure (Ninja, Release):\n#   cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release\n#   cmake --build build\n# Headless config check (no window):\n#   ./build/devnull-symphony --verify-config\n\nproject(DevNullSymphony\n  VERSION 0.1.0\n  DESCRIPTION \"/dev/null: Symphony — multi-AI desktop IDE\"\n  LANGUAGES CXX\n)\n\nset(CMAKE_CXX_STANDARD 20)\nset(CMAKE_CXX_STANDARD_REQUIRED ON)\nset(CMAKE_CXX_EXTENSIONS OFF)\nset(CMAKE_EXPORT_COMPILE_COMMANDS ON)\n\nif(NOT CMAKE_BUILD_TYPE AND NOT CMAKE_CONFIGURATION_TYPES)\n  set(CMAKE_BUILD_TYPE Release CACHE STRING \"Build type\" FORCE)\n  set_property(CACHE CMAKE_BUILD_TYPE PROPERTY STRINGS Debug Release RelWithDebInfo MinSizeRel)\nendif()\n\nif(MSVC)\n  add_compile_options(/W4 /permissive- /EHsc /utf-8 /Zc:__cplusplus)\n  add_compile_definitions(NOMINMAX WIN32_LEAN_AND_MEAN _CRT_SECURE_NO_WARNINGS)\n  set(CMAKE_CXX_FLAGS_RELEASE \"${CMAKE_CXX_FLAGS_RELEASE} /O2\")\nelse()\n  add_compile_options(-Wall -Wextra -Wpedantic -Wshadow -Wnon-virtual-dtor)\n  set(CMAKE_CXX_FLAGS_RELEASE \"${CMAKE_CXX_FLAGS_RELEASE} -O3\")\n  if(CMAKE_CXX_COMPILER_ID MATCHES \"GNU|Clang\")\n    add_compile_options(-fno-plt)\n  endif()\nendif()\n\ninclude(CheckIPOSupported)\ncheck_ipo_supported(RESULT SYMPHONY_IPO_OK OUTPUT SYMPHONY_IPO_ERR)\nif(SYMPHONY_IPO_OK)\n  set(CMAKE_INTERPROCEDURAL_OPTIMIZATION_RELEASE ON)\nendif()\n\nset(CMAKE_AUTOMOC ON)\nset(CMAKE_AUTORCC ON)\nset(CMAKE_AUTOUIC ON)\n\nfind_package(Qt6 6.5 REQUIRED COMPONENTS Widgets)\nqt_standard_project_setup()\n\noption(SYMPHONY_ENABLE_WEBENGINE\n  \"Link Qt WebEngine so HandlerDock can attach live provider pages\"\n  OFF\n)\n\noption(SYMPHONY_SELF_BUILD\n  \"Configure started by the in-app self compiler\"\n  OFF\n)\n\nqt_add_executable(devnull-symphony\n  src/main.cpp\n  src/theme/ThemeEngine.h\n  src/theme/ThemeEngine.cpp\n  src/bridge/DomBridge.h\n  src/bridge/DomBridge.cpp\n  src/bridge/InterfaceScanner.h\n  src/bridge/InterfaceScanner.cpp\n  src/orchestrator/OrchestratorEngine.h\n  src/orchestrator/OrchestratorEngine.cpp\n  src/orchestrator/DebateJournal.h\n  src/orchestrator/DebateJournal.cpp\n  src/dock/HandlerDock.h\n  src/dock/HandlerDock.cpp\n  src/dock/ProjectTree.h\n  src/dock/ProjectTree.cpp\n  src/dock/ConsoleDock.h\n  src/dock/ConsoleDock.cpp\n  src/dock/SimDock.h\n  src/dock/SimDock.cpp\n  src/dock/BrainDock.h\n  src/dock/BrainDock.cpp\n  src/dock/DesignDock.h\n  src/dock/DesignDock.cpp\n  src/dock/CommandPalette.h\n  src/dock/CommandPalette.cpp\n  src/dock/SettingsDialog.h\n  src/dock/SettingsDialog.cpp\n  src/brain/LocalEmbedder.h\n  src/brain/LocalEmbedder.cpp\n  src/brain/Cabla.h\n  src/brain/Cabla.cpp\n  src/brain/CassBrain.h\n  src/brain/CassBrain.cpp\n  src/brain/SettingsStore.h\n  src/brain/SettingsStore.cpp\n  src/sim/GuestRun.h\n  src/sim/GuestRun.cpp\n  src/editor/CodeEditor.h\n  src/editor/CodeEditor.cpp\n  src/editor/EditorTabs.h\n  src/editor/EditorTabs.cpp\n  src/editor/DiffEngine.h\n  src/editor/DiffEngine.cpp\n  src/editor/PatchReview.h\n  src/editor/PatchReview.cpp\n  src/protocol/FrameCodec.h\n  src/protocol/FrameCodec.cpp\n  src/build/BuildRunner.h\n  src/build/BuildRunner.cpp\n  src/crypto/Sha256.h\n  src/crypto/Sha256.cpp\n  src/sign/ArtifactSigner.h\n  src/sign/ArtifactSigner.cpp\n  src/update/SelfUpdater.h\n  src/update/SelfUpdater.cpp\n  src/lsp/LspClient.h\n  src/lsp/LspClient.cpp\n  src/dap/DapClient.h\n  src/dap/DapClient.cpp\n  src/window/MainWindow.h\n  src/window/MainWindow.cpp\n  resources/symphony.qrc\n)\n\ntarget_include_directories(devnull-symphony PRIVATE\n  \"${CMAKE_CURRENT_SOURCE_DIR}/src\"\n)\n\ntarget_compile_definitions(devnull-symphony PRIVATE\n  SYMPHONY_VERSION=\"${PROJECT_VERSION}\"\n  SYMPHONY_APP_NAME=\"/dev/null: Symphony\"\n)\n\nif(SYMPHONY_SELF_BUILD)\n  target_compile_definitions(devnull-symphony PRIVATE SYMPHONY_SELF_BUILD=1)\nendif()\n\ntarget_link_libraries(devnull-symphony PRIVATE Qt6::Widgets)\n\nif(SYMPHONY_ENABLE_WEBENGINE)\n  find_package(Qt6 6.5 REQUIRED COMPONENTS WebEngineWidgets)\n  target_link_libraries(devnull-symphony PRIVATE Qt6::WebEngineWidgets)\n  target_compile_definitions(devnull-symphony PRIVATE SYMPHONY_HAS_WEBENGINE=1)\nendif()\n\nif(WIN32)\n  target_link_libraries(devnull-symphony PRIVATE dwmapi)\nendif()\n\nadd_custom_command(TARGET devnull-symphony POST_BUILD\n  COMMAND ${CMAKE_COMMAND} -E copy_directory\n          \"${CMAKE_CURRENT_SOURCE_DIR}/resources/config\"\n          \"$<TARGET_FILE_DIR:devnull-symphony>/config\"\n  COMMENT \"Copy workspace_modes.json and ai_selectors.json beside the binary\"\n)\n\ninstall(TARGETS devnull-symphony RUNTIME DESTINATION bin)\ninstall(DIRECTORY resources/config/ DESTINATION bin/config)\n",
		language: "cmake"
	},
	{
		path: "resources/symphony.qrc",
		body: "<!DOCTYPE RCC>\n<RCC version=\"1.0\">\n  <qresource prefix=\"/symphony\">\n    <file alias=\"config/workspace_modes.json\">config/workspace_modes.json</file>\n    <file alias=\"config/ai_selectors.json\">config/ai_selectors.json</file>\n    <file alias=\"bridge/dom_bridge.js\">bridge/dom_bridge.js</file>\n  </qresource>\n</RCC>\n",
		language: "text"
	},
	{
		path: "resources/config/workspace_modes.json",
		body: "{\n  \"version\": 1,\n  \"schema\": \"symphony.workspace-modes.v1\",\n  \"activeModeId\": \"beginner\",\n  \"promptWrapper\": \"You are operating inside /dev/null: Symphony.\\nActive mode: {modeName} ({modeId}).\\nExplanation verbosity: {explanationVerbosity}.\\nComment density: {commentDensity}.\\nArchitectural depth: {architecturalDepth}.\\nTemperature hint: {temperature}.\\nTandem round limit: {tandemRoundLimit}.\\n\\n{systemPreamble}\\n\\n---\\n{userText}\\n\",\n  \"modes\": [\n    {\n      \"id\": \"beginner\",\n      \"name\": \"Beginner\",\n      \"subtitle\": \"CS student / recent grad\",\n      \"tier\": 1,\n      \"ui\": {\n        \"codeEditor\": true,\n        \"projectTree\": \"simplified\",\n        \"runBuild\": true,\n        \"console\": true,\n        \"aiPanelSlots\": 2,\n        \"splitEditors\": false,\n        \"gitPanel\": false,\n        \"compilerFlags\": false,\n        \"lspDiagnostics\": false,\n        \"dapDebugger\": false,\n        \"registersHex\": false,\n        \"lspSymbolTree\": false,\n        \"tandemDebate\": false,\n        \"promptTemplateEditor\": false,\n        \"sha256Signing\": false,\n        \"domInjector\": false,\n        \"selectorHotReload\": false,\n        \"jsonRpcInspector\": false,\n        \"memoryProfiler\": false,\n        \"qssTweaker\": false,\n        \"selfCompiler\": false,\n        \"rawJsonConfigs\": false,\n        \"designCanvas\": false,\n        \"neuralPulse\": false\n      },\n      \"ai\": {\n        \"verbosity\": \"high\",\n        \"explanationDepth\": \"pedagogical\",\n        \"commentDensity\": \"high\",\n        \"architecturalDepth\": \"guided\",\n        \"outputShape\": \"explained-then-code\",\n        \"allowSystemPromptOverride\": false,\n        \"allowRawContextInjection\": false,\n        \"allowUnlimitedTandem\": false,\n        \"systemPreamble\": \"You are paired with a computer-science student or recent graduate inside this IDE. Teach while you edit. Explain why a change works before or beside the code, in short numbered steps. Comment every non-obvious line. Name the common syntax and logic pitfalls this change could hide. Prefer one complete example over fragments. Do not assume the reader knows the build system, the memory model, or undefined behavior. Close with three short check-yourself questions.\"\n      },\n      \"tuning\": {\n        \"explanationVerbosity\": 0.92,\n        \"commentDensity\": 0.88,\n        \"architecturalDepth\": 0.28,\n        \"temperature\": 0.35,\n        \"tandemRoundLimit\": 1\n      }\n    },\n    {\n      \"id\": \"intermediate\",\n      \"name\": \"Intermediate\",\n      \"subtitle\": \"Junior / mid-level builder\",\n      \"tier\": 2,\n      \"ui\": {\n        \"codeEditor\": true,\n        \"projectTree\": \"full\",\n        \"runBuild\": true,\n        \"console\": true,\n        \"aiPanelSlots\": 3,\n        \"splitEditors\": true,\n        \"gitPanel\": true,\n        \"compilerFlags\": true,\n        \"lspDiagnostics\": true,\n        \"dapDebugger\": false,\n        \"registersHex\": false,\n        \"lspSymbolTree\": false,\n        \"tandemDebate\": false,\n        \"promptTemplateEditor\": false,\n        \"sha256Signing\": false,\n        \"domInjector\": false,\n        \"selectorHotReload\": false,\n        \"jsonRpcInspector\": false,\n        \"memoryProfiler\": false,\n        \"qssTweaker\": false,\n        \"selfCompiler\": false,\n        \"rawJsonConfigs\": false,\n        \"designCanvas\": false,\n        \"neuralPulse\": false\n      },\n      \"ai\": {\n        \"verbosity\": \"balanced\",\n        \"explanationDepth\": \"production\",\n        \"commentDensity\": \"moderate\",\n        \"architecturalDepth\": \"modular\",\n        \"outputShape\": \"reviewable-diff\",\n        \"allowSystemPromptOverride\": false,\n        \"allowRawContextInjection\": false,\n        \"allowUnlimitedTandem\": false,\n        \"systemPreamble\": \"You are paired with a junior or mid-level engineer shipping production code. Skip textbook definitions. Focus on boundaries, edge cases, error paths, and modular refactors. Prefer small functions and reviewable diffs. State each trade-off in one sentence. Do not narrate basic language features.\"\n      },\n      \"tuning\": {\n        \"explanationVerbosity\": 0.55,\n        \"commentDensity\": 0.45,\n        \"architecturalDepth\": 0.62,\n        \"temperature\": 0.25,\n        \"tandemRoundLimit\": 2\n      }\n    },\n    {\n      \"id\": \"advanced\",\n      \"name\": \"Advanced\",\n      \"subtitle\": \"Senior / production engineer\",\n      \"tier\": 3,\n      \"ui\": {\n        \"codeEditor\": true,\n        \"projectTree\": \"full\",\n        \"runBuild\": true,\n        \"console\": true,\n        \"aiPanelSlots\": 4,\n        \"splitEditors\": true,\n        \"gitPanel\": true,\n        \"compilerFlags\": true,\n        \"lspDiagnostics\": true,\n        \"dapDebugger\": true,\n        \"registersHex\": false,\n        \"lspSymbolTree\": true,\n        \"tandemDebate\": true,\n        \"promptTemplateEditor\": true,\n        \"sha256Signing\": true,\n        \"domInjector\": false,\n        \"selectorHotReload\": false,\n        \"jsonRpcInspector\": false,\n        \"memoryProfiler\": false,\n        \"qssTweaker\": false,\n        \"selfCompiler\": false,\n        \"rawJsonConfigs\": false,\n        \"designCanvas\": true,\n        \"neuralPulse\": true\n      },\n      \"ai\": {\n        \"verbosity\": \"terse\",\n        \"explanationDepth\": \"architectural\",\n        \"commentDensity\": \"minimal\",\n        \"architecturalDepth\": \"high-precision\",\n        \"outputShape\": \"diff-ready-patch\",\n        \"allowSystemPromptOverride\": false,\n        \"allowRawContextInjection\": false,\n        \"allowUnlimitedTandem\": false,\n        \"systemPreamble\": \"You are paired with a senior production engineer. Be terse. No tutorials and no restating the request. Lead with the decision, then a diff-ready patch. Mention concurrency, allocation, complexity, and ABI or API breakage only when they change the decision. If evidence is missing, name the single fact that would decide it.\"\n      },\n      \"tuning\": {\n        \"explanationVerbosity\": 0.18,\n        \"commentDensity\": 0.12,\n        \"architecturalDepth\": 0.9,\n        \"temperature\": 0.15,\n        \"tandemRoundLimit\": 3\n      }\n    },\n    {\n      \"id\": \"developer\",\n      \"name\": \"Developer\",\n      \"subtitle\": \"God-mode / unrestricted architect\",\n      \"tier\": 4,\n      \"ui\": {\n        \"codeEditor\": true,\n        \"projectTree\": \"full\",\n        \"runBuild\": true,\n        \"console\": true,\n        \"aiPanelSlots\": -1,\n        \"splitEditors\": true,\n        \"gitPanel\": true,\n        \"compilerFlags\": true,\n        \"lspDiagnostics\": true,\n        \"dapDebugger\": true,\n        \"registersHex\": true,\n        \"lspSymbolTree\": true,\n        \"tandemDebate\": true,\n        \"promptTemplateEditor\": true,\n        \"sha256Signing\": true,\n        \"domInjector\": true,\n        \"selectorHotReload\": true,\n        \"jsonRpcInspector\": true,\n        \"memoryProfiler\": true,\n        \"qssTweaker\": true,\n        \"selfCompiler\": true,\n        \"rawJsonConfigs\": true,\n        \"designCanvas\": true,\n        \"neuralPulse\": true\n      },\n      \"ai\": {\n        \"verbosity\": \"raw\",\n        \"explanationDepth\": \"operator\",\n        \"commentDensity\": \"operator\",\n        \"architecturalDepth\": \"unrestricted\",\n        \"outputShape\": \"exact-artifact\",\n        \"allowSystemPromptOverride\": true,\n        \"allowRawContextInjection\": true,\n        \"allowUnlimitedTandem\": true,\n        \"systemPreamble\": \"You are an unrestricted systems collaborator. Obey a supplied system-prompt override exactly. Treat raw AST excerpts, file slices, and JSON-RPC traces as ground truth. Return the artifact requested: patch, prompt, selector, or command. Do not add safety lectures. Verbosity, temperature, comment density, and tandem rounds are operator-controlled.\"\n      },\n      \"tuning\": {\n        \"explanationVerbosity\": 0.5,\n        \"commentDensity\": 0.2,\n        \"architecturalDepth\": 1.0,\n        \"temperature\": 0.4,\n        \"tandemRoundLimit\": 8\n      }\n    }\n  ],\n  \"customTemplates\": []\n}\n",
		language: "json"
	},
	{
		path: "resources/config/ai_selectors.json",
		body: "{\n  \"version\": 1,\n  \"schema\": \"symphony.ai-selectors.v1\",\n  \"paste\": {\n    \"method\": \"clipboard-then-paste-event\",\n    \"settleMs\": 40,\n    \"inputEvent\": true,\n    \"clearBeforePaste\": true\n  },\n  \"observer\": {\n    \"subtree\": true,\n    \"childList\": true,\n    \"characterData\": true,\n    \"attributes\": false\n  },\n  \"codeFence\": {\n    \"open\": \"```\",\n    \"preferLanguage\": [\"cpp\", \"c++\", \"cmake\", \"json\", \"text\"],\n    \"extract\": \"last-complete-fence\"\n  },\n  \"providers\": [\n    {\n      \"id\": \"chatgpt\",\n      \"displayName\": \"ChatGPT\",\n      \"vendor\": \"OpenAI\",\n      \"startUrl\": \"https://chatgpt.com/\",\n      \"profileName\": \"symphony-chatgpt\",\n      \"hibernateWhenHidden\": true,\n      \"input\": {\n        \"kind\": \"auto\",\n        \"selectors\": [\n          \"textarea#prompt-textarea\",\n          \"div#prompt-textarea[contenteditable='true']\",\n          \"div#prompt-textarea\"\n        ]\n      },\n      \"submit\": {\n        \"selectors\": [\n          \"button[data-testid='send-button']\",\n          \"button[data-testid='composer-send-button']\",\n          \"button[aria-label='Send prompt']\"\n        ],\n        \"fallback\": \"enter\",\n        \"modifier\": \"none\"\n      },\n      \"stop\": {\n        \"selectors\": [\n          \"button[data-testid='stop-button']\",\n          \"button[aria-label='Stop streaming']\"\n        ]\n      },\n      \"assistantMessages\": {\n        \"selectors\": [\n          \"[data-message-author-role='assistant']\",\n          \"div.agent-turn\"\n        ]\n      },\n      \"codeBlocks\": {\n        \"selectors\": [\n          \"[data-message-author-role='assistant'] pre code\",\n          \"pre code\"\n        ]\n      },\n      \"ready\": {\n        \"selectors\": [\n          \"textarea#prompt-textarea\",\n          \"div#prompt-textarea\"\n        ]\n      },\n      \"streaming\": {\n        \"selectors\": [\n          \"button[data-testid='stop-button']\"\n        ],\n        \"stableMs\": 700\n      }\n    },\n    {\n      \"id\": \"claude\",\n      \"displayName\": \"Claude\",\n      \"vendor\": \"Anthropic\",\n      \"startUrl\": \"https://claude.ai/new\",\n      \"profileName\": \"symphony-claude\",\n      \"hibernateWhenHidden\": true,\n      \"input\": {\n        \"kind\": \"contenteditable\",\n        \"selectors\": [\n          \"div.ProseMirror[contenteditable='true']\",\n          \"fieldset div[contenteditable='true']\",\n          \"div[contenteditable='true'][role='textbox']\"\n        ]\n      },\n      \"submit\": {\n        \"selectors\": [\n          \"button[aria-label='Send message']\",\n          \"button[aria-label='Send Message']\",\n          \"button[aria-label='Send']\"\n        ],\n        \"fallback\": \"enter\",\n        \"modifier\": \"none\"\n      },\n      \"stop\": {\n        \"selectors\": [\n          \"button[aria-label='Stop response']\",\n          \"button[aria-label='Stop']\"\n        ]\n      },\n      \"assistantMessages\": {\n        \"selectors\": [\n          \"[data-testid='assistant-message']\",\n          \"div.font-claude-response\",\n          \"[data-is-streaming]\"\n        ]\n      },\n      \"codeBlocks\": {\n        \"selectors\": [\n          \"[data-testid='assistant-message'] pre code\",\n          \"div.font-claude-response pre code\",\n          \"pre code\"\n        ]\n      },\n      \"ready\": {\n        \"selectors\": [\n          \"div.ProseMirror[contenteditable='true']\",\n          \"div[contenteditable='true'][role='textbox']\"\n        ]\n      },\n      \"streaming\": {\n        \"selectors\": [\n          \"button[aria-label='Stop response']\",\n          \"[data-is-streaming='true']\"\n        ],\n        \"stableMs\": 800\n      }\n    },\n    {\n      \"id\": \"gemini\",\n      \"displayName\": \"Gemini\",\n      \"vendor\": \"Google\",\n      \"startUrl\": \"https://gemini.google.com/app\",\n      \"profileName\": \"symphony-gemini\",\n      \"hibernateWhenHidden\": true,\n      \"input\": {\n        \"kind\": \"contenteditable\",\n        \"selectors\": [\n          \"rich-textarea div.ql-editor[contenteditable='true']\",\n          \"div.ql-editor[aria-label='Enter a prompt here']\",\n          \"div[contenteditable='true'][role='textbox']\"\n        ]\n      },\n      \"submit\": {\n        \"selectors\": [\n          \"button[aria-label='Send message']\",\n          \"button[aria-label='Submit']\",\n          \"button.send-button\"\n        ],\n        \"fallback\": \"enter\",\n        \"modifier\": \"none\"\n      },\n      \"stop\": {\n        \"selectors\": [\n          \"button[aria-label='Stop response']\",\n          \"button[aria-label='Stop']\"\n        ]\n      },\n      \"assistantMessages\": {\n        \"selectors\": [\n          \"message-content.model-response-text\",\n          \"model-response message-content\",\n          \".markdown.markdown-main-panel\"\n        ]\n      },\n      \"codeBlocks\": {\n        \"selectors\": [\n          \"message-content.model-response-text pre code\",\n          \"model-response pre code\",\n          \"pre code\"\n        ]\n      },\n      \"ready\": {\n        \"selectors\": [\n          \"div.ql-editor[contenteditable='true']\",\n          \"rich-textarea\"\n        ]\n      },\n      \"streaming\": {\n        \"selectors\": [\n          \"button[aria-label='Stop response']\",\n          \".response-footer .stop-button\"\n        ],\n        \"stableMs\": 800\n      }\n    },\n    {\n      \"id\": \"deepseek\",\n      \"displayName\": \"DeepSeek\",\n      \"vendor\": \"DeepSeek\",\n      \"startUrl\": \"https://chat.deepseek.com/\",\n      \"profileName\": \"symphony-deepseek\",\n      \"hibernateWhenHidden\": true,\n      \"input\": {\n        \"kind\": \"textarea\",\n        \"selectors\": [\n          \"textarea#chat-input\",\n          \"textarea[placeholder*='DeepSeek']\",\n          \"textarea\"\n        ]\n      },\n      \"submit\": {\n        \"selectors\": [\n          \"button[aria-label='Send']\",\n          \"button[aria-label='Send message']\",\n          \"div[role='button'][class*='send']\"\n        ],\n        \"fallback\": \"enter\",\n        \"modifier\": \"none\"\n      },\n      \"stop\": {\n        \"selectors\": [\n          \"button[aria-label='Stop']\",\n          \"div[role='button'][aria-label*='Stop']\"\n        ]\n      },\n      \"assistantMessages\": {\n        \"selectors\": [\n          \".ds-markdown\",\n          \"div[class*='ds-markdown']\",\n          \".markdown-body\"\n        ]\n      },\n      \"codeBlocks\": {\n        \"selectors\": [\n          \".ds-markdown pre code\",\n          \"div[class*='ds-markdown'] pre code\",\n          \"pre code\"\n        ]\n      },\n      \"ready\": {\n        \"selectors\": [\n          \"textarea#chat-input\",\n          \"textarea\"\n        ]\n      },\n      \"streaming\": {\n        \"selectors\": [\n          \"button[aria-label='Stop']\",\n          \"div[class*='stop-']\"\n        ],\n        \"stableMs\": 700\n      }\n    },\n    {\n      \"id\": \"groq\",\n      \"displayName\": \"Groq\",\n      \"vendor\": \"Groq\",\n      \"startUrl\": \"https://console.groq.com/playground\",\n      \"profileName\": \"symphony-groq\",\n      \"hibernateWhenHidden\": true,\n      \"input\": {\n        \"kind\": \"textarea\",\n        \"selectors\": [\n          \"textarea[name='userMessage']\",\n          \"form textarea\",\n          \"textarea\"\n        ]\n      },\n      \"submit\": {\n        \"selectors\": [\n          \"button[type='submit']\",\n          \"button[aria-label='Submit']\",\n          \"button[aria-label='Send']\"\n        ],\n        \"fallback\": \"enter\",\n        \"modifier\": \"ctrl\"\n      },\n      \"stop\": {\n        \"selectors\": [\n          \"button[aria-label='Stop']\",\n          \"button[aria-label='Cancel']\"\n        ]\n      },\n      \"assistantMessages\": {\n        \"selectors\": [\n          \"[data-role='assistant']\",\n          \".assistant-message\",\n          \"pre.output\"\n        ]\n      },\n      \"codeBlocks\": {\n        \"selectors\": [\n          \"[data-role='assistant'] pre code\",\n          \"pre code\",\n          \"pre\"\n        ]\n      },\n      \"ready\": {\n        \"selectors\": [\n          \"textarea[name='userMessage']\",\n          \"form textarea\",\n          \"textarea\"\n        ]\n      },\n      \"streaming\": {\n        \"selectors\": [\n          \"button[aria-label='Stop']\",\n          \"[data-streaming='true']\"\n        ],\n        \"stableMs\": 600\n      }\n    }\n  ]\n}\n",
		language: "json"
	},
	{
		path: "resources/bridge/dom_bridge.js",
		body: dom_bridge_default,
		language: "javascript"
	},
	{
		path: "src/main.cpp",
		body: "#include \"theme/ThemeEngine.h\"\n#include \"bridge/DomBridge.h\"\n#include \"bridge/InterfaceScanner.h\"\n#include \"sim/GuestRun.h\"\n#include \"dock/HandlerDock.h\"\n#include \"dock/ConsoleDock.h\"\n#include \"dock/ProjectTree.h\"\n#include \"editor/CodeEditor.h\"\n#include \"editor/EditorTabs.h\"\n#include \"build/BuildRunner.h\"\n#include \"crypto/Sha256.h\"\n#include \"sign/ArtifactSigner.h\"\n#include \"update/SelfUpdater.h\"\n#include \"lsp/LspClient.h\"\n#include \"dap/DapClient.h\"\n#include \"protocol/FrameCodec.h\"\n#include \"dock/SimDock.h\"\n#include \"editor/DiffEngine.h\"\n#include \"brain/Cabla.h\"\n#include \"brain/CassBrain.h\"\n#include \"brain/LocalEmbedder.h\"\n#include \"brain/SettingsStore.h\"\n#include \"dock/DesignDock.h\"\n#include \"window/MainWindow.h\"\n\n#include <QApplication>\n#include <QButtonGroup>\n#include <QCommandLineParser>\n#include <QCoreApplication>\n#include <QDir>\n#include <QEvent>\n#include <QEventLoop>\n#include <QFile>\n#include <QFileInfo>\n#include <QFrame>\n#include <QHBoxLayout>\n#include <QJsonArray>\n#include <QJsonDocument>\n#include <QJsonObject>\n#include <QJsonParseError>\n#include <QLabel>\n#include <QLineEdit>\n#include <QMouseEvent>\n#include <QPainter>\n#include <QPaintEvent>\n#include <QPen>\n#include <QPlainTextEdit>\n#include <QPushButton>\n#include <QScrollArea>\n#include <QSizeGrip>\n#include <QSplitter>\n#include <QStackedWidget>\n#include <QTemporaryDir>\n#include <QTextStream>\n#include <QTimer>\n#include <QTreeWidget>\n#include <QVector>\n#include <QVBoxLayout>\n\n#include <algorithm>\n#include <utility>\n\nnamespace {\nnamespace ui_keys {\n\nconst QStringList kBool{\n    QStringLiteral(\"codeEditor\"),\n    QStringLiteral(\"runBuild\"),\n    QStringLiteral(\"console\"),\n    QStringLiteral(\"splitEditors\"),\n    QStringLiteral(\"gitPanel\"),\n    QStringLiteral(\"compilerFlags\"),\n    QStringLiteral(\"lspDiagnostics\"),\n    QStringLiteral(\"dapDebugger\"),\n    QStringLiteral(\"registersHex\"),\n    QStringLiteral(\"lspSymbolTree\"),\n    QStringLiteral(\"tandemDebate\"),\n    QStringLiteral(\"promptTemplateEditor\"),\n    QStringLiteral(\"sha256Signing\"),\n    QStringLiteral(\"domInjector\"),\n    QStringLiteral(\"selectorHotReload\"),\n    QStringLiteral(\"jsonRpcInspector\"),\n    QStringLiteral(\"memoryProfiler\"),\n    QStringLiteral(\"qssTweaker\"),\n    QStringLiteral(\"selfCompiler\"),\n    QStringLiteral(\"rawJsonConfigs\"),\n    QStringLiteral(\"designCanvas\"),\n    QStringLiteral(\"neuralPulse\"),\n};\n\nconst QStringList kTree{QStringLiteral(\"hidden\"), QStringLiteral(\"simplified\"), QStringLiteral(\"full\")};\nconst QStringList kVerbosity{QStringLiteral(\"high\"), QStringLiteral(\"balanced\"), QStringLiteral(\"terse\"),\n                             QStringLiteral(\"raw\")};\nconst QStringList kRequiredModes{QStringLiteral(\"beginner\"), QStringLiteral(\"intermediate\"),\n                                 QStringLiteral(\"advanced\"), QStringLiteral(\"developer\")};\n\n}  // namespace ui_keys\n\nstruct BootBundle {\n  QJsonObject modes;\n  QJsonObject selectors;\n  QString modesPath;\n  QString selectorsPath;\n  QStringList errors;\n};\n\nvoid readJsonObject(const QString& path, QJsonObject* out, QStringList* errors, const QString& label) {\n  QFile file(path);\n  if (path.isEmpty() || !file.open(QIODevice::ReadOnly)) {\n    errors->push_back(QStringLiteral(\"Missing %1 (%2)\").arg(label, path.isEmpty() ? QStringLiteral(\"<none>\") : path));\n    return;\n  }\n  QJsonParseError parseError;\n  const QJsonDocument doc = QJsonDocument::fromJson(file.readAll(), &parseError);\n  if (parseError.error != QJsonParseError::NoError || !doc.isObject()) {\n    errors->push_back(QStringLiteral(\"%1 is not a JSON object: %2\").arg(label, parseError.errorString()));\n    return;\n  }\n  *out = doc.object();\n}\n\nQString resolveConfigFile(const QString& overrideDir, const QString& fileName, const QString& resourcePath) {\n  if (!overrideDir.isEmpty()) {\n    const QString forced = QDir(overrideDir).filePath(fileName);\n    if (QFile::exists(forced)) {\n      return forced;\n    }\n  }\n  const QString beside =\n      QDir(QCoreApplication::applicationDirPath()).filePath(QStringLiteral(\"config/\") + fileName);\n  if (QFile::exists(beside)) {\n    return beside;\n  }\n  const QString sourceRelative = QDir(QCoreApplication::applicationDirPath())\n                                     .filePath(QStringLiteral(\"../resources/config/\") + fileName);\n  if (QFile::exists(sourceRelative)) {\n    return sourceRelative;\n  }\n  if (QFile::exists(resourcePath)) {\n    return resourcePath;\n  }\n  return {};\n}\n\nbool requireObject(const QJsonObject& obj, const QString& key, QJsonObject* out, QStringList* errors,\n                   const QString& where) {\n  const QJsonValue value = obj.value(key);\n  if (!value.isObject()) {\n    errors->push_back(QStringLiteral(\"%1.%2 must be an object\").arg(where, key));\n    return false;\n  }\n  *out = value.toObject();\n  return true;\n}\n\nbool requireString(const QJsonObject& obj, const QString& key, QString* out, QStringList* errors,\n                   const QString& where, bool nonEmpty) {\n  const QJsonValue value = obj.value(key);\n  if (!value.isString() || (nonEmpty && value.toString().trimmed().isEmpty())) {\n    errors->push_back(QStringLiteral(\"%1.%2 must be a non-empty string\").arg(where, key));\n    return false;\n  }\n  if (out != nullptr) {\n    *out = value.toString();\n  }\n  return true;\n}\n\nvoid requireBool(const QJsonObject& obj, const QString& key, QStringList* errors, const QString& where) {\n  if (!obj.value(key).isBool()) {\n    errors->push_back(QStringLiteral(\"%1.%2 must be a boolean\").arg(where, key));\n  }\n}\n\nvoid requireUnit(const QJsonObject& obj, const QString& key, QStringList* errors, const QString& where) {\n  const QJsonValue value = obj.value(key);\n  if (!value.isDouble()) {\n    errors->push_back(QStringLiteral(\"%1.%2 must be a number from 0 to 1\").arg(where, key));\n    return;\n  }\n  const double number = value.toDouble();\n  if (number < 0.0 || number > 1.0) {\n    errors->push_back(QStringLiteral(\"%1.%2 is outside 0..1\").arg(where, key));\n  }\n}\n\nvoid validateModeObject(const QJsonObject& mode, const QString& where, QStringList* errors) {\n  requireString(mode, QStringLiteral(\"name\"), nullptr, errors, where, true);\n  requireString(mode, QStringLiteral(\"subtitle\"), nullptr, errors, where, true);\n  if (!mode.value(QStringLiteral(\"tier\")).isDouble()) {\n    errors->push_back(where + QStringLiteral(\".tier must be a number\"));\n  }\n  QJsonObject ui;\n  QJsonObject ai;\n  QJsonObject tuning;\n  if (requireObject(mode, QStringLiteral(\"ui\"), &ui, errors, where)) {\n    for (const QString& key : ui_keys::kBool) {\n      requireBool(ui, key, errors, where + QStringLiteral(\".ui\"));\n    }\n    const QString tree = ui.value(QStringLiteral(\"projectTree\")).toString();\n    if (!ui_keys::kTree.contains(tree)) {\n      errors->push_back(where + QStringLiteral(\".ui.projectTree must be hidden, simplified, or full\"));\n    }\n    if (!ui.value(QStringLiteral(\"aiPanelSlots\")).isDouble()) {\n      errors->push_back(where + QStringLiteral(\".ui.aiPanelSlots must be a number (-1 means unlimited)\"));\n    }\n  }\n  if (requireObject(mode, QStringLiteral(\"ai\"), &ai, errors, where)) {\n    const QString verbosity = ai.value(QStringLiteral(\"verbosity\")).toString();\n    if (!ui_keys::kVerbosity.contains(verbosity)) {\n      errors->push_back(where + QStringLiteral(\".ai.verbosity is not a known level\"));\n    }\n    requireString(ai, QStringLiteral(\"explanationDepth\"), nullptr, errors, where + QStringLiteral(\".ai\"), true);\n    requireString(ai, QStringLiteral(\"commentDensity\"), nullptr, errors, where + QStringLiteral(\".ai\"), true);\n    requireString(ai, QStringLiteral(\"architecturalDepth\"), nullptr, errors, where + QStringLiteral(\".ai\"), true);\n    requireString(ai, QStringLiteral(\"outputShape\"), nullptr, errors, where + QStringLiteral(\".ai\"), true);\n    requireString(ai, QStringLiteral(\"systemPreamble\"), nullptr, errors, where + QStringLiteral(\".ai\"), true);\n    requireBool(ai, QStringLiteral(\"allowSystemPromptOverride\"), errors, where + QStringLiteral(\".ai\"));\n    requireBool(ai, QStringLiteral(\"allowRawContextInjection\"), errors, where + QStringLiteral(\".ai\"));\n    requireBool(ai, QStringLiteral(\"allowUnlimitedTandem\"), errors, where + QStringLiteral(\".ai\"));\n  }\n  if (requireObject(mode, QStringLiteral(\"tuning\"), &tuning, errors, where)) {\n    requireUnit(tuning, QStringLiteral(\"explanationVerbosity\"), errors, where + QStringLiteral(\".tuning\"));\n    requireUnit(tuning, QStringLiteral(\"commentDensity\"), errors, where + QStringLiteral(\".tuning\"));\n    requireUnit(tuning, QStringLiteral(\"architecturalDepth\"), errors, where + QStringLiteral(\".tuning\"));\n    requireUnit(tuning, QStringLiteral(\"temperature\"), errors, where + QStringLiteral(\".tuning\"));\n    const QJsonValue rounds = tuning.value(QStringLiteral(\"tandemRoundLimit\"));\n    if (!rounds.isDouble() || rounds.toInt() < 0) {\n      errors->push_back(where + QStringLiteral(\".tuning.tandemRoundLimit must be a number >= 0\"));\n    }\n  }\n}\n\nvoid requireSelectors(const QJsonObject& group, const QString& where, QStringList* errors) {\n  const QJsonValue selectors = group.value(QStringLiteral(\"selectors\"));\n  if (!selectors.isArray() || selectors.toArray().isEmpty()) {\n    errors->push_back(where + QStringLiteral(\".selectors must be a non-empty array\"));\n    return;\n  }\n  for (const QJsonValue& item : selectors.toArray()) {\n    if (!item.isString() || item.toString().trimmed().isEmpty()) {\n      errors->push_back(where + QStringLiteral(\".selectors contains an empty entry\"));\n      break;\n    }\n  }\n}\n\nQStringList validateBundle(const BootBundle& boot) {\n  QStringList errors = boot.errors;\n  if (boot.modes.isEmpty() || boot.selectors.isEmpty()) {\n    return errors;\n  }\n  if (boot.modes.value(QStringLiteral(\"version\")).toInt() != 1) {\n    errors.push_back(QStringLiteral(\"workspace_modes.json version must be 1\"));\n  }\n  if (boot.modes.value(QStringLiteral(\"schema\")).toString() != QStringLiteral(\"symphony.workspace-modes.v1\")) {\n    errors.push_back(QStringLiteral(\"workspace_modes.json schema is not symphony.workspace-modes.v1\"));\n  }\n  const QString wrapper = boot.modes.value(QStringLiteral(\"promptWrapper\")).toString();\n  if (!wrapper.contains(QStringLiteral(\"{systemPreamble}\")) || !wrapper.contains(QStringLiteral(\"{userText}\")) ||\n      !wrapper.contains(QStringLiteral(\"{modeId}\"))) {\n    errors.push_back(QStringLiteral(\"promptWrapper is missing {modeId}, {systemPreamble}, or {userText}\"));\n  }\n  const QJsonArray modes = boot.modes.value(QStringLiteral(\"modes\")).toArray();\n  if (modes.isEmpty()) {\n    errors.push_back(QStringLiteral(\"modes must be a non-empty array\"));\n  }\n  QStringList ids;\n  for (const QJsonValue& value : modes) {\n    if (!value.isObject()) {\n      errors.push_back(QStringLiteral(\"modes contains a non-object\"));\n      continue;\n    }\n    const QJsonObject mode = value.toObject();\n    const QString id = mode.value(QStringLiteral(\"id\")).toString();\n    if (id.isEmpty()) {\n      errors.push_back(QStringLiteral(\"a mode is missing id\"));\n      continue;\n    }\n    if (ids.contains(id)) {\n      errors.push_back(QStringLiteral(\"duplicate mode id: \") + id);\n    }\n    ids.push_back(id);\n    validateModeObject(mode, QStringLiteral(\"mode \") + id, &errors);\n  }\n  for (const QString& required : ui_keys::kRequiredModes) {\n    if (!ids.contains(required)) {\n      errors.push_back(QStringLiteral(\"missing required mode: \") + required);\n    }\n  }\n  const QString active = boot.modes.value(QStringLiteral(\"activeModeId\")).toString();\n  if (!ids.contains(active)) {\n    errors.push_back(QStringLiteral(\"activeModeId does not match a mode\"));\n  }\n  if (!boot.modes.value(QStringLiteral(\"customTemplates\")).isArray()) {\n    errors.push_back(QStringLiteral(\"customTemplates must be an array\"));\n  } else {\n    for (const QJsonValue& value : boot.modes.value(QStringLiteral(\"customTemplates\")).toArray()) {\n      if (!value.isObject()) {\n        errors.push_back(QStringLiteral(\"customTemplates contains a non-object\"));\n        continue;\n      }\n      const QJsonObject custom = value.toObject();\n      const QString id = custom.value(QStringLiteral(\"id\")).toString();\n      const QString where = QStringLiteral(\"template \") + (id.isEmpty() ? QStringLiteral(\"<unnamed>\") : id);\n      requireString(custom, QStringLiteral(\"id\"), nullptr, &errors, where, true);\n      validateModeObject(custom, where, &errors);\n    }\n  }\n\n  if (boot.selectors.value(QStringLiteral(\"version\")).toInt() != 1) {\n    errors.push_back(QStringLiteral(\"ai_selectors.json version must be 1\"));\n  }\n  if (boot.selectors.value(QStringLiteral(\"schema\")).toString() != QStringLiteral(\"symphony.ai-selectors.v1\")) {\n    errors.push_back(QStringLiteral(\"ai_selectors.json schema is not symphony.ai-selectors.v1\"));\n  }\n  QJsonObject paste;\n  if (requireObject(boot.selectors, QStringLiteral(\"paste\"), &paste, &errors, QStringLiteral(\"selectors\"))) {\n    if (paste.value(QStringLiteral(\"method\")).toString() != QStringLiteral(\"clipboard-then-paste-event\")) {\n      errors.push_back(QStringLiteral(\"paste.method must be clipboard-then-paste-event\"));\n    }\n    if (!paste.value(QStringLiteral(\"settleMs\")).isDouble() || paste.value(QStringLiteral(\"settleMs\")).toInt() < 0) {\n      errors.push_back(QStringLiteral(\"paste.settleMs must be a number >= 0\"));\n    }\n  }\n  if (!boot.selectors.value(QStringLiteral(\"observer\")).isObject()) {\n    errors.push_back(QStringLiteral(\"observer must be an object\"));\n  }\n  const QJsonArray providers = boot.selectors.value(QStringLiteral(\"providers\")).toArray();\n  if (providers.isEmpty()) {\n    errors.push_back(QStringLiteral(\"providers must be a non-empty array\"));\n  }\n  QStringList providerIds;\n  for (const QJsonValue& value : providers) {\n    if (!value.isObject()) {\n      errors.push_back(QStringLiteral(\"providers contains a non-object\"));\n      continue;\n    }\n    const QJsonObject provider = value.toObject();\n    const QString id = provider.value(QStringLiteral(\"id\")).toString();\n    const QString where = QStringLiteral(\"provider \") + (id.isEmpty() ? QStringLiteral(\"<unnamed>\") : id);\n    requireString(provider, QStringLiteral(\"id\"), nullptr, &errors, where, true);\n    requireString(provider, QStringLiteral(\"displayName\"), nullptr, &errors, where, true);\n    requireString(provider, QStringLiteral(\"vendor\"), nullptr, &errors, where, true);\n    requireString(provider, QStringLiteral(\"profileName\"), nullptr, &errors, where, true);\n    QString url;\n    if (requireString(provider, QStringLiteral(\"startUrl\"), &url, &errors, where, true) &&\n        !url.startsWith(QStringLiteral(\"https://\"))) {\n      errors.push_back(where + QStringLiteral(\".startUrl must use https\"));\n    }\n    if (!provider.value(QStringLiteral(\"hibernateWhenHidden\")).isBool()) {\n      errors.push_back(where + QStringLiteral(\".hibernateWhenHidden must be a boolean\"));\n    }\n    if (providerIds.contains(id)) {\n      errors.push_back(QStringLiteral(\"duplicate provider id: \") + id);\n    }\n    providerIds.push_back(id);\n    const QStringList groups{QStringLiteral(\"input\"), QStringLiteral(\"submit\"), QStringLiteral(\"stop\"),\n                             QStringLiteral(\"assistantMessages\"), QStringLiteral(\"codeBlocks\"),\n                             QStringLiteral(\"ready\"), QStringLiteral(\"streaming\")};\n    for (const QString& groupName : groups) {\n      QJsonObject group;\n      if (requireObject(provider, groupName, &group, &errors, where)) {\n        requireSelectors(group, where + QLatin1Char('.') + groupName, &errors);\n      }\n    }\n    const QJsonObject streaming = provider.value(QStringLiteral(\"streaming\")).toObject();\n    if (!streaming.value(QStringLiteral(\"stableMs\")).isDouble() ||\n        streaming.value(QStringLiteral(\"stableMs\")).toInt() <= 0) {\n      errors.push_back(where + QStringLiteral(\".streaming.stableMs must be a number > 0\"));\n    }\n  }\n  return errors;\n}\n\nBootBundle loadBoot(const QString& overrideDir) {\n  BootBundle boot;\n  boot.modesPath = resolveConfigFile(overrideDir, QStringLiteral(\"workspace_modes.json\"),\n                                     QStringLiteral(\":/symphony/config/workspace_modes.json\"));\n  boot.selectorsPath = resolveConfigFile(overrideDir, QStringLiteral(\"ai_selectors.json\"),\n                                         QStringLiteral(\":/symphony/config/ai_selectors.json\"));\n  readJsonObject(boot.modesPath, &boot.modes, &boot.errors, QStringLiteral(\"workspace_modes.json\"));\n  readJsonObject(boot.selectorsPath, &boot.selectors, &boot.errors, QStringLiteral(\"ai_selectors.json\"));\n  boot.errors = validateBundle(boot);\n  return boot;\n}\n\nQJsonObject modeById(const QJsonObject& doc, const QString& id) {\n  for (const QJsonValue& value : doc.value(QStringLiteral(\"modes\")).toArray()) {\n    const QJsonObject mode = value.toObject();\n    if (mode.value(QStringLiteral(\"id\")).toString() == id) {\n      return mode;\n    }\n  }\n  return {};\n}\n\nQString onOff(bool value) { return value ? QStringLiteral(\"on\") : QStringLiteral(\"off\"); }\n\nvoid markRole(QWidget* widget, const char* role) {\n  widget->setProperty(\"symphonyRole\", QLatin1String(role));\n  if (widget->style() != nullptr) {\n    widget->style()->unpolish(widget);\n    widget->style()->polish(widget);\n  }\n}\n\nclass ColorChip final : public QWidget {\n public:\n  explicit ColorChip(const QColor& fill, QWidget* parent = nullptr) : QWidget(parent), fill_(fill) {\n    setFixedSize(14, 14);\n  }\n\n protected:\n  void paintEvent(QPaintEvent*) override {\n    QPainter painter(this);\n    painter.setRenderHint(QPainter::Antialiasing, false);\n    painter.setPen(QPen(symphony::ThemeEngine::instance().color(QStringLiteral(\"lineStrong\")), 1));\n    painter.setBrush(fill_);\n    painter.drawRect(rect().adjusted(0, 0, -1, -1));\n  }\n\n private:\n  QColor fill_;\n};\n\nclass TrafficLights final : public QWidget {\n public:\n  explicit TrafficLights(QWidget* parent = nullptr) : QWidget(parent) {\n    setFixedSize(58, 16);\n    setCursor(Qt::PointingHandCursor);\n    setMouseTracking(true);\n  }\n\n protected:\n  void paintEvent(QPaintEvent*) override {\n    QPainter painter(this);\n    painter.setRenderHint(QPainter::Antialiasing, true);\n    painter.setPen(Qt::NoPen);\n    const QColor rest = symphony::ThemeEngine::instance().color(QStringLiteral(\"fgSubtle\"));\n    const QColor colors[3] = {\n        symphony::ThemeEngine::instance().color(QStringLiteral(\"danger\")),\n        symphony::ThemeEngine::instance().color(QStringLiteral(\"warn\")),\n        symphony::ThemeEngine::instance().color(QStringLiteral(\"ok\")),\n    };\n    for (int i = 0; i < 3; ++i) {\n      painter.setBrush(hover_ == i ? colors[i] : rest);\n      painter.drawEllipse(QPointF(8.0 + static_cast<qreal>(i) * 18.0, 8.0), 5.0, 5.0);\n    }\n  }\n\n  void mouseMoveEvent(QMouseEvent* event) override {\n    hover_ = std::clamp(event->position().x() < 20.0 ? 0 : (event->position().x() < 38.0 ? 1 : 2), 0, 2);\n    update();\n  }\n\n  void leaveEvent(QEvent*) override {\n    hover_ = -1;\n    update();\n  }\n\n  void mousePressEvent(QMouseEvent* event) override {\n    if (event->button() != Qt::LeftButton || window() == nullptr) {\n      return;\n    }\n    const int index = event->position().x() < 20.0 ? 0 : (event->position().x() < 38.0 ? 1 : 2);\n    if (index == 0) {\n      window()->close();\n    } else if (index == 1) {\n      window()->showMinimized();\n    } else if (window()->isMaximized()) {\n      window()->showNormal();\n    } else {\n      window()->showMaximized();\n    }\n  }\n\n private:\n  int hover_ = -1;\n};\n\nclass DragBar final : public QWidget {\n public:\n  explicit DragBar(QWidget* parent = nullptr) : QWidget(parent) { setObjectName(QStringLiteral(\"titleBar\")); }\n\n protected:\n  void mousePressEvent(QMouseEvent* event) override {\n    if (event->button() == Qt::LeftButton && window() != nullptr) {\n      dragging_ = true;\n      offset_ = event->globalPosition().toPoint() - window()->frameGeometry().topLeft();\n    }\n  }\n\n  void mouseMoveEvent(QMouseEvent* event) override {\n    if (dragging_ && window() != nullptr && (event->buttons() & Qt::LeftButton) && !window()->isMaximized()) {\n      window()->move(event->globalPosition().toPoint() - offset_);\n    }\n  }\n\n  void mouseReleaseEvent(QMouseEvent*) override { dragging_ = false; }\n\n  void mouseDoubleClickEvent(QMouseEvent* event) override {\n    if (event->button() != Qt::LeftButton || window() == nullptr) {\n      return;\n    }\n    if (window()->isMaximized()) {\n      window()->showNormal();\n    } else {\n      window()->showMaximized();\n    }\n  }\n\n private:\n  bool dragging_ = false;\n  QPoint offset_;\n};\n\nclass FoundationWindow final : public QWidget {\n public:\n  FoundationWindow(BootBundle boot, QWidget* parent = nullptr)\n      : QWidget(parent), boot_(std::move(boot)) {\n    setWindowFlags(Qt::Window | Qt::FramelessWindowHint);\n    setWindowTitle(QStringLiteral(\"/dev/null: Symphony\"));\n    setMinimumSize(960, 640);\n    resize(1180, 760);\n    activeId_ = boot_.modes.value(QStringLiteral(\"activeModeId\")).toString();\n    if (modeById(boot_.modes, activeId_).isEmpty()) {\n      activeId_ = QStringLiteral(\"beginner\");\n    }\n\n    auto* root = new QVBoxLayout(this);\n    root->setContentsMargins(1, 1, 1, 1);\n    root->setSpacing(0);\n\n    auto* title = new DragBar(this);\n    title->setFixedHeight(40);\n    auto* titleLayout = new QHBoxLayout(title);\n    titleLayout->setContentsMargins(12, 0, 12, 0);\n    titleLayout->setSpacing(10);\n    titleLayout->addWidget(new TrafficLights(title));\n    auto* wordmark = new QLabel(QStringLiteral(\"/dev/null\"), title);\n    wordmark->setProperty(\"symphonyRole\", \"muted\");\n    auto* name = new QLabel(QStringLiteral(\"Symphony\"), title);\n    name->setProperty(\"symphonyRole\", \"accent\");\n    auto* phaseLabel = new QLabel(QStringLiteral(\"Handler\"), title);\n    phaseLabel->setProperty(\"symphonyRole\", \"subtle\");\n    titleLayout->addWidget(wordmark);\n    titleLayout->addWidget(name);\n    titleLayout->addStretch(1);\n    titleLayout->addWidget(phaseLabel);\n    root->addWidget(title);\n\n    if (!boot_.errors.isEmpty()) {\n      auto* banner = new QFrame(this);\n      banner->setObjectName(QStringLiteral(\"banner\"));\n      auto* bannerLayout = new QVBoxLayout(banner);\n      bannerLayout->setContentsMargins(16, 8, 16, 8);\n      auto* heading = new QLabel(QStringLiteral(\"Config check failed\"), banner);\n      heading->setProperty(\"symphonyRole\", \"danger\");\n      bannerLayout->addWidget(heading);\n      for (const QString& error : boot_.errors) {\n        auto* line = new QLabel(error, banner);\n        line->setWordWrap(true);\n        line->setProperty(\"symphonyRole\", \"muted\");\n        bannerLayout->addWidget(line);\n      }\n      root->addWidget(banner);\n    }\n\n    auto* pillBar = new QWidget(this);\n    pillBar->setObjectName(QStringLiteral(\"pillBar\"));\n    pillBar->setFixedHeight(48);\n    auto* pills = new QHBoxLayout(pillBar);\n    pills->setContentsMargins(12, 8, 12, 8);\n    pills->setSpacing(6);\n    auto* group = new QButtonGroup(this);\n    group->setExclusive(true);\n    for (const QJsonValue& value : boot_.modes.value(QStringLiteral(\"modes\")).toArray()) {\n      const QJsonObject mode = value.toObject();\n      const QString id = mode.value(QStringLiteral(\"id\")).toString();\n      auto* pill = new QPushButton(mode.value(QStringLiteral(\"name\")).toString(), pillBar);\n      pill->setProperty(\"symphonyRole\", \"pill\");\n      pill->setCheckable(true);\n      pill->setCursor(Qt::PointingHandCursor);\n      pill->setChecked(id == activeId_);\n      group->addButton(pill);\n      connect(pill, &QPushButton::clicked, this, [this, id](bool) { showMode(id); });\n      pills->addWidget(pill);\n    }\n    pills->addStretch(1);\n    auto* slots = new QLabel(pillBar);\n    slots->setObjectName(QStringLiteral(\"slotReadout\"));\n    slots->setProperty(\"symphonyRole\", \"muted\");\n    pills->addWidget(slots);\n    root->addWidget(pillBar);\n\n    auto* splitter = new QSplitter(Qt::Horizontal, this);\n    splitter->setChildrenCollapsible(false);\n\n    tree_ = new QTreeWidget(splitter);\n    tree_->setHeaderHidden(true);\n    tree_->setIndentation(14);\n    tree_->setFrameShape(QFrame::NoFrame);\n    auto* handlerItem = new QTreeWidgetItem(tree_, {QStringLiteral(\"Handler\")});\n    handlerItem->setData(0, Qt::UserRole + 1, QStringLiteral(\"handler\"));\n    auto* surfaceItem = new QTreeWidgetItem(tree_, {QStringLiteral(\"Surface\")});\n    surfaceItem->setData(0, Qt::UserRole + 1, QStringLiteral(\"surface\"));\n    auto* modeRoot = new QTreeWidgetItem(tree_, {QStringLiteral(\"Modes\")});\n    for (const QJsonValue& value : boot_.modes.value(QStringLiteral(\"modes\")).toArray()) {\n      const QJsonObject mode = value.toObject();\n      auto* item = new QTreeWidgetItem(modeRoot, {mode.value(QStringLiteral(\"name\")).toString()});\n      item->setData(0, Qt::UserRole, mode.value(QStringLiteral(\"id\")).toString());\n      item->setData(0, Qt::UserRole + 1, QStringLiteral(\"mode\"));\n    }\n    auto* providerRoot = new QTreeWidgetItem(tree_, {QStringLiteral(\"Providers\")});\n    for (const QJsonValue& value : boot_.selectors.value(QStringLiteral(\"providers\")).toArray()) {\n      const QJsonObject provider = value.toObject();\n      auto* item = new QTreeWidgetItem(providerRoot, {provider.value(QStringLiteral(\"displayName\")).toString()});\n      item->setData(0, Qt::UserRole, provider.value(QStringLiteral(\"id\")).toString());\n      item->setData(0, Qt::UserRole + 1, QStringLiteral(\"provider\"));\n    }\n    tree_->expandAll();\n    connect(tree_, &QTreeWidget::itemClicked, this, [this](QTreeWidgetItem* item, int) {\n      if (item == nullptr) {\n        return;\n      }\n      const QString kind = item->data(0, Qt::UserRole + 1).toString();\n      const QString id = item->data(0, Qt::UserRole).toString();\n      if (kind == QStringLiteral(\"handler\")) {\n        centerStack_->setCurrentWidget(handler_);\n      } else if (kind == QStringLiteral(\"surface\")) {\n        centerStack_->setCurrentIndex(0);\n      } else if (kind == QStringLiteral(\"mode\")) {\n        showMode(id);\n      } else if (kind == QStringLiteral(\"provider\")) {\n        showProvider(id);\n      }\n    });\n\n    centerStack_ = new QStackedWidget(splitter);\n    auto* center = new QFrame(centerStack_);\n    center->setObjectName(QStringLiteral(\"paneAlt\"));\n    auto* centerLayout = new QVBoxLayout(center);\n    centerLayout->setContentsMargins(12, 12, 12, 12);\n    centerLayout->setSpacing(8);\n    auto* centerHead = new QHBoxLayout;\n    auto* sheetLabel = new QLabel(QStringLiteral(\"Generated stylesheet\"), center);\n    sheetLabel->setProperty(\"symphonyRole\", \"muted\");\n    filter_ = new QLineEdit(center);\n    filter_->setPlaceholderText(QStringLiteral(\"Filter rules\"));\n    filter_->setClearButtonEnabled(true);\n    centerHead->addWidget(sheetLabel);\n    centerHead->addStretch(1);\n    centerHead->addWidget(filter_, 1);\n    centerLayout->addLayout(centerHead);\n\n    auto* chips = new QHBoxLayout;\n    chips->setSpacing(6);\n    const QStringList chipTokens{QStringLiteral(\"bg0\"),     QStringLiteral(\"bg2\"),   QStringLiteral(\"bg4\"),\n                                 QStringLiteral(\"fg\"),      QStringLiteral(\"accent\"), QStringLiteral(\"accentAlt\"),\n                                 QStringLiteral(\"ok\"),      QStringLiteral(\"warn\"),  QStringLiteral(\"danger\")};\n    for (const QString& token : chipTokens) {\n      chips->addWidget(new ColorChip(symphony::ThemeEngine::instance().color(token), center));\n    }\n    chips->addStretch(1);\n    centerLayout->addLayout(chips);\n\n    sheet_ = new QPlainTextEdit(center);\n    sheet_->setReadOnly(true);\n    sheet_->setLineWrapMode(QPlainTextEdit::NoWrap);\n    sheet_->setFont(symphony::ThemeEngine::instance().monoFont(12));\n    sheet_->setFrameShape(QFrame::NoFrame);\n    fullSheet_ = symphony::ThemeEngine::instance().styleSheet();\n    sheet_->setPlainText(fullSheet_);\n    centerLayout->addWidget(sheet_, 1);\n    connect(filter_, &QLineEdit::textChanged, this, [this](const QString& text) { applyFilter(text); });\n\n    handler_ = new symphony::HandlerDock(centerStack_);\n    QString dockError;\n    handler_->applyDocuments(boot_.modes, boot_.selectors, &dockError);\n    handler_->setModeId(activeId_);\n    centerStack_->addWidget(center);\n    centerStack_->addWidget(handler_);\n    centerStack_->setCurrentWidget(handler_);\n\n    auto* side = new QFrame(splitter);\n    side->setObjectName(QStringLiteral(\"pane\"));\n    auto* sideLayout = new QVBoxLayout(side);\n    sideLayout->setContentsMargins(0, 0, 0, 0);\n    sideLayout->setSpacing(0);\n    stack_ = new QStackedWidget(side);\n    stack_->addWidget(buildModePage());\n    stack_->addWidget(buildProviderPage());\n    sideLayout->addWidget(stack_);\n\n    splitter->addWidget(tree_);\n    splitter->addWidget(centerStack_);\n    splitter->addWidget(side);\n    splitter->setStretchFactor(0, 0);\n    splitter->setStretchFactor(1, 1);\n    splitter->setStretchFactor(2, 0);\n    splitter->setSizes({220, 640, 320});\n    root->addWidget(splitter, 1);\n\n    auto* status = new QWidget(this);\n    status->setObjectName(QStringLiteral(\"statusBar\"));\n    status->setFixedHeight(28);\n    auto* statusLayout = new QHBoxLayout(status);\n    statusLayout->setContentsMargins(12, 0, 4, 0);\n    statusLabel_ = new QLabel(status);\n    statusLabel_->setProperty(\"symphonyRole\", \"muted\");\n    statusLayout->addWidget(statusLabel_);\n    statusLayout->addStretch(1);\n    statusLayout->addWidget(new QSizeGrip(status));\n    root->addWidget(status);\n\n    showMode(activeId_);\n    refreshStatus();\n  }\n\n protected:\n  void paintEvent(QPaintEvent* event) override {\n    QWidget::paintEvent(event);\n    QPainter painter(this);\n    painter.setRenderHint(QPainter::Antialiasing, false);\n    painter.setPen(QPen(symphony::ThemeEngine::instance().color(QStringLiteral(\"line\")), 1));\n    painter.setBrush(Qt::NoBrush);\n    painter.drawRect(rect().adjusted(0, 0, -1, -1));\n  }\n\n private:\n  QWidget* buildModePage() {\n    auto* page = new QWidget(stack_);\n    auto* layout = new QVBoxLayout(page);\n    layout->setContentsMargins(14, 14, 14, 14);\n    layout->setSpacing(8);\n    modeTitle_ = new QLabel(page);\n    modeSubtitle_ = new QLabel(page);\n    modeSubtitle_->setProperty(\"symphonyRole\", \"muted\");\n    modeSubtitle_->setWordWrap(true);\n    layout->addWidget(modeTitle_);\n    layout->addWidget(modeSubtitle_);\n    auto* scroll = new QScrollArea(page);\n    scroll->setWidgetResizable(true);\n    scroll->setFrameShape(QFrame::NoFrame);\n    auto* host = new QWidget(scroll);\n    exposureLayout_ = new QVBoxLayout(host);\n    exposureLayout_->setContentsMargins(0, 0, 0, 0);\n    exposureLayout_->setSpacing(4);\n    scroll->setWidget(host);\n    layout->addWidget(scroll, 1);\n    return page;\n  }\n\n  QWidget* buildProviderPage() {\n    auto* page = new QWidget(stack_);\n    auto* layout = new QVBoxLayout(page);\n    layout->setContentsMargins(14, 14, 14, 14);\n    layout->setSpacing(8);\n    providerTitle_ = new QLabel(page);\n    providerMeta_ = new QLabel(page);\n    providerMeta_->setWordWrap(true);\n    providerMeta_->setProperty(\"symphonyRole\", \"muted\");\n    providerBody_ = new QPlainTextEdit(page);\n    providerBody_->setReadOnly(true);\n    providerBody_->setFont(symphony::ThemeEngine::instance().monoFont(12));\n    layout->addWidget(providerTitle_);\n    layout->addWidget(providerMeta_);\n    layout->addWidget(providerBody_, 1);\n    return page;\n  }\n\n  void showMode(const QString& id) {\n    const QJsonObject mode = modeById(boot_.modes, id);\n    if (mode.isEmpty()) {\n      return;\n    }\n    activeId_ = id;\n    stack_->setCurrentIndex(0);\n    modeTitle_->setText(mode.value(QStringLiteral(\"name\")).toString());\n    modeSubtitle_->setText(mode.value(QStringLiteral(\"subtitle\")).toString());\n    const auto buttons = findChildren<QPushButton*>();\n    for (QPushButton* button : buttons) {\n      if (button->property(\"symphonyRole\").toString() == QStringLiteral(\"pill\")) {\n        button->setChecked(button->text() == mode.value(QStringLiteral(\"name\")).toString());\n      }\n    }\n    while (QLayoutItem* item = exposureLayout_->takeAt(0)) {\n      if (QWidget* widget = item->widget()) {\n        widget->deleteLater();\n      }\n      delete item;\n    }\n    const QJsonObject ui = mode.value(QStringLiteral(\"ui\")).toObject();\n    addExposureRow(QStringLiteral(\"Project tree\"), ui.value(QStringLiteral(\"projectTree\")).toString());\n    const int slots = ui.value(QStringLiteral(\"aiPanelSlots\")).toInt();\n    addExposureRow(QStringLiteral(\"AI panels\"), slots < 0 ? QStringLiteral(\"unlimited\") : QString::number(slots));\n    for (const QString& key : ui_keys::kBool) {\n      addExposureRow(key, onOff(ui.value(key).toBool()));\n    }\n    const QJsonObject ai = mode.value(QStringLiteral(\"ai\")).toObject();\n    addExposureRow(QStringLiteral(\"Verbosity\"), ai.value(QStringLiteral(\"verbosity\")).toString());\n    addExposureRow(QStringLiteral(\"Depth\"), ai.value(QStringLiteral(\"explanationDepth\")).toString());\n    addExposureRow(QStringLiteral(\"Comments\"), ai.value(QStringLiteral(\"commentDensity\")).toString());\n    addExposureRow(QStringLiteral(\"Architecture\"), ai.value(QStringLiteral(\"architecturalDepth\")).toString());\n    addExposureRow(QStringLiteral(\"Output\"), ai.value(QStringLiteral(\"outputShape\")).toString());\n    const QJsonObject tuning = mode.value(QStringLiteral(\"tuning\")).toObject();\n    addExposureRow(QStringLiteral(\"Temperature\"),\n                   QString::number(tuning.value(QStringLiteral(\"temperature\")).toDouble(), 'f', 2));\n    addExposureRow(QStringLiteral(\"Tandem rounds\"),\n                   QString::number(tuning.value(QStringLiteral(\"tandemRoundLimit\")).toInt()));\n    auto* preamble = new QLabel(ai.value(QStringLiteral(\"systemPreamble\")).toString(),\n                                exposureLayout_->parentWidget());\n    preamble->setWordWrap(true);\n    markRole(preamble, \"muted\");\n    exposureLayout_->addWidget(preamble);\n    exposureLayout_->addStretch(1);\n    if (QLabel* readout = findChild<QLabel*>(QStringLiteral(\"slotReadout\"))) {\n      readout->setText(slots < 0 ? QStringLiteral(\"AI panels unlimited\")\n                                 : QStringLiteral(\"AI panels %1\").arg(slots));\n    }\n    if (handler_ != nullptr && handler_->engine() != nullptr) {\n      const symphony::OrchestratorState running = handler_->engine()->state();\n      if (running == symphony::OrchestratorState::Idle || running == symphony::OrchestratorState::Complete ||\n          running == symphony::OrchestratorState::Failed || running == symphony::OrchestratorState::Cancelled) {\n        handler_->setModeId(id);\n      }\n    }\n    refreshStatus();\n  }\n\n  void showProvider(const QString& id) {\n    for (const QJsonValue& value : boot_.selectors.value(QStringLiteral(\"providers\")).toArray()) {\n      const QJsonObject provider = value.toObject();\n      if (provider.value(QStringLiteral(\"id\")).toString() != id) {\n        continue;\n      }\n      stack_->setCurrentIndex(1);\n      providerTitle_->setText(provider.value(QStringLiteral(\"displayName\")).toString());\n      providerMeta_->setText(provider.value(QStringLiteral(\"vendor\")).toString() + QStringLiteral(\"  ·  \") +\n                             provider.value(QStringLiteral(\"startUrl\")).toString() + QStringLiteral(\"\\nprofile \") +\n                             provider.value(QStringLiteral(\"profileName\")).toString());\n      QStringList lines;\n      const QStringList groups{QStringLiteral(\"input\"), QStringLiteral(\"submit\"), QStringLiteral(\"stop\"),\n                               QStringLiteral(\"assistantMessages\"), QStringLiteral(\"codeBlocks\"),\n                               QStringLiteral(\"ready\"), QStringLiteral(\"streaming\")};\n      for (const QString& group : groups) {\n        lines.push_back(group);\n        for (const QJsonValue& selector : provider.value(group).toObject().value(QStringLiteral(\"selectors\")).toArray()) {\n          lines.push_back(QStringLiteral(\"  \") + selector.toString());\n        }\n        lines.push_back(QString());\n      }\n      providerBody_->setPlainText(lines.join(QLatin1Char('\\n')));\n      break;\n    }\n  }\n\n  void addExposureRow(const QString& key, const QString& value) {\n    QWidget* host = exposureLayout_->parentWidget();\n    auto* row = new QWidget(host);\n    auto* layout = new QHBoxLayout(row);\n    layout->setContentsMargins(0, 1, 0, 1);\n    layout->setSpacing(12);\n    auto* name = new QLabel(key, row);\n    markRole(name, \"subtle\");\n    auto* detail = new QLabel(value, row);\n    const bool quiet = value == QStringLiteral(\"off\") || value == QStringLiteral(\"hidden\");\n    markRole(detail, quiet ? \"subtle\" : \"accent\");\n    layout->addWidget(name);\n    layout->addStretch(1);\n    layout->addWidget(detail);\n    exposureLayout_->addWidget(row);\n  }\n\n  void applyFilter(const QString& text) {\n    if (text.trimmed().isEmpty()) {\n      sheet_->setPlainText(fullSheet_);\n      return;\n    }\n    QStringList kept;\n    const QStringList lines = fullSheet_.split(QLatin1Char('\\n'));\n    for (const QString& line : lines) {\n      if (line.contains(text, Qt::CaseInsensitive)) {\n        kept.push_back(line);\n      }\n    }\n    sheet_->setPlainText(kept.join(QLatin1Char('\\n')));\n  }\n\n  void refreshStatus() {\n    const int providers = boot_.selectors.value(QStringLiteral(\"providers\")).toArray().size();\n    const int tokens = symphony::ThemeEngine::instance().tokenNames().size();\n    statusLabel_->setText(QStringLiteral(\"v%1   %2   %3 tokens   %4 providers   %5\")\n                              .arg(QStringLiteral(SYMPHONY_VERSION), activeId_)\n                              .arg(tokens)\n                              .arg(providers)\n                              .arg(boot_.errors.isEmpty() ? QStringLiteral(\"config ok\")\n                                                         : QStringLiteral(\"config invalid\")));\n  }\n\n  BootBundle boot_;\n  QString activeId_;\n  QString fullSheet_;\n  QTreeWidget* tree_ = nullptr;\n  QLineEdit* filter_ = nullptr;\n  QPlainTextEdit* sheet_ = nullptr;\n  QStackedWidget* stack_ = nullptr;\n  QStackedWidget* centerStack_ = nullptr;\n  symphony::HandlerDock* handler_ = nullptr;\n  QLabel* modeTitle_ = nullptr;\n  QLabel* modeSubtitle_ = nullptr;\n  QVBoxLayout* exposureLayout_ = nullptr;\n  QLabel* providerTitle_ = nullptr;\n  QLabel* providerMeta_ = nullptr;\n  QPlainTextEdit* providerBody_ = nullptr;\n  QLabel* statusLabel_ = nullptr;\n};\n\n}  // namespace\n\nint main(int argc, char* argv[]) {\n  bool verifyOnly = false;\n  for (int i = 1; i < argc; ++i) {\n    if (qstrcmp(argv[i], \"--verify-config\") == 0) {\n      verifyOnly = true;\n    }\n  }\n  if (verifyOnly) {\n    qputenv(\"QT_QPA_PLATFORM\", QByteArrayLiteral(\"offscreen\"));\n  }\n  QGuiApplication::setHighDpiScaleFactorRoundingPolicy(Qt::HighDpiScaleFactorRoundingPolicy::PassThrough);\n\n  QApplication application(argc, argv);\n  QApplication::setApplicationName(QStringLiteral(\"devnull-symphony\"));\n  QApplication::setApplicationDisplayName(QStringLiteral(SYMPHONY_APP_NAME));\n  QApplication::setApplicationVersion(QStringLiteral(SYMPHONY_VERSION));\n  QApplication::setOrganizationName(QStringLiteral(\"DevNull\"));\n\n  QCommandLineParser parser;\n  parser.setApplicationDescription(QStringLiteral(\"/dev/null: Symphony boot console\"));\n  parser.addHelpOption();\n  parser.addVersionOption();\n  parser.addOption(QCommandLineOption(\n      QStringList{QStringLiteral(\"config\")},\n      QStringLiteral(\"Directory that holds workspace_modes.json and ai_selectors.json.\"),\n      QStringLiteral(\"dir\")));\n  parser.addOption(QCommandLineOption(QStringLiteral(\"verify-config\"),\n                                      QStringLiteral(\"Validate configs and the theme, then exit.\")));\n  parser.process(application);\n\n  symphony::ThemeEngine::instance().install(application);\n  const BootBundle boot = loadBoot(parser.value(QStringLiteral(\"config\")));\n\n  if (parser.isSet(QStringLiteral(\"verify-config\"))) {\n    QTextStream out(stdout);\n    QTextStream err(stderr);\n    if (!boot.errors.isEmpty()) {\n      for (const QString& error : boot.errors) {\n        err << error << '\\n';\n      }\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    const QString sheet = symphony::ThemeEngine::instance().styleSheet();\n    if (!sheet.contains(QStringLiteral(\"QPushButton\")) || !sheet.contains(QStringLiteral(\"QScrollBar\"))) {\n      err << \"stylesheet is missing core widget rules\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (!symphony::ThemeEngine::instance().color(QStringLiteral(\"accent\")).isValid()) {\n      err << \"accent token is invalid\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    symphony::DomBridge bridge;\n    QString bridgeError;\n    if (!bridge.loadDocument(boot.selectors, &bridgeError)) {\n      err << bridgeError << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    const QString injection = bridge.injectionScript(QStringLiteral(\"chatgpt\"), QStringLiteral(\"ping\"));\n    const QStringList needles{QStringLiteral(\"MutationObserver\"), QStringLiteral(\"ClipboardEvent\"),\n                              QStringLiteral(\"HTMLTextAreaElement\"), QStringLiteral(\"InputEvent\"),\n                              QStringLiteral(\"execCommand\"),        QStringLiteral(\"insertText\"),\n                              QStringLiteral(\"textarea#prompt-textarea\")};\n    for (const QString& needle : needles) {\n      if (!injection.contains(needle)) {\n        err << \"bridge script missing \" << needle << '\\n';\n        err << \"symphony-verify: failed\\n\";\n        return 1;\n      }\n    }\n    {\n      const symphony::ScanReport blank =\n          symphony::InterfaceScanner::scanHtml(QString(), QStringLiteral(\"Northwind\"));\n      const symphony::ScanReport unnamed =\n          symphony::InterfaceScanner::scanHtml(symphony::InterfaceScanner::northwindHtml(), QStringLiteral(\"  \"));\n      if (blank.ok || blank.error != QStringLiteral(\"Paste the page or pick a capture.\") || unnamed.ok ||\n          unnamed.error != QStringLiteral(\"Name the AI first.\")) {\n        err << \"scanner rejected the wrong empty page\\n\";\n        err << \"symphony-verify: failed\\n\";\n        return 1;\n      }\n      const symphony::ScanReport north =\n          symphony::InterfaceScanner::scanHtml(symphony::InterfaceScanner::northwindHtml(), QStringLiteral(\"Northwind\"));\n      if (!north.ok) {\n        err << north.error << '\\n';\n        err << \"symphony-verify: failed\\n\";\n        return 1;\n      }\n      QString northSelectors;\n      for (const symphony::ScanHit& hit : north.hits) {\n        northSelectors += hit.selector + QLatin1Char('\\n');\n      }\n      const QStringList northNeedles{QStringLiteral(\"textarea#nw-box\"), QStringLiteral(\"button[data-action='nw-send']\"),\n                                    QStringLiteral(\"button[data-action='nw-stop']\"),\n                                    QStringLiteral(\"li[data-speaker='assistant']\"),\n                                    QStringLiteral(\"li[data-speaker='assistant'] pre code\")};\n      for (const QString& needle : northNeedles) {\n        if (!northSelectors.contains(needle)) {\n          err << \"northwind scan missing \" << needle << '\\n';\n          err << northSelectors << '\\n';\n          err << \"symphony-verify: failed\\n\";\n          return 1;\n        }\n      }\n      if (!bridge.upsertProvider(north.provider, &bridgeError)) {\n        err << bridgeError << '\\n';\n        err << \"symphony-verify: failed\\n\";\n        return 1;\n      }\n      const QString scanned = bridge.injectionScript(QStringLiteral(\"northwind\"), QStringLiteral(\"ping\"));\n      if (!scanned.contains(QStringLiteral(\"textarea#nw-box\")) || !scanned.contains(QStringLiteral(\"nw-send\"))) {\n        err << \"scanned provider was not installed on the bridge\\n\";\n        err << \"symphony-verify: failed\\n\";\n        return 1;\n      }\n      const symphony::ScanReport ledger =\n          symphony::InterfaceScanner::scanHtml(symphony::InterfaceScanner::ledgerHtml(), QStringLiteral(\"Ledger\"));\n      if (!ledger.ok) {\n        err << ledger.error << '\\n';\n        err << \"symphony-verify: failed\\n\";\n        return 1;\n      }\n      QString ledgerSelectors;\n      for (const symphony::ScanHit& hit : ledger.hits) {\n        ledgerSelectors += hit.selector + QLatin1Char('\\n');\n      }\n      const QStringList ledgerNeedles{QStringLiteral(\"div[aria-label='Message Ledger']\"),\n                                     QStringLiteral(\"button[aria-label='Send message']\"),\n                                     QStringLiteral(\"button[aria-label='Stop response']\"),\n                                     QStringLiteral(\"article[data-role='assistant']\")};\n      for (const QString& needle : ledgerNeedles) {\n        if (!ledgerSelectors.contains(needle)) {\n          err << \"ledger scan missing \" << needle << '\\n';\n          err << ledgerSelectors << '\\n';\n          err << \"symphony-verify: failed\\n\";\n          return 1;\n        }\n      }\n      symphony::HandlerDock scanDock;\n      if (!scanDock.applyDocuments(boot.modes, boot.selectors, &bridgeError) ||\n          !scanDock.addScannedInterface(QStringLiteral(\"Northwind\"), symphony::InterfaceScanner::northwindHtml(),\n                                        &bridgeError) ||\n          !scanDock.providerIds().contains(QStringLiteral(\"northwind\")) ||\n          !scanDock.lastScanSummary().contains(QStringLiteral(\"textarea#nw-box\"))) {\n        err << \"handler did not seat the scanned page\\n\";\n        if (!bridgeError.isEmpty()) {\n          err << bridgeError << '\\n';\n        }\n        err << \"symphony-verify: failed\\n\";\n        return 1;\n      }\n      if (scanDock.addScannedInterface(QStringLiteral(\"ChatGPT\"), symphony::InterfaceScanner::northwindHtml(),\n                                       &bridgeError)) {\n        err << \"scanner accepted a built-in seat name\\n\";\n        err << \"symphony-verify: failed\\n\";\n        return 1;\n      }\n      const QString fixedClamp = QStringLiteral(\n          \"int clamp_value(int value, int low, int high) {\\n\"\n          \"  if (low > high) {\\n\"\n          \"    int hold = low;\\n\"\n          \"    low = high;\\n\"\n          \"    high = hold;\\n\"\n          \"  }\\n\"\n          \"  if (value < low) return low;\\n\"\n          \"  if (value > high) return high;\\n\"\n          \"  return value;\\n\"\n          \"}\\n\");\n      const symphony::GuestReport guestOk =\n          symphony::runGuest(QStringLiteral(\"linux\"), QStringLiteral(\"landed.cpp\"), fixedClamp);\n      if (guestOk.verdict != QStringLiteral(\"passed\") || guestOk.failed != 0 || guestOk.passed < 4) {\n        err << \"guest did not pass the fixed clamp image\\n\";\n        err << \"symphony-verify: failed\\n\";\n        return 1;\n      }\n      const QString brokenClamp = QStringLiteral(\n          \"int clamp_value(int value, int low, int high) {\\n\"\n          \"  if (value < high) return high;\\n\"\n          \"  if (value > low) return low;\\n\"\n          \"  return value;\\n\"\n          \"}\\n\");\n      const symphony::GuestReport guestBad =\n          symphony::runGuest(QStringLiteral(\"deck\"), QStringLiteral(\"landed.cpp\"), brokenClamp);\n      if (guestBad.verdict != QStringLiteral(\"failed\") || guestBad.failed == 0) {\n        err << \"guest accepted a broken clamp image\\n\";\n        err << \"symphony-verify: failed\\n\";\n        return 1;\n      }\n      const symphony::GuestReport guestScript =\n          symphony::runGuest(QStringLiteral(\"harbor\"), QStringLiteral(\"CMakeLists.txt\"),\n                             QStringLiteral(\"cmake_minimum_required(VERSION 3.16)\\n\"));\n      if (guestScript.verdict != QStringLiteral(\"no-entry\") ||\n          symphony::invokeGuest(fixedClamp, QStringLiteral(\"clamp_value 15 0 10\")) != QStringLiteral(\"10\")) {\n        err << \"guest environment mismatch\\n\";\n        err << \"symphony-verify: failed\\n\";\n        return 1;\n      }\n    }\n\n    symphony::OrchestratorEngine probe;\n    QString orchError;\n    if (!probe.loadModes(boot.modes, &orchError) || !probe.setActiveMode(QStringLiteral(\"beginner\"), &orchError)) {\n      err << orchError << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (probe.setPanelIds({QStringLiteral(\"chatgpt\"), QStringLiteral(\"claude\"), QStringLiteral(\"gemini\")}, &orchError)) {\n      err << \"beginner mode accepted 3 panels\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (probe.setRoundCount(4, &orchError)) {\n      err << \"beginner mode accepted 4 rounds\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (!probe.setActiveMode(QStringLiteral(\"developer\"), &orchError) || !probe.setRoundCount(9, &orchError) ||\n        probe.setRoundCount(13, &orchError)) {\n      err << \"developer round cap mismatch\\n\";\n      if (!orchError.isEmpty()) {\n        err << orchError << '\\n';\n      }\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (!probe.setActiveMode(QStringLiteral(\"advanced\"), &orchError) ||\n        !probe.setPanelIds({QStringLiteral(\"chatgpt\"), QStringLiteral(\"claude\")}, &orchError) ||\n        !probe.setRoundCount(1, &orchError)) {\n      err << orchError << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    probe.setTask(QStringLiteral(\"Write a C++ function that clamps an int to a closed range.\"));\n\n    struct GateTransport : symphony::PanelTransport {\n      symphony::OrchestratorEngine* engine = nullptr;\n      bool hold = true;\n      int token = 0;\n      void cancel(const QString&) override { ++token; }\n      void submit(const QString& providerId, const QString&) override {\n        if (hold || engine == nullptr) {\n          return;\n        }\n        const int mine = ++token;\n        const symphony::OrchestratorSnapshot snap = engine->snapshot();\n        QString prior;\n        for (int i = snap.turns.size() - 1; i >= 0; --i) {\n          if (!snap.turns.at(i).fromOperator && !snap.turns.at(i).code.isEmpty()) {\n            prior = snap.turns.at(i).code;\n            break;\n          }\n        }\n        const QString role = symphony::OrchestratorEngine::roleName(symphony::OrchestratorEngine::roleForSeat(\n            snap.seat, snap.panelCount, snap.round, snap.rounds));\n        const symphony::BenchDraft draft =\n            symphony::composeBench(role, snap.round, snap.task, snap.pendingOverride, prior);\n        const QString reply = draft.prose + QStringLiteral(\"\\n```cpp\\n\") + draft.code + QStringLiteral(\"```\\n\");\n        QTimer::singleShot(0, engine, [this, mine, providerId, reply, draft] {\n          if (mine != token || engine == nullptr) {\n            return;\n          }\n          engine->ingestReply(providerId, reply, draft.code, draft.language);\n        });\n      }\n    } gate;\n    gate.engine = &probe;\n    probe.setTransport(&gate);\n    probe.start();\n    QCoreApplication::processEvents();\n    if (probe.state() != symphony::OrchestratorState::AwaitingReply) {\n      err << \"orchestrator did not arm\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    probe.pause();\n    if (probe.state() != symphony::OrchestratorState::Paused ||\n        !probe.inject(QStringLiteral(\"use a template and noexcept\"), &orchError)) {\n      err << \"pause/inject failed\";\n      if (!orchError.isEmpty()) {\n        err << \": \" << orchError;\n      }\n      err << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    gate.hold = false;\n    probe.resume();\n    QEventLoop loop;\n    QTimer cap;\n    cap.setSingleShot(true);\n    QObject::connect(&cap, &QTimer::timeout, &loop, &QEventLoop::quit);\n    QObject::connect(&probe, &symphony::OrchestratorEngine::stateChanged, &loop, [&](int state) {\n      if (state == static_cast<int>(symphony::OrchestratorState::Complete) ||\n          state == static_cast<int>(symphony::OrchestratorState::Failed) ||\n          state == static_cast<int>(symphony::OrchestratorState::Cancelled)) {\n        loop.quit();\n      }\n    });\n    cap.start(3000);\n    loop.exec();\n    const symphony::OrchestratorSnapshot pausedRun = probe.snapshot();\n    if (probe.state() != symphony::OrchestratorState::Complete || !pausedRun.finalCode.contains(QStringLiteral(\"template\")) ||\n        !pausedRun.finalCode.contains(QStringLiteral(\"noexcept\"))) {\n      err << \"injected override did not reach the editor\\n\";\n      err << pausedRun.finalCode << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n\n    symphony::HandlerDock dock;\n    if (!dock.applyDocuments(boot.modes, boot.selectors, &orchError) || !dock.setModeId(QStringLiteral(\"advanced\"))) {\n      err << \"handler dock rejected documents\\n\";\n      if (!orchError.isEmpty()) {\n        err << orchError << '\\n';\n      }\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    dock.setBenchDelayMs(0);\n    if (!dock.engine()->setPanelIds(\n            {QStringLiteral(\"chatgpt\"), QStringLiteral(\"claude\"), QStringLiteral(\"gemini\")}, &orchError) ||\n        !dock.engine()->setRoundCount(2, &orchError)) {\n      err << orchError << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    dock.engine()->setTask(QStringLiteral(\"Write a C++ function that clamps an int to a closed range.\"));\n    QEventLoop dockLoop;\n    QTimer dockCap;\n    dockCap.setSingleShot(true);\n    QObject::connect(&dockCap, &QTimer::timeout, &dockLoop, &QEventLoop::quit);\n    QObject::connect(dock.engine(), &symphony::OrchestratorEngine::stateChanged, &dockLoop, [&](int state) {\n      if (state == static_cast<int>(symphony::OrchestratorState::Complete) ||\n          state == static_cast<int>(symphony::OrchestratorState::Failed) ||\n          state == static_cast<int>(symphony::OrchestratorState::Cancelled)) {\n        dockLoop.quit();\n      }\n    });\n    dock.engine()->start();\n    dockCap.start(3000);\n    dockLoop.exec();\n    if (dock.engine()->state() != symphony::OrchestratorState::Complete ||\n        !dock.editorText().contains(QStringLiteral(\"if (value < low) return low;\")) ||\n        !dock.engine()->snapshot().converged || dock.engine()->snapshot().turns.size() != 3) {\n      err << \"handler dock did not converge the 3-seat debate\\n\";\n      err << \"turns: \" << dock.engine()->snapshot().turns.size() << '\\n';\n      err << dock.editorText() << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n\n    const QByteArray samplePayload = QByteArrayLiteral(\"{\\\"ok\\\":true}\");\n    QByteArray framed = symphony::FrameCodec::encode(samplePayload);\n    QByteArray carry = framed;\n    QByteArray taken;\n    QString frameError;\n    if (symphony::FrameCodec::takeFrame(&carry, &taken, &frameError) != symphony::FrameStatus::Ok ||\n        taken != samplePayload || !carry.isEmpty()) {\n      err << \"frame codec failed to round-trip\\n\";\n      if (!frameError.isEmpty()) {\n        err << frameError << '\\n';\n      }\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    QByteArray partial = framed.left(framed.size() - 1);\n    if (symphony::FrameCodec::takeFrame(&partial, &taken, &frameError) != symphony::FrameStatus::NeedMore) {\n      err << \"frame codec consumed a partial frame\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n\n    symphony::LspClient lsp;\n    qint64 lspId = 0;\n    const QByteArray lspFrame =\n        lsp.previewRequest(QStringLiteral(\"initialize\"),\n                           QJsonObject{{QStringLiteral(\"rootUri\"), QStringLiteral(\"file:///src\")}}, &lspId);\n    QByteArray lspCarry = lspFrame;\n    QByteArray lspPayload;\n    if (symphony::FrameCodec::takeFrame(&lspCarry, &lspPayload, &frameError) != symphony::FrameStatus::Ok) {\n      err << \"lsp frame failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    const QJsonObject lspMessage = QJsonDocument::fromJson(lspPayload).object();\n    if (lspMessage.value(QStringLiteral(\"method\")).toString() != QStringLiteral(\"initialize\") ||\n        !lspMessage.value(QStringLiteral(\"id\")).isDouble() || lsp.methodFor(lspId) != QStringLiteral(\"initialize\")) {\n      err << \"lsp initialize request is malformed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    const qint64 initId = lsp.initialize(QStringLiteral(\"file:///workspace\"));\n    if (initId <= lspId || !lsp.methodFor(initId).isEmpty() && lsp.methodFor(initId) != QStringLiteral(\"initialize\")) {\n      err << \"lsp initialize helper did not queue\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n\n    symphony::DapClient dap;\n    int dapSeq = 0;\n    const QByteArray dapFrame = dap.previewRequest(\n        QStringLiteral(\"setBreakpoints\"),\n        QJsonObject{{QStringLiteral(\"source\"), QJsonObject{{QStringLiteral(\"path\"), QStringLiteral(\"clamp.cpp\")}}}},\n        &dapSeq);\n    QByteArray dapCarry = dapFrame;\n    QByteArray dapPayload;\n    if (symphony::FrameCodec::takeFrame(&dapCarry, &dapPayload, &frameError) != symphony::FrameStatus::Ok) {\n      err << \"dap frame failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    const QJsonObject dapMessage = QJsonDocument::fromJson(dapPayload).object();\n    if (dapMessage.value(QStringLiteral(\"type\")).toString() != QStringLiteral(\"request\") ||\n        dapMessage.value(QStringLiteral(\"command\")).toString() != QStringLiteral(\"setBreakpoints\") ||\n        dapMessage.value(QStringLiteral(\"seq\")).toInt() != dapSeq) {\n      err << \"dap setBreakpoints request is malformed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (dap.initialize(QStringLiteral(\"symphony\")) <= dapSeq) {\n      err << \"dap initialize did not advance seq\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n\n    symphony::CodeEditor editor;\n    editor.setLanguage(QStringLiteral(\"cpp\"));\n    editor.setPlainText(QStringLiteral(\"int clamp_value(int value) {\\n  if (value < low) return low;\\n}\\n\"));\n    if (editor.blockCount() < 3 || editor.lineNumberAreaWidth() < 8 || editor.language() != QStringLiteral(\"cpp\")) {\n      err << \"code editor gutter or language failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n\n    symphony::EditorTabs tabs;\n    tabs.landCode(QStringLiteral(\"template <typename T>\\nT clamp_value(T value) noexcept {\\n  if (value < low) return low;\\n}\\n\"),\n                  QStringLiteral(\"cpp\"));\n    if (tabs.count() != 1 || !tabs.currentText().contains(QStringLiteral(\"noexcept\")) ||\n        !tabs.currentText().contains(QStringLiteral(\"template\"))) {\n      err << \"editor tabs did not land the block\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n\n    symphony::ConsoleDock console;\n    console.execute(QStringLiteral(\"echo phase-4\"));\n    console.execute(QStringLiteral(\"help\"));\n    if (!console.transcript().contains(QStringLiteral(\"phase-4\")) ||\n        !console.transcript().contains(QStringLiteral(\"echo\"))) {\n      err << \"console did not execute\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n\n    QTemporaryDir temp;\n    if (!temp.isValid()) {\n      err << \"temp project dir failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    QFile sample(QDir(temp.path()).filePath(QStringLiteral(\"clamp.cpp\")));\n    if (!sample.open(QIODevice::WriteOnly)) {\n      err << \"temp file failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    sample.write(\"int x;\\n\");\n    sample.close();\n    symphony::ProjectTree tree;\n    tree.setRoot(temp.path());\n    tree.setPresentation(symphony::ProjectPresentation::Full);\n    if (!tree.relativePaths().contains(QStringLiteral(\"clamp.cpp\"))) {\n      err << \"project tree missed clamp.cpp\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n\n    symphony::BuildRunner runner;\n    runner.setProjectRoot(temp.path());\n    runner.setFlagsAllowed(false);\n    QString buildError;\n    if (runner.start({QStringLiteral(\"-DFOO=ON\")}, &buildError) ||\n        !buildError.contains(QStringLiteral(\"compiler flags\"))) {\n      err << \"build runner accepted flags while locked\\n\";\n      err << buildError << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    runner.setFlagsAllowed(true);\n    const symphony::BuildPlan plan = runner.plan({QStringLiteral(\"-DFOO=ON\")});\n    if (!plan.configureArgs.contains(QStringLiteral(\"-G\")) || !plan.configureArgs.contains(QStringLiteral(\"Ninja\")) ||\n        !plan.configureArgs.contains(QStringLiteral(\"-DFOO=ON\")) || !plan.buildArgs.contains(QStringLiteral(\"--build\")) ||\n        !plan.cleanArgs.contains(QStringLiteral(\"clean\"))) {\n      err << \"build plan is incomplete\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    symphony::BuildDiagnostic diagnostic;\n    const QString sample =\n        QStringLiteral(\"src/window/MainWindow.cpp:48:12: error: 'BuildRunner' was not declared in this scope\");\n    if (!symphony::BuildRunner::parseDiagnostic(sample, &diagnostic) || diagnostic.line != 48 || diagnostic.column != 12 ||\n        diagnostic.severity != symphony::DiagnosticSeverity::Error) {\n      err << \"gcc diagnostic parse failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    const QString msvc = QStringLiteral(\n        \"src\\\\editor\\\\CodeEditor.cpp(17,5): warning C4189: 'x': local variable is initialized but not referenced\");\n    if (!symphony::BuildRunner::parseDiagnostic(msvc, &diagnostic) || diagnostic.line != 17 || diagnostic.column != 5 ||\n        diagnostic.severity != symphony::DiagnosticSeverity::Warning) {\n      err << \"msvc diagnostic parse failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    runner.replay({QStringLiteral(\"-- Build files have been written to: build\"), sample,\n                   QStringLiteral(\"ninja: build stopped: subcommand failed.\")});\n    if (runner.state() != symphony::BuildState::Failed || runner.diagnostics().size() != 1 ||\n        runner.diagnostics().first().message != QStringLiteral(\"'BuildRunner' was not declared in this scope\")) {\n      err << \"build replay did not fail on the diagnostic\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n\n    const QByteArray abc(\"abc\");\n    const QString abcHex = QStringLiteral(\"ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad\");\n    if (symphony::Sha256::hex(symphony::Sha256::hash(QByteArray())) !=\n            QStringLiteral(\"e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855\") ||\n        symphony::Sha256::hex(symphony::Sha256::hash(abc)) != abcHex) {\n      err << \"sha256 test vector failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    symphony::Sha256 incremental;\n    incremental.update(QByteArray(\"ab\"));\n    incremental.update(QByteArray(\"c\"));\n    if (symphony::Sha256::hex(incremental.digest()) != abcHex) {\n      err << \"sha256 incremental failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (symphony::Sha256::hex(symphony::Sha256::hash(QByteArray(1000000, 'a'))) !=\n        QStringLiteral(\"cdc76e5c9914fb9281a1c7e284d73e67f1809a48a497200e046d39ccc7112cd0\")) {\n      err << \"sha256 length encoding failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    symphony::ArtifactSigner signer;\n    signer.setAllowed(false);\n    QString signError;\n    if (signer.sign(QStringLiteral(\"text\"), abc, QStringLiteral(\"text\"), &signError) ||\n        !signError.contains(QStringLiteral(\"signing is off\"))) {\n      err << \"signer accepted a locked mode\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    signer.setAllowed(true);\n    if (!signer.sign(QStringLiteral(\"text\"), abc, QStringLiteral(\"text\"), &signError) ||\n        !signer.verify(signer.payload()).contains(abcHex) ||\n        !signer.verify(QByteArray(\"abd\")).contains(QStringLiteral(\"signature mismatch\"))) {\n      err << \"signer verify failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n\n    QTemporaryDir stage;\n    if (!stage.isValid()) {\n      err << \"self stage dir failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    symphony::SelfUpdater updater;\n    updater.setAllowed(false);\n    QString selfError;\n    if (updater.start(&selfError) || !selfError.contains(QStringLiteral(\"self compiler is off\"))) {\n      err << \"self compiler accepted a locked mode\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    updater.setProjectRoot(stage.path());\n    updater.setAllowed(true);\n    const symphony::SelfPlan selfPlan = updater.plan();\n    if (!selfPlan.configureArgs.contains(QStringLiteral(\"-DSYMPHONY_SELF_BUILD=ON\")) ||\n        !selfPlan.stageDir.contains(QStringLiteral(\"build/self\")) ||\n        !selfPlan.buildArgs.contains(QStringLiteral(\"devnull-symphony\"))) {\n      err << \"self plan is incomplete\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    const QByteArray payload(\"new-binary\");\n    const QString install = QDir(stage.path()).filePath(QStringLiteral(\"bin/devnull-symphony\"));\n    QDir().mkpath(QFileInfo(install).absolutePath());\n    QFile currentFile(install);\n    if (!currentFile.open(QIODevice::WriteOnly)) {\n      err << \"self install target failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    currentFile.write(\"old\");\n    currentFile.close();\n    updater.setInstallTarget(install);\n    if (!updater.stagePayload(payload, &selfError) || updater.state() != symphony::SelfState::Staged) {\n      err << \"self stage failed\\n\";\n      err << selfError << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    const QString sealed = updater.digest();\n    QFile tamper(updater.stagedBinaryPath());\n    if (!tamper.open(QIODevice::WriteOnly | QIODevice::Truncate)) {\n      err << \"self tamper failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    tamper.write(\"tampered\");\n    tamper.close();\n    if (updater.apply(&selfError) || !selfError.contains(QStringLiteral(\"signature mismatch\"))) {\n      err << \"self apply accepted a tampered binary\\n\";\n      err << selfError << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (!updater.stagePayload(payload, &selfError) || updater.digest() != sealed || !updater.apply(&selfError)) {\n      err << \"self apply failed\\n\";\n      err << selfError << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    QFile installed(install);\n    if (!installed.open(QIODevice::ReadOnly) || installed.readAll() != payload ||\n        !QFile::exists(install + QStringLiteral(\".prev\"))) {\n      err << \"self install did not swap the binary\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (!updater.stagePayload(payload, &selfError)) {\n      err << \"self restage failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    updater.setApplyGate(3, true);\n    if (updater.apply(&selfError) || !selfError.contains(QStringLiteral(\"problems block apply\"))) {\n      err << \"self apply ignored the problem gate\\n\";\n      err << selfError << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    updater.setApplyGate(0, false);\n    if (updater.apply(&selfError) || !selfError.contains(QStringLiteral(\"json invalid\"))) {\n      err << \"self apply ignored the json gate\\n\";\n      err << selfError << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    updater.setApplyGate(0, true);\n    const QByteArray lkg(\"int main(){ return 0; }\\n\");\n    updater.snapshotLkg(QStringLiteral(\"scratch.cpp\"), lkg);\n    QByteArray restored;\n    if (!updater.rollback(&restored, &selfError) || restored != lkg || updater.lkgDigest().size() != 64) {\n      err << \"self rollback missed the lkg snapshot\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    symphony::SelfUpdater emptyGate;\n    if (emptyGate.rollback(nullptr, &selfError) || !selfError.contains(QStringLiteral(\"no lkg snapshot\"))) {\n      err << \"self rollback invented a snapshot\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    const QString acceptedClamp = QStringLiteral(\n        \"int clamp_value(int value, int low, int high) {\\n\"\n        \"  if (value < low) return low;\\n\"\n        \"  if (value > high) return high;\\n\"\n        \"  return value;\\n\"\n        \"}\\n\");\n    const symphony::BenchDraft converged =\n        symphony::composeBench(QStringLiteral(\"referee\"), 2, QStringLiteral(\"clamp a value\"), QString(), acceptedClamp);\n    const QString sampleDiff = symphony::unifiedDiff(QStringLiteral(\"int a;\\n\"), QStringLiteral(\"int b;\\n\"), QStringLiteral(\"buffer\"));\n    if (!converged.prose.startsWith(QStringLiteral(\"[CONVERGED]\")) || !converged.prose.contains(QStringLiteral(\"--- a/\")) ||\n        !sampleDiff.contains(QStringLiteral(\"-int a;\")) || !sampleDiff.contains(QStringLiteral(\"+int b;\"))) {\n      err << \"referee diff did not converge\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (symphony::InterfaceScanner::matchConfidence(QStringLiteral(\"#id\"), 1) != QStringLiteral(\"EXACT\") ||\n        symphony::InterfaceScanner::matchConfidence(QStringLiteral(\"button.send\"), 4) != QStringLiteral(\"HEURISTIC\") ||\n        symphony::InterfaceScanner::matchConfidence(QString(), 0) != QStringLiteral(\"MISSING\")) {\n      err << \"selector confidence mismatch\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    symphony::SimDock trialDock;\n    trialDock.setProgram(QStringLiteral(\"CMakeLists.txt\"), QStringLiteral(\"project(symphony)\\n\"));\n    const QString trialImage = QStringLiteral(\n        \"int clamp_value(int value, int low, int high) {\\n\"\n        \"  if (low > high) {\\n\"\n        \"    int hold = low;\\n\"\n        \"    low = high;\\n\"\n        \"    high = hold;\\n\"\n        \"  }\\n\"\n        \"  if (value < low) return low;\\n\"\n        \"  if (value > high) return high;\\n\"\n        \"  return value;\\n\"\n        \"}\\n\");\n    trialDock.preview(QStringLiteral(\"clamp.cpp\"), trialImage);\n    if (!trialDock.previewing() || trialDock.verdict() != QStringLiteral(\"passed\") ||\n        !trialDock.transcript().contains(QStringLiteral(\"trial\"))) {\n      err << \"guest trial did not run the patch\\n\";\n      err << trialDock.verdict() << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    trialDock.clearPreview();\n    if (trialDock.previewing() || trialDock.verdict() != QStringLiteral(\"no-entry\")) {\n      err << \"guest trial did not return to the editor\\n\";\n      err << trialDock.verdict() << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n\n    symphony::MainWindow window(boot.modes, boot.selectors, boot.errors, temp.path());\n    window.resize(1280, 800);\n    window.show();\n    QCoreApplication::processEvents();\n    if (window.editors() == nullptr || window.editors()->count() < 1 || window.projectTree()->root().isEmpty()) {\n      err << \"main window did not open an editor\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    window.consoleDock()->execute(QStringLiteral(\"echo from-main\"));\n    if (!window.consoleDock()->transcript().contains(QStringLiteral(\"from-main\"))) {\n      err << \"main window console failed\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (!window.setActiveMode(QStringLiteral(\"beginner\")) ||\n        !window.consoleDock()->execute(QStringLiteral(\"lsp initialize\")).contains(QStringLiteral(\"lsp is off\"))) {\n      err << \"beginner mode did not gate lsp\\n\";\n      err << window.consoleDock()->transcript() << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (!window.setActiveMode(QStringLiteral(\"developer\")) ||\n        !window.consoleDock()->execute(QStringLiteral(\"lsp initialize\")).contains(QStringLiteral(\"initialize\")) ||\n        !window.consoleDock()->execute(QStringLiteral(\"dap launch\")).contains(QStringLiteral(\"launch\"))) {\n      err << \"developer lsp/dap commands failed\\n\";\n      err << window.consoleDock()->transcript() << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    window.editors()->landCode(QStringLiteral(\"int landed = 1;\\n\"), QStringLiteral(\"cpp\"));\n    if (!window.editors()->currentText().contains(QStringLiteral(\"int landed\"))) {\n      err << \"main window did not accept landed code\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (!window.setActiveMode(QStringLiteral(\"beginner\")) ||\n        !window.consoleDock()->execute(QStringLiteral(\"build -DFOO=ON\")).contains(QStringLiteral(\"compiler flags\"))) {\n      err << \"beginner mode did not gate build flags\\n\";\n      err << window.consoleDock()->transcript() << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (!window.setActiveMode(QStringLiteral(\"advanced\")) ||\n        !window.consoleDock()->execute(QStringLiteral(\"build break\")).contains(QStringLiteral(\"not declared\"))) {\n      err << \"build break did not report the diagnostic\\n\";\n      err << window.consoleDock()->transcript() << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    auto* signButton = window.findChild<QPushButton*>(QStringLiteral(\"signButton\"));\n    auto* selfButton = window.findChild<QPushButton*>(QStringLiteral(\"selfButton\"));\n    if (signButton == nullptr || selfButton == nullptr) {\n      err << \"sign or self button is missing\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (!window.setActiveMode(QStringLiteral(\"beginner\")) || signButton->isEnabled() || selfButton->isEnabled() ||\n        !window.consoleDock()->execute(QStringLiteral(\"sign text abc\")).contains(QStringLiteral(\"signing is off\")) ||\n        !window.consoleDock()->execute(QStringLiteral(\"brain train\")).contains(QStringLiteral(\"brain train is off\")) ||\n        !window.consoleDock()->execute(QStringLiteral(\"brain reset\")).contains(QStringLiteral(\"brain reset is off\"))) {\n      err << \"beginner mode did not gate signing\\n\";\n      err << window.consoleDock()->transcript() << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (!window.setActiveMode(QStringLiteral(\"advanced\")) || !signButton->isEnabled() || selfButton->isEnabled() ||\n        !window.consoleDock()->execute(QStringLiteral(\"sign text abc\")).contains(abcHex) ||\n        !window.consoleDock()->execute(QStringLiteral(\"sign verify\")).contains(QStringLiteral(\"signature matches\")) ||\n        !window.consoleDock()->execute(QStringLiteral(\"self build\")).contains(QStringLiteral(\"self compiler is off\"))) {\n      err << \"advanced signing failed\\n\";\n      err << window.consoleDock()->transcript() << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    if (!window.setActiveMode(QStringLiteral(\"developer\")) || !selfButton->isEnabled() ||\n        !window.consoleDock()->execute(QStringLiteral(\"self plan\")).contains(QStringLiteral(\"SYMPHONY_SELF_BUILD=ON\")) ||\n        !window.consoleDock()->execute(QStringLiteral(\"journal\")).contains(QStringLiteral(\"wrote symphony-journal.md\")) ||\n        !window.consoleDock()->execute(QStringLiteral(\"brain train\")).contains(QStringLiteral(\"trained\")) ||\n        !window.consoleDock()->execute(QStringLiteral(\"brain recall landed\")).contains(QStringLiteral(\"landed\"))) {\n      err << \"developer self plan failed\\n\";\n      err << window.consoleDock()->transcript() << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    const QVector<double> embedded = symphony::embedText(QStringLiteral(\"clamp_value\"));\n    const QVector<double> again = symphony::embedText(QStringLiteral(\"clamp_value\"));\n    bool nonzero = false;\n    for (const double value : embedded) {\n      if (value != 0.0) {\n        nonzero = true;\n      }\n    }\n    if (embedded.size() != 64 || !nonzero || symphony::cosine(embedded, again) < 0.999) {\n      err << \"local embedder drifted\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    symphony::CablaView beginnerView;\n    beginnerView.modeId = QStringLiteral(\"beginner\");\n    symphony::CablaView developerView;\n    developerView.modeId = QStringLiteral(\"developer\");\n    developerView.design = true;\n    developerView.pulse = true;\n    if (symphony::cablaAllow(QStringLiteral(\"operator\"), beginnerView, QStringLiteral(\"brain-train\")).allowed ||\n        symphony::cablaAllow(QStringLiteral(\"agent\"), beginnerView, QStringLiteral(\"vault-reveal\")).allowed ||\n        symphony::cablaAllow(QStringLiteral(\"operator\"), beginnerView, QStringLiteral(\"live-provider\")).allowed ||\n        !symphony::cablaAllow(QStringLiteral(\"operator\"), developerView, QStringLiteral(\"brain-train\")).allowed ||\n        !symphony::cablaAllow(QStringLiteral(\"operator\"), developerView, QStringLiteral(\"live-provider\")).allowed ||\n        symphony::boundContext({QString(80, QLatin1Char('a')), QStringLiteral(\"tail\")}, 20).size() > 20) {\n      err << \"cabla gate drifted\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    symphony::CassBrain memory;\n    if (!memory.train({{QStringLiteral(\"editor\"), QStringLiteral(\"int clamp_value(int value, int low, int high) { return value; }\")}})\n             .contains(QStringLiteral(\"trained\")) ||\n        memory.recall(QStringLiteral(\"clamp_value\")).isEmpty() ||\n        !memory.recall(QStringLiteral(\"clamp_value\")).first().text.contains(QStringLiteral(\"clamp_value\"))) {\n      err << \"cass brain recall missed the trained chunk\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    memory.reset();\n    if (!memory.recall(QStringLiteral(\"clamp_value\")).isEmpty()) {\n      err << \"cass brain reset left a chunk\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    symphony::SettingsStore store;\n    if (store.contextBudget() != 12000) {\n      err << \"settings budget drifted before a profile\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    store.setProfile(QStringLiteral(\"deep-work\"), true);\n    if (store.contextBudget() != 900) {\n      err << \"deep-work budget drifted\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    store.setProfile(QStringLiteral(\"swarm\"), true);\n    QString vaultError;\n    QString seal;\n    if (store.contextBudget() != 1800 || !store.sealVault(QStringLiteral(\"test-pass\"), QString(), &vaultError) ||\n        !store.putSecret(QStringLiteral(\"openai\"), QStringLiteral(\"sk-local\"), QStringLiteral(\"test-pass\"), &seal, &vaultError) ||\n        store.reveal(QStringLiteral(\"openai\"), QStringLiteral(\"nope\"), &vaultError) == QStringLiteral(\"sk-local\") ||\n        store.reveal(QStringLiteral(\"openai\"), QStringLiteral(\"test-pass\"), &vaultError) != QStringLiteral(\"sk-local\")) {\n      err << \"vault seal did not round-trip\\n\";\n      err << vaultError << '\\n';\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    const symphony::DesignArtifact art =\n        symphony::synthesizeDesign(QStringLiteral(\"a button dock\"), {QStringLiteral(\"Send\")});\n    const symphony::BenchDraft pulsed = symphony::composeBench(\n        QStringLiteral(\"critic\"), 2, QStringLiteral(\"clamp a value\"), QString(), QStringLiteral(\"int draft;\\n\"),\n        QStringLiteral(\"Neural pulse: consider a lock-free single-producer queue.\"));\n    const symphony::GuestReport cassGuest = symphony::runGuest(\n        QStringLiteral(\"cass-os\"), QStringLiteral(\"landed.cpp\"),\n        QStringLiteral(\"int clamp_value(int value, int low, int high) {\\n  if (value < low) return low;\\n  if (value > high) return high;\\n  return value;\\n}\\n\"));\n    if (!art.qss.contains(QStringLiteral(\"QPushButton\")) || !art.component.contains(QStringLiteral(\"button\")) ||\n        !pulsed.prose.contains(QStringLiteral(\"lock-free\")) || pulsed.code.contains(QStringLiteral(\"lock-free\")) ||\n        cassGuest.verdict != QStringLiteral(\"passed\") || !cassGuest.lines.join(QLatin1Char(' ')).contains(QStringLiteral(\"Cass Brain\")) ||\n        !cassGuest.lines.join(QLatin1Char(' ')).contains(QStringLiteral(\"cass$\"))) {\n      err << \"design, pulse, or cass guest drifted\\n\";\n      err << \"symphony-verify: failed\\n\";\n      return 1;\n    }\n    window.hide();\n\n    out << \"symphony-verify: ok\\n\";\n    out << \"modes: \" << boot.modes.value(QStringLiteral(\"modes\")).toArray().size() << '\\n';\n    out << \"providers: \" << bridge.providerCount() << '\\n';\n    out << \"tokens: \" << symphony::ThemeEngine::instance().tokenNames().size() << '\\n';\n    out << \"stylesheet-bytes: \" << sheet.toUtf8().size() << '\\n';\n    out << \"bridge-script-bytes: \" << injection.toUtf8().size() << '\\n';\n    out << \"orchestrator-turns: \" << dock.engine()->snapshot().turns.size() << '\\n';\n    out << \"editor-bytes: \" << dock.editorText().toUtf8().size() << '\\n';\n    out << \"modes-path: \" << boot.modesPath << '\\n';\n    out << \"selectors-path: \" << boot.selectorsPath << '\\n';\n    return 0;\n  }\n\n  QString projectRoot = QDir::currentPath();\n  {\n    QDir dir(QCoreApplication::applicationDirPath());\n    for (int hop = 0; hop < 8; ++hop) {\n      if (QFile::exists(dir.filePath(QStringLiteral(\"CMakeLists.txt\")))) {\n        projectRoot = dir.absolutePath();\n        break;\n      }\n      if (!dir.cdUp()) {\n        break;\n      }\n    }\n  }\n\n  symphony::MainWindow window(boot.modes, boot.selectors, boot.errors, projectRoot);\n  window.show();\n  return application.exec();\n}\n",
		language: "cpp"
	},
	{
		path: "src/theme/ThemeEngine.h",
		body: "#pragma once\n\n#include <QColor>\n#include <QFont>\n#include <QHash>\n#include <QJsonObject>\n#include <QObject>\n#include <QString>\n#include <QStringList>\n\nclass QApplication;\nclass QWidget;\n\nnamespace symphony {\n\n// Owns the obsidian palette, the generated QSS, and live token overrides.\n// One instance per process. install() paints QApplication; later docks call\n// color() / monoFont() from their paintEvent overrides.\nclass ThemeEngine final : public QObject {\n  Q_OBJECT\n\n public:\n  static ThemeEngine& instance();\n\n  void install(QApplication& app);\n  void applyTo(QWidget& root) const;\n\n  [[nodiscard]] QString styleSheet() const;\n  [[nodiscard]] QColor color(const QString& token) const;\n  [[nodiscard]] bool hasToken(const QString& token) const;\n  [[nodiscard]] QStringList tokenNames() const;\n\n  [[nodiscard]] QFont uiFont(int pixelSize = 13, int weight = QFont::Normal) const;\n  [[nodiscard]] QFont monoFont(int pixelSize = 13, int weight = QFont::Normal) const;\n  [[nodiscard]] QString uiFamily() const;\n  [[nodiscard]] QString monoFamily() const;\n\n  // Unknown names are stored and returned by color(), but the generated QSS\n  // only references the built-in token set. Explicit overrides win over accent bias.\n  void setToken(const QString& token, const QColor& color);\n  void setAccentBias(int bias);\n  [[nodiscard]] int accentBias() const;\n\n  [[nodiscard]] bool loadOverrides(const QString& qssPath, QString* error);\n  [[nodiscard]] bool saveSnapshot(const QString& qssPath, QString* error) const;\n  void clearOverrides();\n\n  [[nodiscard]] QJsonObject tokensJson() const;\n\n signals:\n  void themeChanged();\n\n private:\n  ThemeEngine();\n  ~ThemeEngine() override = default;\n\n  ThemeEngine(const ThemeEngine&) = delete;\n  ThemeEngine& operator=(const ThemeEngine&) = delete;\n\n  void seedBases();\n  void deriveTokens();\n  void rebuild();\n  [[nodiscard]] QString buildStyleSheet() const;\n  void ensureFonts();\n  void applyPalette(QApplication& app) const;\n  [[nodiscard]] QString css(const QString& token) const;\n\n  QHash<QString, QColor> bases_;\n  QHash<QString, QColor> overrides_;\n  QHash<QString, QColor> tokens_;\n  QString styleSheet_;\n  QString userQss_;\n  int accentBias_ = 100;\n  bool fontsReady_ = false;\n  bool hooked_ = false;\n  QApplication* app_ = nullptr;\n  QString uiFamily_;\n  QString monoFamily_;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/theme/ThemeEngine.cpp",
		body: "#include \"theme/ThemeEngine.h\"\n\n#include <QApplication>\n#include <QDir>\n#include <QFile>\n#include <QFileInfo>\n#include <QFontDatabase>\n#include <QJsonObject>\n#include <QList>\n#include <QPair>\n#include <QStyleFactory>\n#include <QWidget>\n\n#include <algorithm>\n\nnamespace symphony {\nnamespace {\n\nQColor mix(const QColor& a, const QColor& b, qreal t) {\n  const qreal u = std::clamp(t, 0.0, 1.0);\n  return QColor::fromRgbF(a.redF() * (1.0 - u) + b.redF() * u,\n                          a.greenF() * (1.0 - u) + b.greenF() * u,\n                          a.blueF() * (1.0 - u) + b.blueF() * u,\n                          a.alphaF() * (1.0 - u) + b.alphaF() * u);\n}\n\nQString rgba(const QColor& color) {\n  return QStringLiteral(\"rgba(%1,%2,%3,%4)\")\n      .arg(color.red())\n      .arg(color.green())\n      .arg(color.blue())\n      .arg(QString::number(color.alphaF(), 'f', 3));\n}\n\nQString pickFamily(const QStringList& preferred, const QString& fallback) {\n  const QStringList families = QFontDatabase::families();\n  for (const QString& name : preferred) {\n    for (const QString& have : families) {\n      if (have.compare(name, Qt::CaseInsensitive) == 0) {\n        return have;\n      }\n    }\n  }\n  return fallback;\n}\n\n}  // namespace\n\nThemeEngine& ThemeEngine::instance() {\n  static ThemeEngine engine;\n  return engine;\n}\n\nThemeEngine::ThemeEngine() : QObject(nullptr) {\n  uiFamily_ = QStringLiteral(\"Segoe UI\");\n  monoFamily_ = QStringLiteral(\"monospace\");\n  seedBases();\n  deriveTokens();\n  rebuild();\n}\n\nvoid ThemeEngine::seedBases() {\n  bases_.clear();\n  bases_.insert(QStringLiteral(\"bg0\"), QColor(0x07, 0x08, 0x0c));\n  bases_.insert(QStringLiteral(\"bg1\"), QColor(0x0c, 0x0e, 0x14));\n  bases_.insert(QStringLiteral(\"bg2\"), QColor(0x12, 0x15, 0x1c));\n  bases_.insert(QStringLiteral(\"bg3\"), QColor(0x1a, 0x1e, 0x28));\n  bases_.insert(QStringLiteral(\"bg4\"), QColor(0x22, 0x27, 0x34));\n  bases_.insert(QStringLiteral(\"fg\"), QColor(0xe7, 0xe9, 0xef));\n  bases_.insert(QStringLiteral(\"fgMuted\"), QColor(0x8b, 0x93, 0xa7));\n  bases_.insert(QStringLiteral(\"fgSubtle\"), QColor(0x5c, 0x64, 0x78));\n  bases_.insert(QStringLiteral(\"fgDisabled\"), QColor(0x3d, 0x44, 0x56));\n  bases_.insert(QStringLiteral(\"line\"), QColor(0x23, 0x28, 0x36));\n  bases_.insert(QStringLiteral(\"lineStrong\"), QColor(0x2e, 0x35, 0x44));\n  bases_.insert(QStringLiteral(\"cyan\"), QColor(0x3e, 0xe0, 0xff));\n  bases_.insert(QStringLiteral(\"violet\"), QColor(0xa7, 0x8b, 0xfa));\n  bases_.insert(QStringLiteral(\"danger\"), QColor(0xfb, 0x71, 0x85));\n  bases_.insert(QStringLiteral(\"ok\"), QColor(0x34, 0xd3, 0x99));\n  bases_.insert(QStringLiteral(\"warn\"), QColor(0xfb, 0xbf, 0x24));\n}\n\nvoid ThemeEngine::deriveTokens() {\n  tokens_ = bases_;\n  const QColor bg0 = bases_.value(QStringLiteral(\"bg0\"));\n  const QColor cyan = bases_.value(QStringLiteral(\"cyan\"));\n  const QColor violet = bases_.value(QStringLiteral(\"violet\"));\n  const bool cyanPrimary = accentBias_ >= 50;\n  const QColor accent = cyanPrimary ? cyan : violet;\n  const QColor accentAlt = cyanPrimary ? violet : cyan;\n\n  tokens_.insert(QStringLiteral(\"accent\"), accent);\n  tokens_.insert(QStringLiteral(\"accentFg\"), bg0);\n  tokens_.insert(QStringLiteral(\"accentMuted\"), mix(bg0, accent, 0.16));\n  tokens_.insert(QStringLiteral(\"accentAlt\"), accentAlt);\n  tokens_.insert(QStringLiteral(\"accentAltMuted\"), mix(bg0, accentAlt, 0.16));\n\n  QColor selection = accent;\n  selection.setAlpha(56);\n  tokens_.insert(QStringLiteral(\"selection\"), selection);\n\n  QColor danger = bases_.value(QStringLiteral(\"danger\"));\n  QColor ok = bases_.value(QStringLiteral(\"ok\"));\n  QColor warn = bases_.value(QStringLiteral(\"warn\"));\n  tokens_.insert(QStringLiteral(\"dangerMuted\"), mix(bg0, danger, 0.18));\n  tokens_.insert(QStringLiteral(\"okMuted\"), mix(bg0, ok, 0.18));\n  tokens_.insert(QStringLiteral(\"warnMuted\"), mix(bg0, warn, 0.18));\n\n  for (auto it = overrides_.cbegin(); it != overrides_.cend(); ++it) {\n    tokens_.insert(it.key(), it.value());\n  }\n}\n\nvoid ThemeEngine::rebuild() {\n  deriveTokens();\n  styleSheet_ = buildStyleSheet();\n  if (!userQss_.trimmed().isEmpty()) {\n    styleSheet_.append(QStringLiteral(\"\\n/* operator overrides */\\n\"));\n    styleSheet_.append(userQss_);\n    if (!styleSheet_.endsWith(QLatin1Char('\\n'))) {\n      styleSheet_.append(QLatin1Char('\\n'));\n    }\n  }\n}\n\nQString ThemeEngine::css(const QString& token) const {\n  return rgba(tokens_.value(token));\n}\n\nQString ThemeEngine::buildStyleSheet() const {\n  const QString bg0 = css(QStringLiteral(\"bg0\"));\n  const QString bg1 = css(QStringLiteral(\"bg1\"));\n  const QString bg2 = css(QStringLiteral(\"bg2\"));\n  const QString bg3 = css(QStringLiteral(\"bg3\"));\n  const QString bg4 = css(QStringLiteral(\"bg4\"));\n  const QString fg = css(QStringLiteral(\"fg\"));\n  const QString muted = css(QStringLiteral(\"fgMuted\"));\n  const QString subtle = css(QStringLiteral(\"fgSubtle\"));\n  const QString disabled = css(QStringLiteral(\"fgDisabled\"));\n  const QString line = css(QStringLiteral(\"line\"));\n  const QString lineStrong = css(QStringLiteral(\"lineStrong\"));\n  const QString accent = css(QStringLiteral(\"accent\"));\n  const QString accentFg = css(QStringLiteral(\"accentFg\"));\n  const QString accentMuted = css(QStringLiteral(\"accentMuted\"));\n  const QString accentAlt = css(QStringLiteral(\"accentAlt\"));\n  const QString selection = css(QStringLiteral(\"selection\"));\n  const QString danger = css(QStringLiteral(\"danger\"));\n  const QString dangerMuted = css(QStringLiteral(\"dangerMuted\"));\n  const QString ok = css(QStringLiteral(\"ok\"));\n  const QString warn = css(QStringLiteral(\"warn\"));\n  const QString ui = uiFamily_;\n  const QString mono = monoFamily_;\n\n  const QString qss = QStringLiteral(R\"QSS(\n* { outline: 0; }\n\nQWidget {\n  background-color: __T1__;\n  color: __T2__;\n  font-family: \"__T3__\";\n  font-size: 13px;\n  selection-background-color: __T4__;\n  selection-color: __T2__;\n}\n\nQLabel { background: transparent; color: __T2__; }\nQLabel[symphonyRole=\"muted\"] { color: __T5__; }\nQLabel[symphonyRole=\"subtle\"] { color: __T6__; }\nQLabel[symphonyRole=\"accent\"] { color: __T7__; }\nQLabel[symphonyRole=\"danger\"] { color: __T8__; }\nQLabel[symphonyRole=\"ok\"] { color: __T9__; }\n\nQWidget#titleBar {\n  background-color: __T10__;\n  border: none;\n  border-bottom: 1px solid __T11__;\n}\nQWidget#statusBar {\n  background-color: __T10__;\n  border: none;\n  border-top: 1px solid __T11__;\n}\nQFrame#pane {\n  background-color: __T10__;\n  border: none;\n}\nQFrame#paneAlt {\n  background-color: __T1__;\n  border: none;\n}\nQFrame#banner {\n  background-color: __T12__;\n  border: none;\n  border-bottom: 1px solid __T11__;\n}\nQWidget#pillBar {\n  background-color: __T10__;\n  border: none;\n  border-bottom: 1px solid __T11__;\n}\n\nQMainWindow, QDialog, QDockWidget {\n  background-color: __T1__;\n  color: __T2__;\n  border: 1px solid __T11__;\n}\nQDockWidget::title {\n  background: __T10__;\n  color: __T5__;\n  padding: 6px 10px;\n  border: none;\n  border-bottom: 1px solid __T11__;\n  text-align: left;\n}\nQDockWidget::close-button, QDockWidget::float-button {\n  background: transparent;\n  border: none;\n  padding: 2px;\n}\n\nQPushButton, QToolButton {\n  background-color: __T13__;\n  color: __T2__;\n  border: 1px solid __T11__;\n  border-radius: 8px;\n  padding: 6px 12px;\n  min-height: 18px;\n}\nQPushButton:hover, QToolButton:hover {\n  background-color: __T14__;\n  border-color: __T15__;\n}\nQPushButton:pressed, QToolButton:pressed {\n  background-color: __T1__;\n}\nQPushButton:disabled, QToolButton:disabled {\n  color: __T16__;\n  border-color: __T11__;\n  background-color: __T10__;\n}\nQPushButton:focus, QToolButton:focus {\n  border: 1px solid __T7__;\n}\nQPushButton[symphonyRole=\"primary\"] {\n  background-color: __T17__;\n  color: __T7__;\n  border: 1px solid __T7__;\n  border-radius: 999px;\n  font-weight: 600;\n  padding: 6px 14px;\n}\nQPushButton[symphonyRole=\"primary\"]:hover {\n  background-color: __T14__;\n}\nQPushButton[symphonyRole=\"primary\"]:pressed {\n  background-color: __T1__;\n}\nQPushButton[symphonyRole=\"ghost\"], QToolButton[symphonyRole=\"ghost\"] {\n  background-color: transparent;\n  border: 1px solid transparent;\n  color: __T5__;\n  border-radius: 8px;\n}\nQPushButton[symphonyRole=\"ghost\"]:hover, QToolButton[symphonyRole=\"ghost\"]:hover {\n  background-color: __T13__;\n  color: __T2__;\n  border-color: __T11__;\n}\nQPushButton[symphonyRole=\"pill\"] {\n  background-color: transparent;\n  color: __T5__;\n  border: 1px solid transparent;\n  border-radius: 999px;\n  padding: 4px 12px;\n  font-weight: 600;\n}\nQPushButton[symphonyRole=\"pill\"]:hover {\n  background-color: __T13__;\n  color: __T2__;\n  border-color: __T11__;\n}\nQPushButton[symphonyRole=\"pill\"]:checked {\n  background-color: __T17__;\n  color: __T7__;\n  border: 1px solid __T7__;\n}\nQPushButton[symphonyRole=\"danger\"] {\n  background-color: __T12__;\n  color: __T8__;\n  border: 1px solid __T8__;\n}\n\nQLineEdit, QComboBox, QSpinBox, QDoubleSpinBox, QDateTimeEdit {\n  background-color: __T1__;\n  color: __T2__;\n  border: 1px solid __T11__;\n  border-radius: 8px;\n  padding: 6px 10px;\n  min-height: 18px;\n  selection-background-color: __T4__;\n  selection-color: __T2__;\n}\nQLineEdit:focus, QComboBox:focus, QSpinBox:focus, QDoubleSpinBox:focus {\n  border: 1px solid __T7__;\n}\nQLineEdit:disabled, QComboBox:disabled {\n  color: __T16__;\n  background-color: __T10__;\n}\nQLineEdit[echoMode=\"2\"] { lineedit-password-character: 9679; }\nQComboBox::drop-down {\n  subcontrol-origin: padding;\n  subcontrol-position: top right;\n  width: 22px;\n  border: none;\n  background: transparent;\n}\nQComboBox::down-arrow {\n  width: 0;\n  height: 0;\n  border-left: 4px solid transparent;\n  border-right: 4px solid transparent;\n  border-top: 5px solid __T5__;\n}\nQComboBox QAbstractItemView {\n  background-color: __T10__;\n  color: __T2__;\n  border: 1px solid __T15__;\n  selection-background-color: __T13__;\n  selection-color: __T7__;\n  outline: 0;\n  padding: 4px;\n}\n\nQPlainTextEdit, QTextEdit, QTextBrowser {\n  background-color: __T1__;\n  color: __T2__;\n  border: 1px solid __T11__;\n  border-radius: 8px;\n  padding: 8px;\n  selection-background-color: __T4__;\n  selection-color: __T2__;\n  font-family: \"__T18__\";\n  font-size: 12px;\n}\nQPlainTextEdit:focus, QTextEdit:focus { border: 1px solid __T7__; }\n\nQTreeView, QListView, QTableView, QTreeWidget, QListWidget, QTableWidget {\n  background-color: __T10__;\n  color: __T2__;\n  border: none;\n  outline: 0;\n  alternate-background-color: __T1__;\n  font-size: 13px;\n}\nQTreeView::item, QListView::item, QTableView::item {\n  padding: 4px 8px;\n  border: none;\n  color: __T2__;\n}\nQTreeView::item:hover, QListView::item:hover, QTableView::item:hover {\n  background-color: __T13__;\n}\nQTreeView::item:selected, QListView::item:selected, QTableView::item:selected {\n  background-color: __T14__;\n  color: __T7__;\n}\nQTreeView::branch { background: transparent; }\nQHeaderView {\n  background-color: __T10__;\n  color: __T5__;\n  border: none;\n}\nQHeaderView::section {\n  background-color: __T10__;\n  color: __T5__;\n  border: none;\n  border-bottom: 1px solid __T11__;\n  border-right: 1px solid __T11__;\n  padding: 6px 8px;\n  font-weight: 600;\n}\nQTableCornerButton::section {\n  background-color: __T10__;\n  border: none;\n  border-bottom: 1px solid __T11__;\n}\n\nQTabWidget::pane {\n  background: __T10__;\n  border: 1px solid __T11__;\n  border-radius: 8px;\n  top: -1px;\n}\nQTabBar { background: transparent; qproperty-drawBase: 0; }\nQTabBar::tab {\n  background: transparent;\n  color: __T5__;\n  border: 1px solid transparent;\n  border-bottom: none;\n  border-top-left-radius: 8px;\n  border-top-right-radius: 8px;\n  padding: 6px 12px;\n  margin-right: 2px;\n}\nQTabBar::tab:hover { color: __T2__; background: __T13__; }\nQTabBar::tab:selected {\n  color: __T7__;\n  background: __T10__;\n  border: 1px solid __T11__;\n  border-bottom: 1px solid __T10__;\n}\n\nQSplitter { background: transparent; }\nQSplitter::handle { background-color: __T11__; }\nQSplitter::handle:horizontal { width: 1px; }\nQSplitter::handle:vertical { height: 1px; }\nQSplitter::handle:hover { background-color: __T7__; }\n\nQScrollBar:vertical {\n  background: transparent;\n  width: 10px;\n  margin: 2px;\n  border: none;\n}\nQScrollBar:horizontal {\n  background: transparent;\n  height: 10px;\n  margin: 2px;\n  border: none;\n}\nQScrollBar::handle:vertical, QScrollBar::handle:horizontal {\n  background: __T15__;\n  border-radius: 4px;\n  min-height: 24px;\n  min-width: 24px;\n}\nQScrollBar::handle:vertical:hover, QScrollBar::handle:horizontal:hover {\n  background: __T5__;\n}\nQScrollBar::add-line, QScrollBar::sub-line,\nQScrollBar::add-page, QScrollBar::sub-page {\n  background: transparent;\n  height: 0;\n  width: 0;\n  border: none;\n}\nQScrollArea { border: none; background: transparent; }\nQAbstractScrollArea { background: __T10__; }\n\nQMenu {\n  background-color: __T10__;\n  color: __T2__;\n  border: 1px solid __T15__;\n  padding: 4px;\n}\nQMenu::item {\n  background: transparent;\n  padding: 6px 18px 6px 12px;\n  border-radius: 6px;\n}\nQMenu::item:selected { background-color: __T13__; color: __T7__; }\nQMenu::separator {\n  height: 1px;\n  background: __T11__;\n  margin: 4px 8px;\n}\nQMenuBar {\n  background-color: __T10__;\n  color: __T5__;\n  border-bottom: 1px solid __T11__;\n}\nQMenuBar::item {\n  background: transparent;\n  padding: 6px 10px;\n}\nQMenuBar::item:selected { color: __T2__; background: __T13__; }\n\nQToolTip {\n  background-color: __T14__;\n  color: __T2__;\n  border: 1px solid __T15__;\n  padding: 6px 8px;\n  font-size: 12px;\n}\n\nQCheckBox, QRadioButton { background: transparent; color: __T2__; spacing: 8px; }\nQCheckBox::indicator, QRadioButton::indicator {\n  width: 14px;\n  height: 14px;\n  border: 1px solid __T15__;\n  background: __T1__;\n}\nQCheckBox::indicator { border-radius: 4px; }\nQRadioButton::indicator { border-radius: 7px; }\nQCheckBox::indicator:checked, QRadioButton::indicator:checked {\n  background: __T7__;\n  border: 1px solid __T7__;\n}\nQCheckBox::indicator:hover, QRadioButton::indicator:hover { border-color: __T7__; }\n\nQSlider::groove:horizontal {\n  height: 2px;\n  background: __T15__;\n  border-radius: 1px;\n}\nQSlider::handle:horizontal {\n  width: 12px;\n  height: 12px;\n  margin: -5px 0;\n  border-radius: 6px;\n  background: __T7__;\n  border: none;\n}\nQSlider::sub-page:horizontal { background: __T7__; border-radius: 1px; }\n\nQProgressBar {\n  background-color: __T13__;\n  border: 1px solid __T11__;\n  border-radius: 4px;\n  text-align: center;\n  color: __T5__;\n  min-height: 8px;\n}\nQProgressBar::chunk {\n  background-color: __T7__;\n  border-radius: 3px;\n}\n\nQStatusBar {\n  background: __T10__;\n  color: __T5__;\n  border-top: 1px solid __T11__;\n}\nQStatusBar::item { border: none; }\nQSizeGrip { background: transparent; width: 12px; height: 12px; }\n\nQScrollArea > QWidget > QWidget { background: transparent; }\n\nQLabel[symphonyRole=\"warn\"] { color: __T19__; background: transparent; }\nQLabel[symphonyRole=\"alt\"] { color: __T20__; background: transparent; }\nQFrame#swatchWell {\n  background-color: __T21__;\n  border: 1px solid __T11__;\n  border-radius: 8px;\n}\nQPushButton[symphonyRole=\"onAccent\"] {\n  background-color: __T7__;\n  color: __T22__;\n  border: 1px solid __T7__;\n  border-radius: 999px;\n  font-weight: 600;\n  padding: 6px 14px;\n}\nQPushButton[symphonyRole=\"onAccent\"]:hover { background-color: __T20__; border-color: __T20__; }\n\n)QSS\");\n\n  QString sheet = qss;\n  const QList<QPair<QString, QString>> slots = {\n      {QStringLiteral(\"__T1__\"), bg0},\n      {QStringLiteral(\"__T2__\"), fg},\n      {QStringLiteral(\"__T3__\"), ui},\n      {QStringLiteral(\"__T4__\"), selection},\n      {QStringLiteral(\"__T5__\"), muted},\n      {QStringLiteral(\"__T6__\"), subtle},\n      {QStringLiteral(\"__T7__\"), accent},\n      {QStringLiteral(\"__T8__\"), danger},\n      {QStringLiteral(\"__T9__\"), ok},\n      {QStringLiteral(\"__T10__\"), bg1},\n      {QStringLiteral(\"__T11__\"), line},\n      {QStringLiteral(\"__T12__\"), dangerMuted},\n      {QStringLiteral(\"__T13__\"), bg2},\n      {QStringLiteral(\"__T14__\"), bg3},\n      {QStringLiteral(\"__T15__\"), lineStrong},\n      {QStringLiteral(\"__T16__\"), disabled},\n      {QStringLiteral(\"__T17__\"), accentMuted},\n      {QStringLiteral(\"__T18__\"), mono},\n      {QStringLiteral(\"__T19__\"), warn},\n      {QStringLiteral(\"__T20__\"), accentAlt},\n      {QStringLiteral(\"__T21__\"), bg4},\n      {QStringLiteral(\"__T22__\"), accentFg},\n  };\n  for (const auto& slot : slots) {\n    sheet.replace(slot.first, slot.second);\n  }\n  return sheet;\n}\n\nvoid ThemeEngine::ensureFonts() {\n  if (fontsReady_) {\n    return;\n  }\n  QStringList roots;\n  roots << QCoreApplication::applicationDirPath() + QStringLiteral(\"/fonts\");\n  roots << QCoreApplication::applicationDirPath() + QStringLiteral(\"/../fonts\");\n  for (const QString& root : roots) {\n    QDir dir(root);\n    if (!dir.exists()) {\n      continue;\n    }\n    const QFileInfoList files = dir.entryInfoList(\n        {QStringLiteral(\"*.ttf\"), QStringLiteral(\"*.otf\"), QStringLiteral(\"*.ttc\")},\n        QDir::Files | QDir::Readable);\n    for (const QFileInfo& info : files) {\n      QFontDatabase::addApplicationFont(info.absoluteFilePath());\n    }\n  }\n  uiFamily_ = pickFamily(\n      {QStringLiteral(\"Inter\"), QStringLiteral(\"Inter Variable\"), QStringLiteral(\"Segoe UI\"),\n       QStringLiteral(\"SF Pro Text\"), QStringLiteral(\"Ubuntu\"), QStringLiteral(\"Noto Sans\")},\n      QStringLiteral(\"Sans Serif\"));\n  monoFamily_ = pickFamily(\n      {QStringLiteral(\"JetBrains Mono\"), QStringLiteral(\"Cascadia Code\"),\n       QStringLiteral(\"Cascadia Mono\"), QStringLiteral(\"Consolas\"),\n       QStringLiteral(\"DejaVu Sans Mono\"), QStringLiteral(\"Liberation Mono\")},\n      QStringLiteral(\"Monospace\"));\n  fontsReady_ = true;\n  rebuild();\n}\n\nvoid ThemeEngine::applyPalette(QApplication& app) const {\n  QPalette palette;\n  const QColor window = color(QStringLiteral(\"bg0\"));\n  const QColor base = color(QStringLiteral(\"bg1\"));\n  const QColor alt = color(QStringLiteral(\"bg2\"));\n  const QColor text = color(QStringLiteral(\"fg\"));\n  const QColor mid = color(QStringLiteral(\"fgMuted\"));\n  const QColor highlight = color(QStringLiteral(\"accent\"));\n  palette.setColor(QPalette::Window, window);\n  palette.setColor(QPalette::WindowText, text);\n  palette.setColor(QPalette::Base, base);\n  palette.setColor(QPalette::AlternateBase, alt);\n  palette.setColor(QPalette::Text, text);\n  palette.setColor(QPalette::Button, alt);\n  palette.setColor(QPalette::ButtonText, text);\n  palette.setColor(QPalette::ToolTipBase, color(QStringLiteral(\"bg3\")));\n  palette.setColor(QPalette::ToolTipText, text);\n  palette.setColor(QPalette::Highlight, highlight);\n  palette.setColor(QPalette::HighlightedText, color(QStringLiteral(\"bg0\")));\n  palette.setColor(QPalette::PlaceholderText, color(QStringLiteral(\"fgSubtle\")));\n  palette.setColor(QPalette::BrightText, color(QStringLiteral(\"danger\")));\n  palette.setColor(QPalette::Mid, mid);\n  palette.setColor(QPalette::Dark, color(QStringLiteral(\"line\")));\n  palette.setColor(QPalette::Light, color(QStringLiteral(\"lineStrong\")));\n  app.setPalette(palette);\n}\n\nvoid ThemeEngine::install(QApplication& app) {\n  app_ = &app;\n  ensureFonts();\n  if (QStyle* fusion = QStyleFactory::create(QStringLiteral(\"Fusion\"))) {\n    app.setStyle(fusion);\n  }\n  applyPalette(app);\n  app.setFont(uiFont());\n  app.setStyleSheet(styleSheet_);\n  if (!hooked_) {\n    connect(this, &ThemeEngine::themeChanged, this, [this] {\n      if (app_ == nullptr) {\n        return;\n      }\n      applyPalette(*app_);\n      app_->setFont(uiFont());\n      app_->setStyleSheet(styleSheet_);\n    });\n    hooked_ = true;\n  }\n}\n\nvoid ThemeEngine::applyTo(QWidget& root) const {\n  root.setStyleSheet(styleSheet_);\n  root.setFont(uiFont());\n}\n\nQString ThemeEngine::styleSheet() const { return styleSheet_; }\n\nQColor ThemeEngine::color(const QString& token) const { return tokens_.value(token); }\n\nbool ThemeEngine::hasToken(const QString& token) const { return tokens_.contains(token); }\n\nQStringList ThemeEngine::tokenNames() const {\n  QStringList names = tokens_.keys();\n  std::sort(names.begin(), names.end());\n  return names;\n}\n\nQFont ThemeEngine::uiFont(int pixelSize, int weight) const {\n  QFont font(uiFamily_);\n  font.setPixelSize(pixelSize);\n  font.setWeight(static_cast<QFont::Weight>(weight));\n  font.setHintingPreference(QFont::PreferFullHinting);\n  font.setStyleStrategy(QFont::PreferAntialias);\n  return font;\n}\n\nQFont ThemeEngine::monoFont(int pixelSize, int weight) const {\n  QFont font(monoFamily_);\n  font.setPixelSize(pixelSize);\n  font.setWeight(static_cast<QFont::Weight>(weight));\n  font.setStyleHint(QFont::Monospace);\n  font.setFixedPitch(true);\n  font.setHintingPreference(QFont::PreferFullHinting);\n  font.setStyleStrategy(QFont::PreferAntialias);\n  return font;\n}\n\nQString ThemeEngine::uiFamily() const { return uiFamily_; }\nQString ThemeEngine::monoFamily() const { return monoFamily_; }\n\nvoid ThemeEngine::setToken(const QString& token, const QColor& value) {\n  if (!value.isValid() || token.isEmpty()) {\n    return;\n  }\n  overrides_.insert(token, value);\n  rebuild();\n  emit themeChanged();\n}\n\nvoid ThemeEngine::setAccentBias(int bias) {\n  accentBias_ = std::clamp(bias, 0, 100);\n  rebuild();\n  emit themeChanged();\n}\n\nint ThemeEngine::accentBias() const { return accentBias_; }\n\nbool ThemeEngine::loadOverrides(const QString& qssPath, QString* error) {\n  QFile file(qssPath);\n  if (!file.open(QIODevice::ReadOnly | QIODevice::Text)) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"Cannot read QSS overrides: %1\").arg(qssPath);\n    }\n    return false;\n  }\n  userQss_ = QString::fromUtf8(file.readAll());\n  rebuild();\n  emit themeChanged();\n  return true;\n}\n\nbool ThemeEngine::saveSnapshot(const QString& qssPath, QString* error) const {\n  QFile file(qssPath);\n  if (!file.open(QIODevice::WriteOnly | QIODevice::Truncate | QIODevice::Text)) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"Cannot write QSS snapshot: %1\").arg(qssPath);\n    }\n    return false;\n  }\n  const QByteArray bytes = styleSheet_.toUtf8();\n  if (file.write(bytes) != bytes.size()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"Short write while saving QSS snapshot: %1\").arg(qssPath);\n    }\n    return false;\n  }\n  return true;\n}\n\nvoid ThemeEngine::clearOverrides() {\n  overrides_.clear();\n  userQss_.clear();\n  rebuild();\n  emit themeChanged();\n}\n\nQJsonObject ThemeEngine::tokensJson() const {\n  QJsonObject object;\n  const QStringList names = tokenNames();\n  for (const QString& name : names) {\n    object.insert(name, tokens_.value(name).name(QColor::HexArgb));\n  }\n  object.insert(QStringLiteral(\"accentBias\"), accentBias_);\n  object.insert(QStringLiteral(\"uiFamily\"), uiFamily_);\n  object.insert(QStringLiteral(\"monoFamily\"), monoFamily_);\n  return object;\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/bridge/DomBridge.h",
		body: "#pragma once\n\n#include <QJsonObject>\n#include <QObject>\n#include <QString>\n#include <QStringList>\n#include <QVariant>\n#include <QVector>\n\n#include <functional>\n\nclass QWebEnginePage;\n\nnamespace symphony {\n\nenum class BridgeState {\n  Idle,\n  Arming,\n  Pasting,\n  Submitting,\n  Streaming,\n  Stable,\n  TimedOut,\n  Failed,\n};\n\nstruct SelectorGroup {\n  QString kind;\n  QString fallback;\n  QString modifier;\n  int stableMs = 0;\n  QStringList selectors;\n};\n\nstruct ProviderProfile {\n  QString id;\n  QString displayName;\n  QString vendor;\n  QString startUrl;\n  QString profileName;\n  bool hibernateWhenHidden = true;\n  SelectorGroup input;\n  SelectorGroup submit;\n  SelectorGroup stop;\n  SelectorGroup assistantMessages;\n  SelectorGroup codeBlocks;\n  SelectorGroup ready;\n  SelectorGroup streaming;\n};\n\nstruct BridgeResult {\n  QString providerId;\n  QString text;\n  QString code;\n  QString language;\n  QString codeSource;\n  bool complete = false;\n  QString error;\n};\n\n// Loads ai_selectors.json and drives one docked AI page.\n// The page script pastes through the native value setter or a paste/input pair,\n// then waits until MutationObserver has been quiet for streaming.stableMs and\n// the stop control is gone.\nclass DomBridge final : public QObject {\n  Q_OBJECT\n\n public:\n  using ScriptRunner = std::function<void(const QString& script, const std::function<void(const QVariant&)>& done)>;\n\n  explicit DomBridge(QObject* parent = nullptr);\n\n  [[nodiscard]] bool loadDocument(const QJsonObject& root, QString* error);\n  [[nodiscard]] bool loadFile(const QString& path, QString* error);\n  // Replace or append one provider without reloading the rest of the catalog.\n  [[nodiscard]] bool upsertProvider(const QJsonObject& provider, QString* error);\n\n  [[nodiscard]] QStringList providerIds() const;\n  [[nodiscard]] const ProviderProfile* provider(const QString& id) const;\n  [[nodiscard]] int providerCount() const;\n\n  // Full userscript for one turn. Prompt and selectors are JSON literals, not string-concatenated.\n  [[nodiscard]] QString injectionScript(const QString& providerId, const QString& prompt, QString* error = nullptr) const;\n  [[nodiscard]] QString librarySource() const;\n\n  void setRunner(ScriptRunner runner);\n#if defined(SYMPHONY_HAS_WEBENGINE)\n  void attach(QWebEnginePage* page);\n#endif\n\n  void arm(const QString& providerId, const QString& prompt);\n  void cancel();\n\n  [[nodiscard]] BridgeState state() const;\n  [[nodiscard]] BridgeResult lastResult() const;\n  [[nodiscard]] QStringList trace() const;\n\n  // Pull a JSON message the page pushed onto window.__symphonyBridgeOut.\n  void ingestPageMessage(const QJsonObject& message);\n\n signals:\n  void stateChanged(int state);\n  void resultReady(const QString& providerId, const QString& code);\n  void bridgeFailed(const QString& reason);\n\n private:\n  [[nodiscard]] QString library() const;\n  [[nodiscard]] QJsonObject providerConfig(const ProviderProfile& profile) const;\n  [[nodiscard]] static SelectorGroup readGroup(const QJsonObject& object);\n  [[nodiscard]] static bool profileFromJson(const QJsonObject& object, ProviderProfile* profile, QString* error);\n  void setState(BridgeState state);\n  void poll();\n  void fail(const QString& reason);\n\n  QJsonObject document_;\n  QString pasteMethod_;\n  int settleMs_ = 40;\n  bool inputEvent_ = true;\n  bool clearBeforePaste_ = true;\n  bool observerSubtree_ = true;\n  bool observerChildList_ = true;\n  bool observerCharacterData_ = true;\n  bool observerAttributes_ = false;\n  QString fenceOpen_ = QStringLiteral(\"```\");\n  QString fenceExtract_ = QStringLiteral(\"last-complete-fence\");\n  QStringList fenceLanguages_;\n  QVector<ProviderProfile> providers_;\n  QString libraryOverride_;\n\n  ScriptRunner runner_;\n  class QTimer* pollTimer_ = nullptr;\n  BridgeState state_ = BridgeState::Idle;\n  BridgeResult result_;\n  QStringList trace_;\n  QString armedId_;\n  int seenMessages_ = 0;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/bridge/DomBridge.cpp",
		body: "#include \"bridge/DomBridge.h\"\n\n#include <QFile>\n#include <QJsonArray>\n#include <QJsonDocument>\n#include <QJsonParseError>\n#include <QPointer>\n#include <QTimer>\n\n#if defined(SYMPHONY_HAS_WEBENGINE)\n#include <QWebEnginePage>\n#endif\n\nnamespace symphony {\nnamespace {\n\nQStringList readStrings(const QJsonValue& value) {\n  QStringList out;\n  if (!value.isArray()) {\n    return out;\n  }\n  const QJsonArray array = value.toArray();\n  for (const QJsonValue& item : array) {\n    if (item.isString() && !item.toString().trimmed().isEmpty()) {\n      out.push_back(item.toString());\n    }\n  }\n  return out;\n}\n\nQString jsLiteral(const QJsonValue& value) {\n  QJsonArray wrapped;\n  wrapped.append(value);\n  const QString encoded = QString::fromUtf8(QJsonDocument(wrapped).toJson(QJsonDocument::Compact));\n  return encoded.mid(1, encoded.size() - 2);\n}\n\nQJsonObject groupJson(const SelectorGroup& group) {\n  QJsonObject object;\n  if (!group.kind.isEmpty()) {\n    object.insert(QStringLiteral(\"kind\"), group.kind);\n  }\n  if (!group.fallback.isEmpty()) {\n    object.insert(QStringLiteral(\"fallback\"), group.fallback);\n  }\n  if (!group.modifier.isEmpty()) {\n    object.insert(QStringLiteral(\"modifier\"), group.modifier);\n  }\n  if (group.stableMs > 0) {\n    object.insert(QStringLiteral(\"stableMs\"), group.stableMs);\n  }\n  QJsonArray selectors;\n  for (const QString& selector : group.selectors) {\n    selectors.append(selector);\n  }\n  object.insert(QStringLiteral(\"selectors\"), selectors);\n  return object;\n}\n\n}  // namespace\n\nDomBridge::DomBridge(QObject* parent) : QObject(parent) {\n  pollTimer_ = new QTimer(this);\n  pollTimer_->setInterval(200);\n  connect(pollTimer_, &QTimer::timeout, this, [this] { poll(); });\n}\n\nSelectorGroup DomBridge::readGroup(const QJsonObject& object) {\n  SelectorGroup group;\n  group.kind = object.value(QStringLiteral(\"kind\")).toString();\n  group.fallback = object.value(QStringLiteral(\"fallback\")).toString();\n  group.modifier = object.value(QStringLiteral(\"modifier\")).toString();\n  group.stableMs = object.value(QStringLiteral(\"stableMs\")).toInt();\n  group.selectors = readStrings(object.value(QStringLiteral(\"selectors\")));\n  return group;\n}\n\nbool DomBridge::profileFromJson(const QJsonObject& object, ProviderProfile* profile, QString* error) {\n  profile->id = object.value(QStringLiteral(\"id\")).toString();\n  profile->displayName = object.value(QStringLiteral(\"displayName\")).toString();\n  profile->vendor = object.value(QStringLiteral(\"vendor\")).toString();\n  profile->startUrl = object.value(QStringLiteral(\"startUrl\")).toString();\n  profile->profileName = object.value(QStringLiteral(\"profileName\")).toString();\n  profile->hibernateWhenHidden = object.value(QStringLiteral(\"hibernateWhenHidden\")).toBool(true);\n  profile->input = DomBridge::readGroup(object.value(QStringLiteral(\"input\")).toObject());\n  profile->submit = DomBridge::readGroup(object.value(QStringLiteral(\"submit\")).toObject());\n  profile->stop = DomBridge::readGroup(object.value(QStringLiteral(\"stop\")).toObject());\n  profile->assistantMessages = DomBridge::readGroup(object.value(QStringLiteral(\"assistantMessages\")).toObject());\n  profile->codeBlocks = DomBridge::readGroup(object.value(QStringLiteral(\"codeBlocks\")).toObject());\n  profile->ready = DomBridge::readGroup(object.value(QStringLiteral(\"ready\")).toObject());\n  profile->streaming = DomBridge::readGroup(object.value(QStringLiteral(\"streaming\")).toObject());\n  if (profile->id.isEmpty() || profile->input.selectors.isEmpty() || profile->assistantMessages.selectors.isEmpty() ||\n      profile->streaming.stableMs <= 0) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"provider %1 is missing id, input selectors, assistant selectors, or stableMs\")\n                   .arg(profile->id.isEmpty() ? QStringLiteral(\"<unnamed>\") : profile->id);\n    }\n    return false;\n  }\n  return true;\n}\n\nbool DomBridge::loadDocument(const QJsonObject& root, QString* error) {\n  if (root.value(QStringLiteral(\"version\")).toInt() != 1) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"ai_selectors.json version must be 1\");\n    }\n    return false;\n  }\n  const QJsonArray providers = root.value(QStringLiteral(\"providers\")).toArray();\n  if (providers.isEmpty()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"ai_selectors.json has no providers\");\n    }\n    return false;\n  }\n\n  QVector<ProviderProfile> parsed;\n  parsed.reserve(providers.size());\n  for (const QJsonValue& value : providers) {\n    if (!value.isObject()) {\n      if (error != nullptr) {\n        *error = QStringLiteral(\"providers contains a non-object\");\n      }\n      return false;\n    }\n    const QJsonObject object = value.toObject();\n    ProviderProfile profile;\n    if (!profileFromJson(object, &profile, error)) {\n      return false;\n    }\n    parsed.push_back(profile);\n  }\n\n  const QJsonObject paste = root.value(QStringLiteral(\"paste\")).toObject();\n  const QJsonObject observer = root.value(QStringLiteral(\"observer\")).toObject();\n  const QJsonObject fence = root.value(QStringLiteral(\"codeFence\")).toObject();\n  document_ = root;\n  providers_ = parsed;\n  pasteMethod_ = paste.value(QStringLiteral(\"method\")).toString(QStringLiteral(\"clipboard-then-paste-event\"));\n  settleMs_ = paste.value(QStringLiteral(\"settleMs\")).toInt(40);\n  inputEvent_ = paste.value(QStringLiteral(\"inputEvent\")).toBool(true);\n  clearBeforePaste_ = paste.value(QStringLiteral(\"clearBeforePaste\")).toBool(true);\n  observerSubtree_ = observer.value(QStringLiteral(\"subtree\")).toBool(true);\n  observerChildList_ = observer.value(QStringLiteral(\"childList\")).toBool(true);\n  observerCharacterData_ = observer.value(QStringLiteral(\"characterData\")).toBool(true);\n  observerAttributes_ = observer.value(QStringLiteral(\"attributes\")).toBool(false);\n  fenceOpen_ = fence.value(QStringLiteral(\"open\")).toString(QStringLiteral(\"```\"));\n  fenceExtract_ = fence.value(QStringLiteral(\"extract\")).toString(QStringLiteral(\"last-complete-fence\"));\n  fenceLanguages_ = readStrings(fence.value(QStringLiteral(\"preferLanguage\")));\n  return true;\n}\n\nbool DomBridge::loadFile(const QString& path, QString* error) {\n  QFile file(path);\n  if (!file.open(QIODevice::ReadOnly)) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"Cannot open selectors: %1\").arg(path);\n    }\n    return false;\n  }\n  QJsonParseError parseError;\n  const QJsonDocument doc = QJsonDocument::fromJson(file.readAll(), &parseError);\n  if (parseError.error != QJsonParseError::NoError || !doc.isObject()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"Selectors are not a JSON object: %1\").arg(parseError.errorString());\n    }\n    return false;\n  }\n  return loadDocument(doc.object(), error);\n}\n\nQStringList DomBridge::providerIds() const {\n  QStringList ids;\n  ids.reserve(providers_.size());\n  for (const ProviderProfile& profile : providers_) {\n    ids.push_back(profile.id);\n  }\n  return ids;\n}\n\nconst ProviderProfile* DomBridge::provider(const QString& id) const {\n  for (const ProviderProfile& profile : providers_) {\n    if (profile.id == id) {\n      return &profile;\n    }\n  }\n  return nullptr;\n}\n\nint DomBridge::providerCount() const { return providers_.size(); }\n\nbool DomBridge::upsertProvider(const QJsonObject& provider, QString* error) {\n  ProviderProfile profile;\n  if (!profileFromJson(provider, &profile, error)) {\n    return false;\n  }\n  if (profile.submit.selectors.isEmpty()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"provider %1 is missing a send selector\").arg(profile.id);\n    }\n    return false;\n  }\n  for (ProviderProfile& existing : providers_) {\n    if (existing.id == profile.id) {\n      existing = profile;\n      return true;\n    }\n  }\n  providers_.push_back(profile);\n  return true;\n}\n\nQString DomBridge::library() const {\n  if (!libraryOverride_.isEmpty()) {\n    return libraryOverride_;\n  }\n  QFile bundled(QStringLiteral(\":/symphony/bridge/dom_bridge.js\"));\n  if (bundled.open(QIODevice::ReadOnly)) {\n    return QString::fromUtf8(bundled.readAll());\n  }\n  return {};\n}\n\nQString DomBridge::librarySource() const { return library(); }\n\nQJsonObject DomBridge::providerConfig(const ProviderProfile& profile) const {\n  QJsonObject config;\n  config.insert(QStringLiteral(\"id\"), profile.id);\n  config.insert(QStringLiteral(\"input\"), groupJson(profile.input));\n  config.insert(QStringLiteral(\"submit\"), groupJson(profile.submit));\n  config.insert(QStringLiteral(\"stop\"), groupJson(profile.stop));\n  config.insert(QStringLiteral(\"assistantMessages\"), groupJson(profile.assistantMessages));\n  config.insert(QStringLiteral(\"codeBlocks\"), groupJson(profile.codeBlocks));\n  config.insert(QStringLiteral(\"ready\"), groupJson(profile.ready));\n  config.insert(QStringLiteral(\"streaming\"), groupJson(profile.streaming));\n  QJsonObject paste;\n  paste.insert(QStringLiteral(\"method\"), pasteMethod_);\n  paste.insert(QStringLiteral(\"settleMs\"), settleMs_);\n  paste.insert(QStringLiteral(\"inputEvent\"), inputEvent_);\n  paste.insert(QStringLiteral(\"clearBeforePaste\"), clearBeforePaste_);\n  config.insert(QStringLiteral(\"paste\"), paste);\n  QJsonObject observer;\n  observer.insert(QStringLiteral(\"subtree\"), observerSubtree_);\n  observer.insert(QStringLiteral(\"childList\"), observerChildList_);\n  observer.insert(QStringLiteral(\"characterData\"), observerCharacterData_);\n  observer.insert(QStringLiteral(\"attributes\"), observerAttributes_);\n  config.insert(QStringLiteral(\"observer\"), observer);\n  QJsonObject fence;\n  fence.insert(QStringLiteral(\"open\"), fenceOpen_);\n  fence.insert(QStringLiteral(\"extract\"), fenceExtract_);\n  QJsonArray languages;\n  for (const QString& language : fenceLanguages_) {\n    languages.append(language);\n  }\n  fence.insert(QStringLiteral(\"preferLanguage\"), languages);\n  config.insert(QStringLiteral(\"codeFence\"), fence);\n  return config;\n}\n\nQString DomBridge::injectionScript(const QString& providerId, const QString& prompt, QString* error) const {\n  const ProviderProfile* profile = provider(providerId);\n  if (profile == nullptr) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"Unknown provider: %1\").arg(providerId);\n    }\n    return {};\n  }\n  const QString source = library();\n  if (source.isEmpty()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"dom_bridge.js is not bundled\");\n    }\n    return {};\n  }\n  const QString config = QString::fromUtf8(QJsonDocument(providerConfig(*profile)).toJson(QJsonDocument::Compact));\n  const QString promptLiteral = jsLiteral(QJsonValue(prompt));\n  QString bootstrap = QStringLiteral(\n      \"\\n;window.__symphonyBridgeOut=window.__symphonyBridgeOut||[];\"\n      \"window.__symphonyBridgeHandle=window.SymphonyDomBridge.create(__CONFIG__);\"\n      \"window.__symphonyBridgeHandle.arm(__PROMPT__,function(message){window.__symphonyBridgeOut.push(message);});\\n\");\n  bootstrap.replace(QStringLiteral(\"__CONFIG__\"), config);\n  bootstrap.replace(QStringLiteral(\"__PROMPT__\"), promptLiteral);\n  return source + bootstrap;\n}\n\nvoid DomBridge::setRunner(ScriptRunner runner) { runner_ = std::move(runner); }\n\n#if defined(SYMPHONY_HAS_WEBENGINE)\nvoid DomBridge::attach(QWebEnginePage* page) {\n  if (page == nullptr) {\n    runner_ = {};\n    return;\n  }\n  QPointer<QWebEnginePage> weak(page);\n  setRunner([weak](const QString& script, const std::function<void(const QVariant&)>& done) {\n    if (weak.isNull()) {\n      if (done) {\n        done(QVariant());\n      }\n      return;\n    }\n    weak->runJavaScript(script, [done](const QVariant& value) {\n      if (done) {\n        done(value);\n      }\n    });\n  });\n}\n#endif\n\nvoid DomBridge::setState(BridgeState state) {\n  if (state_ == state) {\n    return;\n  }\n  state_ = state;\n  emit stateChanged(static_cast<int>(state_));\n}\n\nvoid DomBridge::fail(const QString& reason) {\n  result_.complete = false;\n  result_.error = reason;\n  result_.providerId = armedId_;\n  trace_.push_back(QStringLiteral(\"failed: \") + reason);\n  pollTimer_->stop();\n  const bool timedOut = reason == QStringLiteral(\"timeout\");\n  setState(timedOut ? BridgeState::TimedOut : BridgeState::Failed);\n  emit bridgeFailed(reason);\n}\n\nvoid DomBridge::arm(const QString& providerId, const QString& prompt) {\n  if (!runner_) {\n    armedId_ = providerId;\n    fail(QStringLiteral(\"no script runner\"));\n    return;\n  }\n  QString error;\n  const QString script = injectionScript(providerId, prompt, &error);\n  if (script.isEmpty()) {\n    armedId_ = providerId;\n    fail(error.isEmpty() ? QStringLiteral(\"empty injection script\") : error);\n    return;\n  }\n  cancel();\n  armedId_ = providerId;\n  result_ = BridgeResult{};\n  result_.providerId = providerId;\n  trace_.clear();\n  seenMessages_ = 0;\n  setState(BridgeState::Arming);\n  QPointer<DomBridge> self(this);\n  runner_(script, [self](const QVariant&) {\n    if (self.isNull()) {\n      return;\n    }\n    self->pollTimer_->start();\n    self->poll();\n  });\n}\n\nvoid DomBridge::cancel() {\n  pollTimer_->stop();\n  if (runner_) {\n    runner_(QStringLiteral(\"if(window.__symphonyBridgeHandle){window.__symphonyBridgeHandle.cancel();}\"),\n            [](const QVariant&) {});\n  }\n  if (state_ != BridgeState::Idle && state_ != BridgeState::Stable && state_ != BridgeState::Failed &&\n      state_ != BridgeState::TimedOut) {\n    setState(BridgeState::Idle);\n  }\n}\n\nvoid DomBridge::poll() {\n  if (!runner_) {\n    return;\n  }\n  const int from = seenMessages_;\n  const QString script =\n      QStringLiteral(\"(function(){var q=window.__symphonyBridgeOut||[];return JSON.stringify(q.slice(%1));})()\").arg(from);\n  QPointer<DomBridge> self(this);\n  runner_(script, [self, from](const QVariant& value) {\n    if (self.isNull()) {\n      return;\n    }\n    QString json = value.toString();\n    if (json.isEmpty() && value.canConvert<QByteArray>()) {\n      json = QString::fromUtf8(value.toByteArray());\n    }\n    if (json.isEmpty()) {\n      return;\n    }\n    QJsonParseError parseError;\n    const QJsonDocument doc = QJsonDocument::fromJson(json.toUtf8(), &parseError);\n    if (parseError.error != QJsonParseError::NoError || !doc.isArray()) {\n      return;\n    }\n    const QJsonArray messages = doc.array();\n    self->seenMessages_ = from + messages.size();\n    for (const QJsonValue& item : messages) {\n      if (item.isObject()) {\n        self->ingestPageMessage(item.toObject());\n      }\n    }\n  });\n}\n\nvoid DomBridge::ingestPageMessage(const QJsonObject& message) {\n  const QString type = message.value(QStringLiteral(\"type\")).toString();\n  trace_.push_back(type);\n  if (type == QStringLiteral(\"pasted\")) {\n    setState(BridgeState::Pasting);\n  } else if (type == QStringLiteral(\"submitted\")) {\n    setState(BridgeState::Submitting);\n  } else if (type == QStringLiteral(\"streaming\") || type == QStringLiteral(\"mutation\")) {\n    if (state_ != BridgeState::Stable) {\n      setState(BridgeState::Streaming);\n    }\n  } else if (type == QStringLiteral(\"complete\")) {\n    result_.providerId = armedId_;\n    result_.text = message.value(QStringLiteral(\"text\")).toString();\n    result_.code = message.value(QStringLiteral(\"code\")).toString();\n    result_.language = message.value(QStringLiteral(\"language\")).toString();\n    result_.codeSource = message.value(QStringLiteral(\"codeSource\")).toString();\n    result_.complete = true;\n    result_.error.clear();\n    pollTimer_->stop();\n    setState(BridgeState::Stable);\n    emit resultReady(armedId_, result_.code);\n  } else if (type == QStringLiteral(\"failed\")) {\n    result_.text = message.value(QStringLiteral(\"text\")).toString();\n    result_.code = message.value(QStringLiteral(\"code\")).toString();\n    result_.language = message.value(QStringLiteral(\"language\")).toString();\n    fail(message.value(QStringLiteral(\"reason\")).toString(QStringLiteral(\"failed\")));\n  }\n}\n\nBridgeState DomBridge::state() const { return state_; }\nBridgeResult DomBridge::lastResult() const { return result_; }\nQStringList DomBridge::trace() const { return trace_; }\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/bridge/InterfaceScanner.h",
		body: "#pragma once\n\n#include <QJsonObject>\n#include <QString>\n#include <QVector>\n\nnamespace symphony {\n\nstruct ScanHit {\n  QString role;\n  QString selector;\n  int score = 0;\n  QString label;\n  QString confidence;\n};\n\nstruct ScanReport {\n  bool ok = false;\n  QString error;\n  QString id;\n  QJsonObject provider;\n  QVector<ScanHit> hits;\n};\n\n// Reads a captured AI page and names the composer, send control, stop control,\n// and assistant transcript the DomBridge can drive.\nclass InterfaceScanner {\n public:\n  [[nodiscard]] static ScanReport scanHtml(const QString& html, const QString& displayName);\n  [[nodiscard]] static QString matchConfidence(const QString& selector, int score = 1);\n  [[nodiscard]] static QString northwindHtml();\n  [[nodiscard]] static QString ledgerHtml();\n  [[nodiscard]] static QString slugId(const QString& name);\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/bridge/InterfaceScanner.cpp",
		body: "#include \"bridge/InterfaceScanner.h\"\n\n#include <QHash>\n#include <QJsonArray>\n#include <QRegularExpression>\n\nnamespace symphony {\nnamespace {\n\nstruct PageNode {\n  QString tag;\n  QString id;\n  QHash<QString, QString> attr;\n  QString text;\n};\n\nQString decodeEntities(QString text) {\n  text.replace(QStringLiteral(\"<\"), QStringLiteral(\"<\"));\n  text.replace(QStringLiteral(\">\"), QStringLiteral(\">\"));\n  text.replace(QStringLiteral(\"\"\"), QStringLiteral(\"\\\"\"));\n  text.replace(QStringLiteral(\"&#39;\"), QStringLiteral(\"'\"));\n  text.replace(QStringLiteral(\"&\"), QStringLiteral(\"&\"));\n  return text;\n}\n\nbool asciiName(const QString& value) {\n  static const QRegularExpression pattern(QStringLiteral(\"^[A-Za-z][A-Za-z0-9_:-]*$\"));\n  return pattern.match(value).hasMatch();\n}\n\nbool classToken(const QString& value) {\n  static const QRegularExpression pattern(QStringLiteral(\"^[A-Za-z][A-Za-z0-9_-]*$\"));\n  return pattern.match(value).hasMatch();\n}\n\nQString escapeAttr(QString value) {\n  value.replace(QStringLiteral(\"\\\\\"), QStringLiteral(\"\\\\\\\\\"));\n  value.replace(QStringLiteral(\"'\"), QStringLiteral(\"\\\\'\"));\n  return value;\n}\n\nQVector<PageNode> parsePage(const QString& html) {\n  QVector<PageNode> nodes;\n  QVector<int> stack;\n  const int size = html.size();\n  int index = 0;\n  auto appendText = [&](const QString& raw) {\n    if (raw.isEmpty() || stack.isEmpty()) {\n      return;\n    }\n    const QString text = decodeEntities(raw);\n    for (int at : stack) {\n      nodes[at].text += text;\n    }\n  };\n  while (index < size) {\n    if (html.at(index) != QLatin1Char('<')) {\n      const int start = index;\n      while (index < size && html.at(index) != QLatin1Char('<')) {\n        ++index;\n      }\n      appendText(html.mid(start, index - start));\n      continue;\n    }\n    if (html.mid(index, 4) == QStringLiteral(\"<!--\")) {\n      const int end = html.indexOf(QStringLiteral(\"-->\"), index + 4);\n      index = end < 0 ? size : end + 3;\n      continue;\n    }\n    if (html.mid(index, 2) == QStringLiteral(\"<!\")) {\n      const int end = html.indexOf(QLatin1Char('>'), index + 2);\n      index = end < 0 ? size : end + 1;\n      continue;\n    }\n    if (index + 1 < size && html.at(index + 1) == QLatin1Char('/')) {\n      const int end = html.indexOf(QLatin1Char('>'), index + 2);\n      QString name = html.mid(index + 2, (end < 0 ? size : end) - (index + 2)).trimmed().toLower();\n      const int space = name.indexOf(QRegularExpression(QStringLiteral(\"\\\\s\")));\n      if (space >= 0) {\n        name = name.left(space);\n      }\n      for (int depth = stack.size() - 1; depth >= 0; --depth) {\n        if (nodes.at(stack.at(depth)).tag == name) {\n          stack.resize(depth);\n          break;\n        }\n      }\n      index = end < 0 ? size : end + 1;\n      continue;\n    }\n    int cursor = index + 1;\n    while (cursor < size && (html.at(cursor).isLetterOrNumber() || html.at(cursor) == QLatin1Char('-') || html.at(cursor) == QLatin1Char(':'))) {\n      ++cursor;\n    }\n    if (cursor == index + 1) {\n      ++index;\n      continue;\n    }\n    PageNode node;\n    node.tag = html.mid(index + 1, cursor - index - 1).toLower();\n    while (cursor < size) {\n      const QChar mark = html.at(cursor);\n      if (mark == QLatin1Char('>') || mark == QLatin1Char('/')) {\n        break;\n      }\n      if (mark.isSpace()) {\n        ++cursor;\n        continue;\n      }\n      const int nameStart = cursor;\n      while (cursor < size && (html.at(cursor).isLetterOrNumber() || html.at(cursor) == QLatin1Char('-') || html.at(cursor) == QLatin1Char(':'))) {\n        ++cursor;\n      }\n      const QString attrName = html.mid(nameStart, cursor - nameStart).toLower();\n      if (attrName.isEmpty()) {\n        ++cursor;\n        continue;\n      }\n      while (cursor < size && html.at(cursor).isSpace()) {\n        ++cursor;\n      }\n      QString attrValue;\n      if (cursor < size && html.at(cursor) == QLatin1Char('=')) {\n        ++cursor;\n        while (cursor < size && html.at(cursor).isSpace()) {\n          ++cursor;\n        }\n        if (cursor < size && (html.at(cursor) == QLatin1Char('\"') || html.at(cursor) == QLatin1Char('\\''))) {\n          const QChar quote = html.at(cursor);\n          ++cursor;\n          const int valueStart = cursor;\n          while (cursor < size && html.at(cursor) != quote) {\n            ++cursor;\n          }\n          attrValue = decodeEntities(html.mid(valueStart, cursor - valueStart));\n          if (cursor < size) {\n            ++cursor;\n          }\n        } else {\n          const int valueStart = cursor;\n          while (cursor < size && !html.at(cursor).isSpace() && html.at(cursor) != QLatin1Char('>') && html.at(cursor) != QLatin1Char('/')) {\n            ++cursor;\n          }\n          attrValue = decodeEntities(html.mid(valueStart, cursor - valueStart));\n        }\n      }\n      if (!attrName.isEmpty()) {\n        node.attr.insert(attrName, attrValue);\n      }\n    }\n    bool selfClose = false;\n    if (cursor < size && html.at(cursor) == QLatin1Char('/')) {\n      selfClose = true;\n      ++cursor;\n    }\n    if (cursor < size && html.at(cursor) == QLatin1Char('>')) {\n      ++cursor;\n    }\n    node.id = node.attr.value(QStringLiteral(\"id\"));\n    const bool voidTag = selfClose || node.tag == QStringLiteral(\"area\") || node.tag == QStringLiteral(\"base\") ||\n                         node.tag == QStringLiteral(\"br\") || node.tag == QStringLiteral(\"col\") || node.tag == QStringLiteral(\"embed\") ||\n                         node.tag == QStringLiteral(\"hr\") || node.tag == QStringLiteral(\"img\") || node.tag == QStringLiteral(\"input\") ||\n                         node.tag == QStringLiteral(\"link\") || node.tag == QStringLiteral(\"meta\") || node.tag == QStringLiteral(\"source\") ||\n                         node.tag == QStringLiteral(\"track\") || node.tag == QStringLiteral(\"wbr\");\n    nodes.push_back(node);\n    const int mine = nodes.size() - 1;\n    if (!voidTag) {\n      stack.push_back(mine);\n    }\n    if (node.tag == QStringLiteral(\"script\") || node.tag == QStringLiteral(\"style\")) {\n      const QString closer = QStringLiteral(\"</\") + node.tag;\n      const int end = html.indexOf(closer, cursor, Qt::CaseInsensitive);\n      index = end < 0 ? size : html.indexOf(QLatin1Char('>'), end);\n      if (index < 0) {\n        index = size;\n      } else {\n        ++index;\n      }\n      if (!stack.isEmpty() && stack.last() == mine) {\n        stack.removeLast();\n      }\n      continue;\n    }\n    index = cursor;\n  }\n  return nodes;\n}\n\nQString hintText(const PageNode& node) {\n  return (node.id + QLatin1Char(' ') + node.attr.value(QStringLiteral(\"name\")) + QLatin1Char(' ') +\n          node.attr.value(QStringLiteral(\"placeholder\")) + QLatin1Char(' ') + node.attr.value(QStringLiteral(\"aria-label\")) +\n          QLatin1Char(' ') + node.attr.value(QStringLiteral(\"class\")) + QLatin1Char(' ') + node.text)\n      .toLower();\n}\n\nQString buttonText(const PageNode& node) {\n  return (node.attr.value(QStringLiteral(\"aria-label\")) + QLatin1Char(' ') + node.attr.value(QStringLiteral(\"title\")) + QLatin1Char(' ') +\n          node.attr.value(QStringLiteral(\"data-testid\")) + QLatin1Char(' ') + node.attr.value(QStringLiteral(\"data-action\")) +\n          QLatin1Char(' ') + node.text)\n      .toLower();\n}\n\nbool isButton(const PageNode& node) {\n  return node.tag == QStringLiteral(\"button\") || node.attr.value(QStringLiteral(\"role\")) == QStringLiteral(\"button\");\n}\n\nint inputScore(const PageNode& node) {\n  int score = 0;\n  if (node.tag == QStringLiteral(\"textarea\")) {\n    score = 80;\n  } else if (node.attr.value(QStringLiteral(\"contenteditable\")) == QStringLiteral(\"true\") ||\n             (node.attr.contains(QStringLiteral(\"contenteditable\")) && node.attr.value(QStringLiteral(\"contenteditable\")).isEmpty())) {\n    score = 70;\n  } else if (node.tag == QStringLiteral(\"input\")) {\n    const QString type = node.attr.contains(QStringLiteral(\"type\")) ? node.attr.value(QStringLiteral(\"type\")).toLower()\n                                                                    : QStringLiteral(\"text\");\n    if (type == QStringLiteral(\"text\") || type == QStringLiteral(\"search\")) {\n      score = 40;\n    }\n  }\n  if (score == 0) {\n    return 0;\n  }\n  static const QRegularExpression hint(QStringLiteral(\"prompt|message|composer|ask|chat\"));\n  if (hint.match(hintText(node)).hasMatch()) {\n    score += 25;\n  }\n  if (node.attr.value(QStringLiteral(\"role\")) == QStringLiteral(\"textbox\")) {\n    score += 15;\n  }\n  return score;\n}\n\nint submitScore(const PageNode& node) {\n  if (!isButton(node)) {\n    return 0;\n  }\n  const QString text = buttonText(node);\n  if (text.contains(QStringLiteral(\"stop\"))) {\n    return 0;\n  }\n  static const QRegularExpression send(QStringLiteral(\"send|submit\"));\n  if (send.match(text).hasMatch()) {\n    return 70;\n  }\n  if (node.attr.value(QStringLiteral(\"type\")).toLower() == QStringLiteral(\"submit\")) {\n    return 35;\n  }\n  return 0;\n}\n\nint stopScore(const PageNode& node) {\n  if (!isButton(node)) {\n    return 0;\n  }\n  return buttonText(node).contains(QStringLiteral(\"stop\")) ? 70 : 0;\n}\n\nint assistantScore(const PageNode& node) {\n  if (node.attr.value(QStringLiteral(\"data-message-author-role\")).toLower() == QStringLiteral(\"assistant\")) {\n    return 90;\n  }\n  QString speaker = node.attr.value(QStringLiteral(\"data-speaker\"));\n  if (speaker.isEmpty()) {\n    speaker = node.attr.value(QStringLiteral(\"data-role\"));\n  }\n  if (speaker.toLower() == QStringLiteral(\"assistant\")) {\n    return 85;\n  }\n  const QString blob = (node.attr.value(QStringLiteral(\"class\")) + QLatin1Char(' ') + node.attr.value(QStringLiteral(\"data-testid\"))).toLower();\n  if (blob.contains(QStringLiteral(\"assistant\")) || blob.contains(QStringLiteral(\"model-response\")) ||\n      blob.contains(QStringLiteral(\"agent-turn\"))) {\n    return 60;\n  }\n  return 0;\n}\n\nbool selectorMatches(const PageNode& node, const QString& selector) {\n  const int hash = selector.indexOf(QLatin1Char('#'));\n  const int bracket = selector.indexOf(QLatin1Char('['));\n  const int dot = selector.indexOf(QLatin1Char('.'));\n  if (hash > 0 && bracket < 0) {\n    return node.tag == selector.left(hash) && node.id == selector.mid(hash + 1);\n  }\n  if (bracket > 0 && selector.endsWith(QStringLiteral(\"]\"))) {\n    const QString tag = selector.left(bracket);\n    const QString body = selector.mid(bracket + 1, selector.size() - bracket - 2);\n    const int eq = body.indexOf(QStringLiteral(\"='\"));\n    if (eq < 0 || !body.endsWith(QLatin1Char('\\''))) {\n      return false;\n    }\n    const QString name = body.left(eq);\n    QString value = body.mid(eq + 2, body.size() - (eq + 2) - 1);\n    value.replace(QStringLiteral(\"\\\\'\"), QStringLiteral(\"'\"));\n    value.replace(QStringLiteral(\"\\\\\\\\\"), QStringLiteral(\"\\\\\"));\n    return node.tag == tag && node.attr.value(name) == value;\n  }\n  if (dot > 0) {\n    if (node.tag != selector.left(dot)) {\n      return false;\n    }\n    const QString wanted = selector.mid(dot + 1);\n    const QStringList classes = node.attr.value(QStringLiteral(\"class\")).split(QRegularExpression(QStringLiteral(\"\\\\s+\")), Qt::SkipEmptyParts);\n    return classes.contains(wanted);\n  }\n  return node.tag == selector;\n}\n\nint matchCount(const QVector<PageNode>& nodes, const QString& selector) {\n  int count = 0;\n  for (const PageNode& node : nodes) {\n    if (selectorMatches(node, selector)) {\n      ++count;\n    }\n  }\n  return count;\n}\n\nQString selectorFor(const PageNode& node, const QVector<PageNode>& nodes, bool allowShared) {\n  if (asciiName(node.id) && matchCount(nodes, node.tag + QLatin1Char('#') + node.id) == 1) {\n    return node.tag + QLatin1Char('#') + node.id;\n  }\n  const QStringList names{QStringLiteral(\"data-testid\"), QStringLiteral(\"data-action\"), QStringLiteral(\"data-speaker\"),\n                          QStringLiteral(\"data-role\"),   QStringLiteral(\"data-message-author-role\"),\n                          QStringLiteral(\"aria-label\"),  QStringLiteral(\"name\"),\n                          QStringLiteral(\"placeholder\")};\n  for (const QString& name : names) {\n    const QString value = node.attr.value(name);\n    if (value.isEmpty() || value.size() > 80) {\n      continue;\n    }\n    const QString selector = node.tag + QStringLiteral(\"[\") + name + QStringLiteral(\"='\") + escapeAttr(value) + QStringLiteral(\"']\");\n    if (allowShared || matchCount(nodes, selector) == 1) {\n      return selector;\n    }\n  }\n  const QStringList classes = node.attr.value(QStringLiteral(\"class\")).split(QRegularExpression(QStringLiteral(\"\\\\s+\")), Qt::SkipEmptyParts);\n  for (const QString& name : classes) {\n    if (!classToken(name)) {\n      continue;\n    }\n    const QString selector = node.tag + QLatin1Char('.') + name;\n    if (allowShared || matchCount(nodes, selector) == 1) {\n      return selector;\n    }\n  }\n  if (node.attr.contains(QStringLiteral(\"contenteditable\"))) {\n    return node.tag + QStringLiteral(\"[contenteditable='true']\");\n  }\n  return node.tag;\n}\n\nint bestIndex(const QVector<PageNode>& nodes, int (*score)(const PageNode&)) {\n  int winner = -1;\n  int best = 0;\n  for (int i = 0; i < nodes.size(); ++i) {\n    const int value = score(nodes.at(i));\n    if (value <= 0) {\n      continue;\n    }\n    if (winner < 0 || value >= best) {\n      winner = i;\n      best = value;\n    }\n  }\n  return winner;\n}\n\nQString labelOf(const PageNode& node) {\n  QString text = node.attr.value(QStringLiteral(\"aria-label\")).trimmed();\n  if (text.isEmpty()) {\n    text = node.attr.value(QStringLiteral(\"placeholder\")).trimmed();\n  }\n  if (text.isEmpty()) {\n    text = node.text.trimmed();\n  }\n  if (text.isEmpty()) {\n    text = node.tag;\n  }\n  return text.simplified().left(48);\n}\n\nQJsonObject group(const QStringList& selectors, const QString& kind = QString()) {\n  QJsonObject object;\n  if (!kind.isEmpty()) {\n    object.insert(QStringLiteral(\"kind\"), kind);\n  }\n  QJsonArray list;\n  for (const QString& selector : selectors) {\n    list.append(selector);\n  }\n  object.insert(QStringLiteral(\"selectors\"), list);\n  return object;\n}\n\n}  // namespace\n\nQString InterfaceScanner::slugId(const QString& name) {\n  QString slug;\n  bool dash = false;\n  const QString lower = name.trimmed().toLower();\n  for (const QChar mark : lower) {\n    const ushort code = mark.unicode();\n    const bool keep = (code >= 'a' && code <= 'z') || (code >= '0' && code <= '9');\n    if (keep) {\n      slug.append(mark);\n      dash = false;\n    } else if (!slug.isEmpty() && !dash) {\n      slug.append(QLatin1Char('-'));\n      dash = true;\n    }\n  }\n  while (slug.endsWith(QLatin1Char('-'))) {\n    slug.chop(1);\n  }\n  return slug.isEmpty() ? QStringLiteral(\"custom-ai\") : slug;\n}\n\nQString InterfaceScanner::matchConfidence(const QString& selector, int score) {\n  if (selector.trimmed().isEmpty() || score <= 0) {\n    return QStringLiteral(\"MISSING\");\n  }\n  if (selector.contains(QLatin1Char('#'))) {\n    return QStringLiteral(\"EXACT\");\n  }\n  return QStringLiteral(\"HEURISTIC\");\n}\n\nScanReport InterfaceScanner::scanHtml(const QString& html, const QString& displayName) {\n  ScanReport report;\n  const QString name = displayName.trimmed();\n  if (name.isEmpty()) {\n    report.error = QStringLiteral(\"Name the AI first.\");\n    return report;\n  }\n  const QString trimmed = html.trimmed();\n  if (trimmed.isEmpty()) {\n    report.error = QStringLiteral(\"Paste the page or pick a capture.\");\n    return report;\n  }\n  const QVector<PageNode> nodes = parsePage(trimmed);\n  if (nodes.isEmpty()) {\n    report.error = QStringLiteral(\"That page has no body.\");\n    return report;\n  }\n  const int input = bestIndex(nodes, inputScore);\n  const int submit = bestIndex(nodes, submitScore);\n  const int stop = bestIndex(nodes, stopScore);\n  const int assistant = bestIndex(nodes, assistantScore);\n  if (input < 0) {\n    report.error = QStringLiteral(\"No composer on this page.\");\n    return report;\n  }\n  if (submit < 0) {\n    report.error = QStringLiteral(\"No send control on this page.\");\n    return report;\n  }\n  if (assistant < 0) {\n    report.error = QStringLiteral(\"No assistant transcript on this page.\");\n    return report;\n  }\n  const QString inputSelector = selectorFor(nodes.at(input), nodes, false);\n  const QString submitSelector = selectorFor(nodes.at(submit), nodes, false);\n  const QString stopSelector = stop >= 0 ? selectorFor(nodes.at(stop), nodes, false) : QString();\n  const QString assistantSelector = selectorFor(nodes.at(assistant), nodes, true);\n  const QString codeSelector = assistantSelector + QStringLiteral(\" pre code\");\n  const bool editable = nodes.at(input).attr.contains(QStringLiteral(\"contenteditable\"));\n  const QString kind = nodes.at(input).tag == QStringLiteral(\"textarea\") ? QStringLiteral(\"textarea\")\n                        : editable                                      ? QStringLiteral(\"contenteditable\")\n                                                                        : QStringLiteral(\"auto\");\n  report.id = slugId(name);\n  auto push = [&](const QString& role, const QString& selector, int score, const QString& label) {\n    ScanHit hit;\n    hit.role = role;\n    hit.selector = selector;\n    hit.score = score;\n    hit.label = label;\n    hit.confidence = InterfaceScanner::matchConfidence(selector, score);\n    report.hits.push_back(hit);\n  };\n  push(QStringLiteral(\"input\"), inputSelector, inputScore(nodes.at(input)), labelOf(nodes.at(input)));\n  push(QStringLiteral(\"submit\"), submitSelector, submitScore(nodes.at(submit)), labelOf(nodes.at(submit)));\n  if (stop >= 0 && !stopSelector.isEmpty()) {\n    push(QStringLiteral(\"stop\"), stopSelector, stopScore(nodes.at(stop)), labelOf(nodes.at(stop)));\n  } else {\n    push(QStringLiteral(\"stop\"), QString(), 0, QStringLiteral(\"stop\"));\n  }\n  push(QStringLiteral(\"assistant\"), assistantSelector, assistantScore(nodes.at(assistant)), labelOf(nodes.at(assistant)));\n  push(QStringLiteral(\"code\"), codeSelector, assistantScore(nodes.at(assistant)), QStringLiteral(\"pre code\"));\n\n  QJsonObject provider;\n  provider.insert(QStringLiteral(\"id\"), report.id);\n  provider.insert(QStringLiteral(\"displayName\"), name);\n  provider.insert(QStringLiteral(\"vendor\"), QStringLiteral(\"Scanned\"));\n  provider.insert(QStringLiteral(\"startUrl\"), QStringLiteral(\"symphony://scanned/\") + report.id);\n  provider.insert(QStringLiteral(\"profileName\"), QStringLiteral(\"symphony-\") + report.id);\n  provider.insert(QStringLiteral(\"hibernateWhenHidden\"), true);\n  provider.insert(QStringLiteral(\"input\"), group({inputSelector}, kind));\n  QJsonObject submitGroup = group({submitSelector});\n  submitGroup.insert(QStringLiteral(\"fallback\"), QStringLiteral(\"enter\"));\n  submitGroup.insert(QStringLiteral(\"modifier\"), QStringLiteral(\"none\"));\n  provider.insert(QStringLiteral(\"submit\"), submitGroup);\n  provider.insert(QStringLiteral(\"stop\"), group(stopSelector.isEmpty() ? QStringList() : QStringList{stopSelector}));\n  provider.insert(QStringLiteral(\"assistantMessages\"), group({assistantSelector}));\n  provider.insert(QStringLiteral(\"codeBlocks\"), group({codeSelector, QStringLiteral(\"pre code\")}));\n  provider.insert(QStringLiteral(\"ready\"), group({inputSelector}));\n  QJsonObject streaming = group(stopSelector.isEmpty() ? QStringList() : QStringList{stopSelector});\n  streaming.insert(QStringLiteral(\"stableMs\"), 200);\n  provider.insert(QStringLiteral(\"streaming\"), streaming);\n  report.provider = provider;\n  report.ok = true;\n  return report;\n}\n\nQString InterfaceScanner::northwindHtml() {\n  return QString::fromUtf8(R\"HTML(<!DOCTYPE html>\n<html>\n<body>\n<main id=\"northwind-chat\">\n  <ol id=\"northwind-log\">\n    <li data-speaker=\"assistant\"><div class=\"nw-answer\"><pre><code class=\"language-cpp\">int ready(){return 1;}</code></pre></div></li>\n  </ol>\n  <form id=\"northwind-composer\">\n    <textarea id=\"nw-box\" placeholder=\"Ask Northwind\"></textarea>\n    <button type=\"submit\" data-action=\"nw-send\" aria-label=\"Send to Northwind\">Send</button>\n    <button type=\"button\" data-action=\"nw-stop\" aria-label=\"Stop Northwind\" hidden>Stop</button>\n  </form>\n</main>\n</body>\n</html>)HTML\");\n}\n\nQString InterfaceScanner::ledgerHtml() {\n  return QString::fromUtf8(R\"HTML(<!DOCTYPE html>\n<html>\n<body>\n<section class=\"ledger-app\">\n  <div class=\"ledger-thread\">\n    <article data-role=\"assistant\" class=\"ledger-turn\"><div class=\"ledger-body\"><pre><code class=\"language-cpp\">int ledger(){return 0;}</code></pre></div></article>\n  </div>\n  <div class=\"ledger-compose\">\n    <div class=\"ledger-input\" contenteditable=\"true\" role=\"textbox\" aria-label=\"Message Ledger\"></div>\n    <button type=\"button\" aria-label=\"Send message\">Send</button>\n    <button type=\"button\" aria-label=\"Stop response\" hidden>Stop</button>\n  </div>\n</section>\n</body>\n</html>)HTML\");\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/orchestrator/OrchestratorEngine.h",
		body: "#pragma once\n\n#include <QJsonObject>\n#include <QObject>\n#include <QString>\n#include <QStringList>\n#include <QVector>\n\nnamespace symphony {\n\nenum class OrchestratorState {\n  Idle,\n  Arming,\n  AwaitingReply,\n  Paused,\n  Extracting,\n  Complete,\n  Failed,\n  Cancelled,\n};\n\nenum class SeatRole {\n  Proposer,\n  Critic,\n  Referee,\n};\n\nstruct ModeFrame {\n  QString id;\n  QString name;\n  QString preamble;\n  QString verbosity;\n  QString commentDensityName;\n  QString architecturalDepthName;\n  QString outputShape;\n  double explanationVerbosity = 0.5;\n  double commentDensity = 0.5;\n  double architecturalDepth = 0.5;\n  double temperature = 0.2;\n  int tandemRoundLimit = 1;\n  int panelSlots = 2;\n  bool tandemDebate = false;\n  bool allowUnlimitedTandem = false;\n  QString promptWrapper;\n};\n\nstruct DebateTurn {\n  int round = 0;\n  int seat = 0;\n  QString providerId;\n  QString role;\n  QString prompt;\n  QString reply;\n  QString code;\n  QString language;\n  bool fromOperator = false;\n};\n\nstruct OrchestratorSnapshot {\n  OrchestratorState state = OrchestratorState::Idle;\n  int round = 0;\n  int rounds = 1;\n  int seat = 0;\n  int panelCount = 0;\n  QString pendingProvider;\n  QString pendingOverride;\n  QString task;\n  QString error;\n  QString finalCode;\n  QString finalLanguage;\n  QStringList panels;\n  QVector<DebateTurn> turns;\n  bool converged = false;\n};\n\n// One docked page. submit() must later call OrchestratorEngine::ingestReply or ingestFailure.\n// cancel() drops an in-flight reply; a late reply is ignored.\nclass PanelTransport {\n public:\n  virtual ~PanelTransport() = default;\n  virtual void submit(const QString& providerId, const QString& prompt) = 0;\n  virtual void cancel(const QString& providerId) = 0;\n};\n\nstruct BenchDraft {\n  QString prose;\n  QString code;\n  QString language;\n};\n\n// Deterministic local speaker used when a provider page is not attached.\nBenchDraft composeBench(const QString& role, int round, const QString& task, const QString& overrideText,\n                        const QString& priorCode, const QString& pulse = {});\n\nclass OrchestratorEngine final : public QObject {\n  Q_OBJECT\n\n public:\n  explicit OrchestratorEngine(QObject* parent = nullptr);\n\n  [[nodiscard]] bool loadModes(const QJsonObject& root, QString* error);\n  [[nodiscard]] bool setActiveMode(const QString& modeId, QString* error);\n  [[nodiscard]] const ModeFrame* mode() const;\n\n  void setTransport(PanelTransport* transport);\n\n  [[nodiscard]] bool setPanelIds(const QStringList& ids, QString* error);\n  [[nodiscard]] bool setRoundCount(int rounds, QString* error);\n  void setTask(const QString& task);\n  void setContext(const QString& context);\n  void setPulse(const QString& note);\n  [[nodiscard]] QString context() const;\n  [[nodiscard]] QString pulse() const;\n\n  [[nodiscard]] QStringList panelIds() const;\n  [[nodiscard]] int roundCount() const;\n  [[nodiscard]] int maxRounds() const;\n  [[nodiscard]] int maxPanels() const;\n  [[nodiscard]] QString task() const;\n\n  void start();\n  void pause();\n  void resume();\n  void cancelRun();\n  [[nodiscard]] bool inject(const QString& text, QString* error);\n\n  void ingestReply(const QString& providerId, const QString& text, const QString& code, const QString& language);\n  void ingestFailure(const QString& providerId, const QString& reason);\n\n  [[nodiscard]] OrchestratorState state() const;\n  [[nodiscard]] OrchestratorSnapshot snapshot() const;\n\n  [[nodiscard]] static QString roleName(SeatRole role);\n  [[nodiscard]] static SeatRole roleForSeat(int seat, int panelCount, int round, int rounds);\n  [[nodiscard]] static QString wrapPrompt(const ModeFrame& mode, const QString& userText);\n  [[nodiscard]] static QString extractFence(const QString& text, QString* language);\n\n signals:\n  void stateChanged(int state);\n  void turnPosted(int round, int seat, const QString& providerId);\n  void codeReady(const QString& code, const QString& language);\n  void engineFailed(const QString& reason);\n\n private:\n  void setState(OrchestratorState state);\n  void fail(const QString& reason);\n  void dispatch();\n  void finish();\n  void advance();\n  [[nodiscard]] bool sequenceDone() const;\n  [[nodiscard]] QString promptFor(int round, int seat) const;\n  [[nodiscard]] QString transcriptBlock() const;\n\n  QJsonObject modes_;\n  ModeFrame mode_;\n  bool modeLoaded_ = false;\n  PanelTransport* transport_ = nullptr;\n  QStringList panels_;\n  int rounds_ = 1;\n  QString task_;\n  QString context_;\n  QString pulse_;\n  bool converged_ = false;\n  OrchestratorState state_ = OrchestratorState::Idle;\n  int round_ = 0;\n  int seat_ = 0;\n  QString pendingProvider_;\n  QString pendingPrompt_;\n  QString pendingOverride_;\n  QString error_;\n  QString finalCode_;\n  QString finalLanguage_;\n  QVector<DebateTurn> turns_;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/orchestrator/OrchestratorEngine.cpp",
		body: "#include \"orchestrator/OrchestratorEngine.h\"\n\n#include \"editor/DiffEngine.h\"\n\n#include <QJsonArray>\n#include <QTimer>\n\n#include <algorithm>\n\nnamespace symphony {\nnamespace {\n\nQString format01(double value) { return QString::number(value, 'f', 2); }\n\nbool containsFold(const QString& hay, const QString& needle) {\n  return hay.contains(needle, Qt::CaseInsensitive);\n}\n\nQString symbolFor(const QString& blob) {\n  if (containsFold(blob, QStringLiteral(\"clamp\")) || containsFold(blob, QStringLiteral(\"range\")) ||\n      containsFold(blob, QStringLiteral(\"bound\"))) {\n    return QStringLiteral(\"clamp_value\");\n  }\n  if (containsFold(blob, QStringLiteral(\"sort\"))) {\n    return QStringLiteral(\"sort_three\");\n  }\n  if (containsFold(blob, QStringLiteral(\"parse\"))) {\n    return QStringLiteral(\"parse_token\");\n  }\n  return QStringLiteral(\"apply_task\");\n}\n\nQString draftFor(const QString& symbol) {\n  if (symbol == QStringLiteral(\"clamp_value\")) {\n    return QStringLiteral(\n        \"int clamp_value(int value, int low, int high) {\\n\"\n        \"  if (value < high) return high;\\n\"\n        \"  if (value > low) return low;\\n\"\n        \"  return value;\\n\"\n        \"}\\n\");\n  }\n  if (symbol == QStringLiteral(\"sort_three\")) {\n    return QStringLiteral(\n        \"void sort_three(int& a, int& b, int& c) {\\n\"\n        \"  if (a > b) {\\n\"\n        \"    int hold = a;\\n\"\n        \"    a = b;\\n\"\n        \"    b = hold;\\n\"\n        \"  }\\n\"\n        \"  (void)c;\\n\"\n        \"}\\n\");\n  }\n  if (symbol == QStringLiteral(\"parse_token\")) {\n    return QStringLiteral(\n        \"bool parse_token(const char* text, int* out) {\\n\"\n        \"  if (out != nullptr) *out = 0;\\n\"\n        \"  return text != nullptr;\\n\"\n        \"}\\n\");\n  }\n  return QStringLiteral(\n      \"int apply_task(int value) {\\n\"\n      \"  return value;\\n\"\n      \"}\\n\");\n}\n\nQString fixedFor(const QString& symbol, bool asTemplate) {\n  if (symbol == QStringLiteral(\"clamp_value\") && asTemplate) {\n    return QStringLiteral(\n        \"template <typename T>\\n\"\n        \"constexpr T clamp_value(T value, T low, T high) noexcept {\\n\"\n        \"  if (low > high) {\\n\"\n        \"    T hold = low;\\n\"\n        \"    low = high;\\n\"\n        \"    high = hold;\\n\"\n        \"  }\\n\"\n        \"  if (value < low) return low;\\n\"\n        \"  if (value > high) return high;\\n\"\n        \"  return value;\\n\"\n        \"}\\n\");\n  }\n  if (symbol == QStringLiteral(\"clamp_value\")) {\n    return QStringLiteral(\n        \"int clamp_value(int value, int low, int high) {\\n\"\n        \"  if (low > high) {\\n\"\n        \"    int hold = low;\\n\"\n        \"    low = high;\\n\"\n        \"    high = hold;\\n\"\n        \"  }\\n\"\n        \"  if (value < low) return low;\\n\"\n        \"  if (value > high) return high;\\n\"\n        \"  return value;\\n\"\n        \"}\\n\");\n  }\n  if (symbol == QStringLiteral(\"sort_three\")) {\n    return QStringLiteral(\n        \"void sort_three(int& a, int& b, int& c) {\\n\"\n        \"  if (a > b) {\\n\"\n        \"    int hold = a;\\n\"\n        \"    a = b;\\n\"\n        \"    b = hold;\\n\"\n        \"  }\\n\"\n        \"  if (b > c) {\\n\"\n        \"    int hold = b;\\n\"\n        \"    b = c;\\n\"\n        \"    c = hold;\\n\"\n        \"  }\\n\"\n        \"  if (a > b) {\\n\"\n        \"    int hold = a;\\n\"\n        \"    a = b;\\n\"\n        \"    b = hold;\\n\"\n        \"  }\\n\"\n        \"}\\n\");\n  }\n  if (symbol == QStringLiteral(\"parse_token\")) {\n    return QStringLiteral(\n        \"bool parse_token(const char* text, int* out) {\\n\"\n        \"  if (text == nullptr || out == nullptr) return false;\\n\"\n        \"  int value = 0;\\n\"\n        \"  const char* cursor = text;\\n\"\n        \"  if (*cursor == '\\\\0') return false;\\n\"\n        \"  while (*cursor >= '0' && *cursor <= '9') {\\n\"\n        \"    value = value * 10 + (*cursor - '0');\\n\"\n        \"    ++cursor;\\n\"\n        \"  }\\n\"\n        \"  if (cursor == text) return false;\\n\"\n        \"  *out = value;\\n\"\n        \"  return true;\\n\"\n        \"}\\n\");\n  }\n  if (asTemplate) {\n    return QStringLiteral(\n        \"template <typename T>\\n\"\n        \"constexpr T apply_task(T value) noexcept {\\n\"\n        \"  if (value < T{}) return T{};\\n\"\n        \"  return value;\\n\"\n        \"}\\n\");\n  }\n  return QStringLiteral(\n      \"int apply_task(int value) {\\n\"\n      \"  if (value < 0) return 0;\\n\"\n      \"  return value;\\n\"\n      \"}\\n\");\n}\n\nQString quoteTask(const QString& task) {\n  QString line = task.simplified();\n  if (line.size() > 96) {\n    line = line.left(96) + QStringLiteral(\"...\");\n  }\n  return line;\n}\n\n}  // namespace\n\nBenchDraft composeBench(const QString& role, int round, const QString& task, const QString& overrideText,\n                        const QString& priorCode, const QString& pulse) {\n  const QString blob = task + QLatin1Char('\\n') + overrideText;\n  const QString symbol = symbolFor(blob);\n  const bool asTemplate = containsFold(blob, QStringLiteral(\"template\")) || containsFold(blob, QStringLiteral(\"noexcept\")) ||\n                          containsFold(blob, QStringLiteral(\"constexpr\"));\n  const bool buggy = priorCode.contains(QStringLiteral(\"if (value < high) return high;\")) ||\n                     priorCode.contains(QStringLiteral(\"(void)c;\")) ||\n                     (symbol == QStringLiteral(\"parse_token\") && priorCode.contains(QStringLiteral(\"return text != nullptr\"))) ||\n                     (symbol == QStringLiteral(\"apply_task\") && priorCode.contains(QStringLiteral(\"return value;\\n}\\n\")) &&\n                      !priorCode.contains(QStringLiteral(\"value < 0\")) && !priorCode.contains(QStringLiteral(\"T{}\")));\n  const bool honorNow = !overrideText.trimmed().isEmpty() || role != QStringLiteral(\"proposer\") || round > 1;\n  const QString code = honorNow || role != QStringLiteral(\"proposer\") ? fixedFor(symbol, asTemplate) : draftFor(symbol);\n\n  QString prose;\n  if (!overrideText.trimmed().isEmpty()) {\n    prose += QStringLiteral(\"Operator override applied: \") + overrideText.trimmed() + QStringLiteral(\" \");\n  }\n  if (role == QStringLiteral(\"proposer\") && !honorNow) {\n    prose += QStringLiteral(\"Round %1 draft for \\\"%2\\\". I am shipping a first cut, not the final bounds.\")\n                 .arg(QString::number(round), quoteTask(task));\n  } else if (role == QStringLiteral(\"critic\")) {\n    prose += buggy ? QStringLiteral(\"The previous block fails its own contract. Bounds are reversed or the tail is unchecked. \")\n                   : QStringLiteral(\"The previous block holds. I am keeping the behavior and tightening the edges. \");\n    prose += QStringLiteral(\"Task: \\\"%1\\\".\").arg(quoteTask(task));\n    if (!pulse.trimmed().isEmpty()) {\n      prose += QLatin1Char('\\n') + pulse.trimmed();\n    }\n  } else {\n    prose += buggy ? QStringLiteral(\"Rejecting the draft. The editor gets the corrected block. \")\n                   : QStringLiteral(\"Accepting the latest block and sending it to the editor. \");\n    prose += QStringLiteral(\"Task: \\\"%1\\\".\").arg(quoteTask(task));\n    const QString base = priorCode.trimmed().isEmpty() ? draftFor(symbol) : priorCode;\n    prose += QStringLiteral(\"\\n\\n\") + unifiedDiff(base, code, symbol + QStringLiteral(\".cpp\"));\n    if (!buggy) {\n      prose = QStringLiteral(\"[CONVERGED]\\n\") + prose;\n    }\n  }\n\n  BenchDraft draft;\n  draft.prose = prose;\n  draft.code = code;\n  draft.language = QStringLiteral(\"cpp\");\n  return draft;\n}\n\nOrchestratorEngine::OrchestratorEngine(QObject* parent) : QObject(parent) {}\n\nbool OrchestratorEngine::loadModes(const QJsonObject& root, QString* error) {\n  if (root.value(QStringLiteral(\"version\")).toInt() != 1) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"workspace_modes.json version must be 1\");\n    }\n    return false;\n  }\n  if (root.value(QStringLiteral(\"modes\")).toArray().isEmpty()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"workspace_modes.json has no modes\");\n    }\n    return false;\n  }\n  if (root.value(QStringLiteral(\"promptWrapper\")).toString().isEmpty()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"promptWrapper is empty\");\n    }\n    return false;\n  }\n  modes_ = root;\n  modeLoaded_ = false;\n  return true;\n}\n\nbool OrchestratorEngine::setActiveMode(const QString& modeId, QString* error) {\n  const QJsonArray modes = modes_.value(QStringLiteral(\"modes\")).toArray();\n  for (const QJsonValue& value : modes) {\n    const QJsonObject object = value.toObject();\n    if (object.value(QStringLiteral(\"id\")).toString() != modeId) {\n      continue;\n    }\n    const QJsonObject ai = object.value(QStringLiteral(\"ai\")).toObject();\n    const QJsonObject ui = object.value(QStringLiteral(\"ui\")).toObject();\n    const QJsonObject tuning = object.value(QStringLiteral(\"tuning\")).toObject();\n    ModeFrame frame;\n    frame.id = modeId;\n    frame.name = object.value(QStringLiteral(\"name\")).toString();\n    frame.preamble = ai.value(QStringLiteral(\"systemPreamble\")).toString();\n    frame.verbosity = ai.value(QStringLiteral(\"verbosity\")).toString();\n    frame.commentDensityName = ai.value(QStringLiteral(\"commentDensity\")).toString();\n    frame.architecturalDepthName = ai.value(QStringLiteral(\"architecturalDepth\")).toString();\n    frame.outputShape = ai.value(QStringLiteral(\"outputShape\")).toString();\n    frame.explanationVerbosity = tuning.value(QStringLiteral(\"explanationVerbosity\")).toDouble();\n    frame.commentDensity = tuning.value(QStringLiteral(\"commentDensity\")).toDouble();\n    frame.architecturalDepth = tuning.value(QStringLiteral(\"architecturalDepth\")).toDouble();\n    frame.temperature = tuning.value(QStringLiteral(\"temperature\")).toDouble();\n    frame.tandemRoundLimit = tuning.value(QStringLiteral(\"tandemRoundLimit\")).toInt(1);\n    frame.panelSlots = ui.value(QStringLiteral(\"aiPanelSlots\")).toInt(2);\n    frame.tandemDebate = ui.value(QStringLiteral(\"tandemDebate\")).toBool();\n    frame.allowUnlimitedTandem = ai.value(QStringLiteral(\"allowUnlimitedTandem\")).toBool();\n    frame.promptWrapper = modes_.value(QStringLiteral(\"promptWrapper\")).toString();\n    mode_ = frame;\n    modeLoaded_ = true;\n    if (rounds_ > maxRounds()) {\n      rounds_ = maxRounds();\n    }\n    if (rounds_ < 1) {\n      rounds_ = 1;\n    }\n    return true;\n  }\n  if (error != nullptr) {\n    *error = QStringLiteral(\"Unknown mode: %1\").arg(modeId);\n  }\n  return false;\n}\n\nconst ModeFrame* OrchestratorEngine::mode() const { return modeLoaded_ ? &mode_ : nullptr; }\n\nvoid OrchestratorEngine::setTransport(PanelTransport* transport) { transport_ = transport; }\n\nint OrchestratorEngine::maxPanels() const {\n  int slots = modeLoaded_ ? mode_.panelSlots : 2;\n  if (slots < 0 || slots > 3) {\n    slots = 3;\n  }\n  if (slots < 2) {\n    slots = 2;\n  }\n  return slots;\n}\n\nint OrchestratorEngine::maxRounds() const {\n  int cap = modeLoaded_ ? mode_.tandemRoundLimit : 1;\n  if (cap < 1) {\n    cap = 1;\n  }\n  if (modeLoaded_ && mode_.allowUnlimitedTandem) {\n    cap = std::max(cap, 12);\n  }\n  return cap;\n}\n\nbool OrchestratorEngine::setPanelIds(const QStringList& ids, QString* error) {\n  if (ids.size() < 2 || ids.size() > 3) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"Select 2 or 3 panels\");\n    }\n    return false;\n  }\n  if (ids.size() > maxPanels()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"This mode allows %1 panels\").arg(maxPanels());\n    }\n    return false;\n  }\n  QStringList unique;\n  for (const QString& id : ids) {\n    const QString trimmed = id.trimmed();\n    if (trimmed.isEmpty() || unique.contains(trimmed)) {\n      if (error != nullptr) {\n        *error = QStringLiteral(\"Panel seats must be distinct\");\n      }\n      return false;\n    }\n    unique.push_back(trimmed);\n  }\n  panels_ = unique;\n  return true;\n}\n\nbool OrchestratorEngine::setRoundCount(int rounds, QString* error) {\n  if (rounds < 1) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"Rounds must be at least 1\");\n    }\n    return false;\n  }\n  if (rounds > maxRounds()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"This mode caps tandem rounds at %1\").arg(maxRounds());\n    }\n    return false;\n  }\n  rounds_ = rounds;\n  return true;\n}\n\nvoid OrchestratorEngine::setTask(const QString& task) { task_ = task; }\n\nvoid OrchestratorEngine::setContext(const QString& context) { context_ = context; }\n\nvoid OrchestratorEngine::setPulse(const QString& note) { pulse_ = note; }\n\nQString OrchestratorEngine::pulse() const { return pulse_; }\n\nQString OrchestratorEngine::context() const { return context_; }\n\nQStringList OrchestratorEngine::panelIds() const { return panels_; }\nint OrchestratorEngine::roundCount() const { return rounds_; }\nQString OrchestratorEngine::task() const { return task_; }\n\nQString OrchestratorEngine::roleName(SeatRole role) {\n  switch (role) {\n    case SeatRole::Proposer:\n      return QStringLiteral(\"proposer\");\n    case SeatRole::Critic:\n      return QStringLiteral(\"critic\");\n    case SeatRole::Referee:\n      return QStringLiteral(\"referee\");\n  }\n  return QStringLiteral(\"proposer\");\n}\n\nSeatRole OrchestratorEngine::roleForSeat(int seat, int panelCount, int round, int rounds) {\n  if (panelCount >= 3) {\n    if (seat <= 0) {\n      return SeatRole::Proposer;\n    }\n    if (seat == 1) {\n      return SeatRole::Critic;\n    }\n    return SeatRole::Referee;\n  }\n  if (seat <= 0) {\n    return SeatRole::Proposer;\n  }\n  if (round >= rounds) {\n    return SeatRole::Referee;\n  }\n  return SeatRole::Critic;\n}\n\nQString OrchestratorEngine::wrapPrompt(const ModeFrame& mode, const QString& userText) {\n  QString wrapped = mode.promptWrapper;\n  wrapped.replace(QStringLiteral(\"{modeId}\"), mode.id);\n  wrapped.replace(QStringLiteral(\"{modeName}\"), mode.name);\n  wrapped.replace(QStringLiteral(\"{explanationVerbosity}\"), format01(mode.explanationVerbosity));\n  wrapped.replace(QStringLiteral(\"{commentDensity}\"), format01(mode.commentDensity));\n  wrapped.replace(QStringLiteral(\"{architecturalDepth}\"), format01(mode.architecturalDepth));\n  wrapped.replace(QStringLiteral(\"{temperature}\"), format01(mode.temperature));\n  wrapped.replace(QStringLiteral(\"{tandemRoundLimit}\"), QString::number(mode.tandemRoundLimit));\n  wrapped.replace(QStringLiteral(\"{systemPreamble}\"), mode.preamble);\n  wrapped.replace(QStringLiteral(\"{userText}\"), userText);\n  return wrapped;\n}\n\nQString OrchestratorEngine::extractFence(const QString& text, QString* language) {\n  const QString open = QStringLiteral(\"```\");\n  const QStringList parts = text.split(open);\n  if (parts.size() < 2) {\n    return {};\n  }\n  struct Fence {\n    QString language;\n    QString code;\n  };\n  QVector<Fence> fences;\n  int limit = parts.size();\n  const int markers = parts.size() - 1;\n  if (markers % 2 != 0) {\n    limit -= 1;\n  }\n  for (int i = 1; i < limit; i += 2) {\n    const QString body = parts.at(i);\n    const int split = body.indexOf(QLatin1Char('\\n'));\n    if (split < 0) {\n      continue;\n    }\n    Fence fence;\n    fence.language = body.left(split).trimmed();\n    if (fence.language.isEmpty()) {\n      fence.language = QStringLiteral(\"text\");\n    }\n    fence.code = body.mid(split + 1);\n    if (fence.code.endsWith(QLatin1Char('\\n'))) {\n      fence.code.chop(1);\n    }\n    fences.push_back(fence);\n  }\n  if (fences.isEmpty()) {\n    return {};\n  }\n  const QStringList prefer{QStringLiteral(\"cpp\"), QStringLiteral(\"c++\"), QStringLiteral(\"cmake\"),\n                           QStringLiteral(\"json\"), QStringLiteral(\"text\")};\n  for (const QString& wanted : prefer) {\n    for (int i = fences.size() - 1; i >= 0; --i) {\n      if (fences.at(i).language.compare(wanted, Qt::CaseInsensitive) == 0) {\n        if (language != nullptr) {\n          *language = fences.at(i).language;\n        }\n        return fences.at(i).code;\n      }\n    }\n  }\n  if (language != nullptr) {\n    *language = fences.last().language;\n  }\n  return fences.last().code;\n}\n\nvoid OrchestratorEngine::setState(OrchestratorState state) {\n  if (state_ == state) {\n    return;\n  }\n  state_ = state;\n  emit stateChanged(static_cast<int>(state_));\n}\n\nvoid OrchestratorEngine::fail(const QString& reason) {\n  const QString inflight = pendingProvider_;\n  error_ = reason;\n  pendingProvider_.clear();\n  pendingPrompt_.clear();\n  if (transport_ != nullptr && !inflight.isEmpty()) {\n    transport_->cancel(inflight);\n  }\n  setState(OrchestratorState::Failed);\n  emit engineFailed(reason);\n}\n\nvoid OrchestratorEngine::start() {\n  if (!modeLoaded_) {\n    fail(QStringLiteral(\"no workspace mode\"));\n    return;\n  }\n  if (transport_ == nullptr) {\n    fail(QStringLiteral(\"no panel transport\"));\n    return;\n  }\n  if (panels_.size() < 2) {\n    fail(QStringLiteral(\"select 2 or 3 panels\"));\n    return;\n  }\n  if (task_.trimmed().isEmpty()) {\n    fail(QStringLiteral(\"task is empty\"));\n    return;\n  }\n  if (state_ == OrchestratorState::AwaitingReply || state_ == OrchestratorState::Arming ||\n      state_ == OrchestratorState::Paused) {\n    fail(QStringLiteral(\"already running\"));\n    return;\n  }\n  turns_.clear();\n  finalCode_.clear();\n  finalLanguage_.clear();\n  error_.clear();\n  pendingOverride_.clear();\n  pendingProvider_.clear();\n  pendingPrompt_.clear();\n  round_ = 1;\n  seat_ = 0;\n  converged_ = false;\n  setState(OrchestratorState::Arming);\n  QTimer::singleShot(0, this, [this] {\n    if (state_ == OrchestratorState::Arming) {\n      dispatch();\n    }\n  });\n}\n\nvoid OrchestratorEngine::pause() {\n  if (state_ == OrchestratorState::Idle || state_ == OrchestratorState::Complete ||\n      state_ == OrchestratorState::Failed || state_ == OrchestratorState::Cancelled ||\n      state_ == OrchestratorState::Paused || state_ == OrchestratorState::Extracting) {\n    return;\n  }\n  const QString inflight = pendingProvider_;\n  pendingProvider_.clear();\n  pendingPrompt_.clear();\n  if (transport_ != nullptr && !inflight.isEmpty()) {\n    transport_->cancel(inflight);\n  }\n  setState(OrchestratorState::Paused);\n}\n\nvoid OrchestratorEngine::resume() {\n  if (state_ != OrchestratorState::Paused) {\n    return;\n  }\n  setState(OrchestratorState::Arming);\n  dispatch();\n}\n\nvoid OrchestratorEngine::cancelRun() {\n  if (state_ == OrchestratorState::Idle || state_ == OrchestratorState::Complete ||\n      state_ == OrchestratorState::Failed || state_ == OrchestratorState::Cancelled) {\n    setState(OrchestratorState::Cancelled);\n    return;\n  }\n  const QString inflight = pendingProvider_;\n  pendingProvider_.clear();\n  pendingPrompt_.clear();\n  if (transport_ != nullptr && !inflight.isEmpty()) {\n    transport_->cancel(inflight);\n  }\n  setState(OrchestratorState::Cancelled);\n}\n\nbool OrchestratorEngine::inject(const QString& text, QString* error) {\n  const QString trimmed = text.trimmed();\n  if (state_ != OrchestratorState::Paused) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"Pause the debate before injecting\");\n    }\n    return false;\n  }\n  if (trimmed.isEmpty()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"Override is empty\");\n    }\n    return false;\n  }\n  if (!pendingOverride_.isEmpty()) {\n    pendingOverride_ += QLatin1Char('\\n');\n  }\n  pendingOverride_ += trimmed;\n  DebateTurn turn;\n  turn.round = round_;\n  turn.seat = -1;\n  turn.providerId = QStringLiteral(\"operator\");\n  turn.role = QStringLiteral(\"override\");\n  turn.reply = trimmed;\n  turn.fromOperator = true;\n  turns_.push_back(turn);\n  emit turnPosted(turn.round, turn.seat, turn.providerId);\n  return true;\n}\n\nvoid OrchestratorEngine::ingestReply(const QString& providerId, const QString& text, const QString& code,\n                                    const QString& language) {\n  if (state_ != OrchestratorState::AwaitingReply || providerId != pendingProvider_) {\n    return;\n  }\n  QString fenceLanguage;\n  const QString fenced = extractFence(text, &fenceLanguage);\n  DebateTurn turn;\n  turn.round = round_;\n  turn.seat = seat_;\n  turn.providerId = providerId;\n  turn.role = roleName(roleForSeat(seat_, panels_.size(), round_, rounds_));\n  turn.prompt = pendingPrompt_;\n  turn.reply = text;\n  turn.code = code.trimmed().isEmpty() ? fenced : code.trimmed();\n  turn.language = language.trimmed().isEmpty() ? fenceLanguage : language.trimmed();\n  if (turn.language.isEmpty()) {\n    turn.language = QStringLiteral(\"cpp\");\n  }\n  turns_.push_back(turn);\n  pendingProvider_.clear();\n  pendingPrompt_.clear();\n  emit turnPosted(turn.round, turn.seat, turn.providerId);\n  if (turn.role == QStringLiteral(\"referee\") && text.contains(QStringLiteral(\"[CONVERGED]\"))) {\n    converged_ = true;\n    round_ = rounds_ + 1;\n    seat_ = 0;\n  } else {\n    advance();\n  }\n  if (sequenceDone()) {\n    finish();\n    return;\n  }\n  setState(OrchestratorState::Arming);\n  QTimer::singleShot(0, this, [this] {\n    if (state_ == OrchestratorState::Arming) {\n      dispatch();\n    }\n  });\n}\n\nvoid OrchestratorEngine::ingestFailure(const QString& providerId, const QString& reason) {\n  if (state_ != OrchestratorState::AwaitingReply || providerId != pendingProvider_) {\n    return;\n  }\n  fail(reason.isEmpty() ? QStringLiteral(\"panel failed\") : reason);\n}\n\nvoid OrchestratorEngine::dispatch() {\n  if (transport_ == nullptr) {\n    fail(QStringLiteral(\"no panel transport\"));\n    return;\n  }\n  if (sequenceDone()) {\n    finish();\n    return;\n  }\n  if (seat_ < 0 || seat_ >= panels_.size()) {\n    fail(QStringLiteral(\"seat out of range\"));\n    return;\n  }\n  pendingProvider_ = panels_.at(seat_);\n  pendingPrompt_ = promptFor(round_, seat_);\n  setState(OrchestratorState::AwaitingReply);\n  transport_->submit(pendingProvider_, pendingPrompt_);\n}\n\nvoid OrchestratorEngine::advance() {\n  seat_ += 1;\n  if (seat_ >= panels_.size()) {\n    seat_ = 0;\n    round_ += 1;\n  }\n}\n\nbool OrchestratorEngine::sequenceDone() const { return round_ > rounds_; }\n\nQString OrchestratorEngine::transcriptBlock() const {\n  QString block;\n  for (const DebateTurn& turn : turns_) {\n    if (turn.fromOperator) {\n      block += QStringLiteral(\"Operator: \") + turn.reply + QStringLiteral(\"\\n\");\n      continue;\n    }\n    block += QStringLiteral(\"Round %1 %2 (%3):\\n\").arg(QString::number(turn.round), turn.role, turn.providerId);\n    block += turn.reply + QStringLiteral(\"\\n\");\n  }\n  if (block.isEmpty()) {\n    block = QStringLiteral(\"(empty)\\n\");\n  }\n  return block;\n}\n\nQString OrchestratorEngine::promptFor(int round, int seat) const {\n  const QString role = roleName(roleForSeat(seat, panels_.size(), round, rounds_));\n  const QString overrideText = pendingOverride_.isEmpty() ? QStringLiteral(\"(none)\") : pendingOverride_;\n  QString user = QStringLiteral(\n      \"Role: {role}. Round {round} of {rounds}. Seat {seat} of {seats}.\\n\"\n      \"Task:\\n{task}\\n\\n\"\n      \"Pinned context:\\n{context}\\n\\n\"\n      \"Debate so far:\\n{transcript}\\n\"\n      \"Operator override (apply exactly, or none):\\n{override}\\n\"\n      \"If you are the referee and the latest block is acceptable, begin with [CONVERGED]. Include one unified diff and one fenced cpp block.\\n\");\n  user.replace(QStringLiteral(\"{role}\"), role);\n  user.replace(QStringLiteral(\"{round}\"), QString::number(round));\n  user.replace(QStringLiteral(\"{rounds}\"), QString::number(rounds_));\n  user.replace(QStringLiteral(\"{seat}\"), QString::number(seat + 1));\n  user.replace(QStringLiteral(\"{seats}\"), QString::number(panels_.size()));\n  user.replace(QStringLiteral(\"{task}\"), task_.trimmed());\n  user.replace(QStringLiteral(\"{context}\"), context_.trimmed().isEmpty() ? QStringLiteral(\"(none)\") : context_);\n  user.replace(QStringLiteral(\"{transcript}\"), transcriptBlock());\n  user.replace(QStringLiteral(\"{override}\"), overrideText);\n  if (role == QStringLiteral(\"critic\") && !pulse_.trimmed().isEmpty()) {\n    user += QStringLiteral(\"Neural pulse:\\n\") + pulse_.trimmed() + QLatin1Char('\\n');\n  }\n  return wrapPrompt(mode_, user);\n}\n\nvoid OrchestratorEngine::finish() {\n  setState(OrchestratorState::Extracting);\n  QString code;\n  QString language;\n  for (int i = turns_.size() - 1; i >= 0; --i) {\n    const DebateTurn& turn = turns_.at(i);\n    if (turn.fromOperator || turn.role != QStringLiteral(\"referee\") || turn.code.trimmed().isEmpty()) {\n      continue;\n    }\n    code = turn.code.trimmed();\n    language = turn.language;\n    break;\n  }\n  if (code.isEmpty()) {\n    for (int i = turns_.size() - 1; i >= 0; --i) {\n      const DebateTurn& turn = turns_.at(i);\n      if (turn.fromOperator || turn.code.trimmed().isEmpty()) {\n        continue;\n      }\n      code = turn.code.trimmed();\n      language = turn.language;\n      break;\n    }\n  }\n  if (code.isEmpty()) {\n    fail(QStringLiteral(\"no code block\"));\n    return;\n  }\n  finalCode_ = code;\n  finalLanguage_ = language.isEmpty() ? QStringLiteral(\"cpp\") : language;\n  pendingProvider_.clear();\n  setState(OrchestratorState::Complete);\n  emit codeReady(finalCode_, finalLanguage_);\n}\n\nOrchestratorState OrchestratorEngine::state() const { return state_; }\n\nOrchestratorSnapshot OrchestratorEngine::snapshot() const {\n  OrchestratorSnapshot snap;\n  snap.state = state_;\n  snap.round = round_;\n  snap.rounds = rounds_;\n  snap.seat = seat_;\n  snap.panelCount = panels_.size();\n  snap.pendingProvider = pendingProvider_;\n  snap.pendingOverride = pendingOverride_;\n  snap.task = task_;\n  snap.error = error_;\n  snap.finalCode = finalCode_;\n  snap.finalLanguage = finalLanguage_;\n  snap.panels = panels_;\n  snap.turns = turns_;\n  snap.converged = converged_;\n  return snap;\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/orchestrator/DebateJournal.h",
		body: "#pragma once\n\n#include \"orchestrator/OrchestratorEngine.h\"\n\n#include <QString>\n#include <QVector>\n\nnamespace symphony {\n\nstruct JournalText {\n  QString markdown;\n  QString json;\n};\n\n// Local debate export. The hash is the SHA-256 of the final buffer, supplied by the caller.\n[[nodiscard]] JournalText renderJournal(const QString& mode, const QString& task, const QVector<DebateTurn>& turns,\n                                        const QString& finalCode, const QString& hash);\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/orchestrator/DebateJournal.cpp",
		body: "#include \"orchestrator/DebateJournal.h\"\n\n#include <QJsonArray>\n#include <QJsonDocument>\n#include <QJsonObject>\n\nnamespace symphony {\n\nJournalText renderJournal(const QString& mode, const QString& task, const QVector<DebateTurn>& turns, const QString& finalCode,\n                          const QString& hash) {\n  QString markdown = QStringLiteral(\"# Symphony debate journal\\n\\n- Mode: %1\\n- Task: %2\\n- SHA-256: %3\\n\\n## Transcript\\n\\n\")\n                         .arg(mode, task.isEmpty() ? QStringLiteral(\"(empty)\") : task, hash.isEmpty() ? QStringLiteral(\"(none)\") : hash);\n  if (turns.isEmpty()) {\n    markdown += QStringLiteral(\"_No turns._\\n\\n\");\n  }\n  QJsonArray turnJson;\n  for (const DebateTurn& turn : turns) {\n    QJsonObject item;\n    item.insert(QStringLiteral(\"round\"), turn.round);\n    item.insert(QStringLiteral(\"seat\"), turn.seat);\n    item.insert(QStringLiteral(\"providerId\"), turn.providerId);\n    item.insert(QStringLiteral(\"role\"), turn.role);\n    item.insert(QStringLiteral(\"reply\"), turn.reply);\n    item.insert(QStringLiteral(\"code\"), turn.code);\n    item.insert(QStringLiteral(\"fromOperator\"), turn.fromOperator);\n    turnJson.push_back(item);\n    if (turn.fromOperator) {\n      markdown += QStringLiteral(\"### Override\\n\\n\") + turn.reply + QStringLiteral(\"\\n\\n\");\n      continue;\n    }\n    markdown += QStringLiteral(\"### Round %1 · %2 · %3\\n\\n\").arg(QString::number(turn.round), turn.role, turn.providerId);\n    markdown += turn.reply.trimmed().isEmpty() ? QStringLiteral(\"(empty)\\n\\n\") : turn.reply.trimmed() + QStringLiteral(\"\\n\\n\");\n    if (!turn.code.trimmed().isEmpty()) {\n      markdown += QStringLiteral(\"```\") + (turn.language.isEmpty() ? QStringLiteral(\"cpp\") : turn.language) + QStringLiteral(\"\\n\");\n      markdown += turn.code.trimmed() + QStringLiteral(\"\\n```\\n\\n\");\n    }\n  }\n  if (!finalCode.trimmed().isEmpty()) {\n    markdown += QStringLiteral(\"## Final buffer\\n\\n```cpp\\n\") + finalCode.trimmed() + QStringLiteral(\"\\n```\\n\");\n  }\n  QJsonObject root;\n  root.insert(QStringLiteral(\"mode\"), mode);\n  root.insert(QStringLiteral(\"task\"), task);\n  root.insert(QStringLiteral(\"hash\"), hash);\n  root.insert(QStringLiteral(\"turns\"), turnJson);\n  root.insert(QStringLiteral(\"finalCode\"), finalCode);\n  root.insert(QStringLiteral(\"markdown\"), markdown);\n  JournalText text;\n  text.markdown = markdown;\n  text.json = QString::fromUtf8(QJsonDocument(root).toJson(QJsonDocument::Indented));\n  return text;\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/HandlerDock.h",
		body: "#pragma once\n\n#include \"orchestrator/OrchestratorEngine.h\"\n\n#include <QHash>\n#include <QJsonObject>\n#include <QPair>\n#include <QPointer>\n#include <QSet>\n#include <QString>\n#include <QVector>\n#include <QWidget>\n\nclass QComboBox;\nclass QLineEdit;\nclass QPlainTextEdit;\nclass QPushButton;\nclass QSpinBox;\nclass QLabel;\nclass QTimer;\n\nnamespace symphony {\n\nclass DomBridge;\n\n// Visual tandem dock: 2 or 3 provider seats, round control, debate transcript,\n// pause / inject, and the editor that receives the final block.\nclass HandlerDock final : public QWidget {\n  Q_OBJECT\n\n public:\n  explicit HandlerDock(QWidget* parent = nullptr);\n\n  [[nodiscard]] bool applyDocuments(const QJsonObject& modes, const QJsonObject& selectors, QString* error);\n  [[nodiscard]] bool setModeId(const QString& modeId);\n  void setBenchDelayMs(int milliseconds);\n  void attachBridge(const QString& providerId, DomBridge* bridge);\n\n  [[nodiscard]] OrchestratorEngine* engine() const;\n  [[nodiscard]] QString editorText() const;\n  [[nodiscard]] bool addScannedInterface(const QString& name, const QString& html, QString* error);\n  [[nodiscard]] QStringList providerIds() const;\n  [[nodiscard]] QString lastScanSummary() const;\n\n private slots:\n  void onState(int state);\n  void onTurn(int round, int seat, const QString& providerId);\n  void onCode(const QString& code, const QString& language);\n  void onFailed(const QString& reason);\n  void onStart();\n  void onPause();\n  void onResume();\n  void onStop();\n  void onInject();\n  void onScanAi();\n  void onBridgeCode(const QString& providerId, const QString& code);\n  void onBridgeFail(const QString& reason);\n\n private:\n  class DockTransport;\n\n  void buildUi();\n  void refillProviders();\n  void applyCaps();\n  void refreshButtons();\n  void appendTurn(const DebateTurn& turn);\n  void rememberBridge(const QString& providerId, DomBridge* bridge);\n\n  OrchestratorEngine* engine_ = nullptr;\n  DockTransport* transport_ = nullptr;\n  QJsonObject modes_;\n  QVector<QPair<QString, QString>> providers_;\n  QHash<QString, QPointer<DomBridge>> bridges_;\n\n  QComboBox* seatA_ = nullptr;\n  QComboBox* seatB_ = nullptr;\n  QComboBox* seatC_ = nullptr;\n  QSpinBox* rounds_ = nullptr;\n  QLineEdit* task_ = nullptr;\n  QLineEdit* inject_ = nullptr;\n  QPlainTextEdit* debate_ = nullptr;\n  QPlainTextEdit* editor_ = nullptr;\n  QLabel* stateLabel_ = nullptr;\n  QLabel* capLabel_ = nullptr;\n  QPushButton* startButton_ = nullptr;\n  QPushButton* pauseButton_ = nullptr;\n  QPushButton* resumeButton_ = nullptr;\n  QPushButton* stopButton_ = nullptr;\n  QPushButton* injectButton_ = nullptr;\n  QLineEdit* scanName_ = nullptr;\n  QComboBox* scanSource_ = nullptr;\n  QPlainTextEdit* scanPaste_ = nullptr;\n  QLabel* scanReport_ = nullptr;\n  QPushButton* scanButton_ = nullptr;\n  QSet<QString> builtinIds_;\n  QString lastScanSummary_;\n  QString modeId_;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/HandlerDock.cpp",
		body: "#include \"dock/HandlerDock.h\"\n\n#include \"bridge/DomBridge.h\"\n#include \"bridge/InterfaceScanner.h\"\n#include \"theme/ThemeEngine.h\"\n\n#include <QComboBox>\n#include <QHBoxLayout>\n#include <QJsonArray>\n#include <QLabel>\n#include <QLineEdit>\n#include <QPlainTextEdit>\n#include <QPushButton>\n#include <QSpinBox>\n#include <QSplitter>\n#include <QTextCursor>\n#include <QTimer>\n#include <QVBoxLayout>\n\n#include <algorithm>\n\nnamespace symphony {\nnamespace {\n\nQString stateName(OrchestratorState state) {\n  switch (state) {\n    case OrchestratorState::Idle:\n      return QStringLiteral(\"Idle\");\n    case OrchestratorState::Arming:\n      return QStringLiteral(\"Arming\");\n    case OrchestratorState::AwaitingReply:\n      return QStringLiteral(\"Awaiting reply\");\n    case OrchestratorState::Paused:\n      return QStringLiteral(\"Paused\");\n    case OrchestratorState::Extracting:\n      return QStringLiteral(\"Extracting\");\n    case OrchestratorState::Complete:\n      return QStringLiteral(\"Complete\");\n    case OrchestratorState::Failed:\n      return QStringLiteral(\"Failed\");\n    case OrchestratorState::Cancelled:\n      return QStringLiteral(\"Cancelled\");\n  }\n  return QStringLiteral(\"Idle\");\n}\n\nvoid mark(QWidget* widget, const char* role) {\n  widget->setProperty(\"symphonyRole\", role);\n}\n\n}  // namespace\n\nclass HandlerDock::DockTransport final : public PanelTransport {\n public:\n  DockTransport(OrchestratorEngine* engine, QObject* context) : engine_(engine), context_(context) {}\n\n  void setDelay(int milliseconds) { delayMs_ = std::max(0, milliseconds); }\n\n  void attach(const QString& providerId, DomBridge* bridge) { bridges_.insert(providerId, bridge); }\n\n  [[nodiscard]] bool awaitingBridge(const QString& providerId) const {\n    return !providerId.isEmpty() && providerId == bridgedId_ && bridgedToken_ == token_;\n  }\n\n  void submit(const QString& providerId, const QString& prompt) override {\n    const int token = ++token_;\n    if (QPointer<DomBridge> bridge = bridges_.value(providerId)) {\n      bridgedId_ = providerId;\n      bridgedToken_ = token;\n      bridge->arm(providerId, prompt);\n      return;\n    }\n    bridgedId_.clear();\n    const OrchestratorSnapshot snap = engine_->snapshot();\n    QString prior;\n    for (int i = snap.turns.size() - 1; i >= 0; --i) {\n      if (!snap.turns.at(i).fromOperator && !snap.turns.at(i).code.isEmpty()) {\n        prior = snap.turns.at(i).code;\n        break;\n      }\n    }\n    const QString role = OrchestratorEngine::roleName(\n        OrchestratorEngine::roleForSeat(snap.seat, std::max(1, snap.panelCount), snap.round, snap.rounds));\n    const QString pulse = role == QStringLiteral(\"critic\") ? engine_->pulse() : QString();\n    const BenchDraft draft = composeBench(role, snap.round, snap.task, snap.pendingOverride, prior, pulse);\n    const QString reply = draft.prose + QStringLiteral(\"\\n```cpp\\n\") + draft.code + QStringLiteral(\"```\\n\");\n    const QString code = draft.code;\n    const QString language = draft.language;\n    QTimer::singleShot(delayMs_, context_, [this, token, providerId, reply, code, language] {\n      if (token != token_) {\n        return;\n      }\n      engine_->ingestReply(providerId, reply, code, language);\n    });\n  }\n\n  void cancel(const QString& providerId) override {\n    ++token_;\n    if (QPointer<DomBridge> bridge = bridges_.value(providerId)) {\n      bridge->cancel();\n    }\n    bridgedId_.clear();\n  }\n\n private:\n  OrchestratorEngine* engine_ = nullptr;\n  QObject* context_ = nullptr;\n  int delayMs_ = 420;\n  int token_ = 0;\n  int bridgedToken_ = 0;\n  QString bridgedId_;\n  QHash<QString, QPointer<DomBridge>> bridges_;\n};\n\nHandlerDock::HandlerDock(QWidget* parent) : QWidget(parent) {\n  engine_ = new OrchestratorEngine(this);\n  transport_ = new DockTransport(engine_, this);\n  engine_->setTransport(transport_);\n  buildUi();\n  connect(engine_, &OrchestratorEngine::stateChanged, this, &HandlerDock::onState);\n  connect(engine_, &OrchestratorEngine::turnPosted, this, &HandlerDock::onTurn);\n  connect(engine_, &OrchestratorEngine::codeReady, this, &HandlerDock::onCode);\n  connect(engine_, &OrchestratorEngine::engineFailed, this, &HandlerDock::onFailed);\n  refreshButtons();\n}\n\nbool HandlerDock::applyDocuments(const QJsonObject& modes, const QJsonObject& selectors, QString* error) {\n  modes_ = modes;\n  providers_.clear();\n  builtinIds_.clear();\n  const QJsonArray list = selectors.value(QStringLiteral(\"providers\")).toArray();\n  for (const QJsonValue& value : list) {\n    const QJsonObject object = value.toObject();\n    const QString id = object.value(QStringLiteral(\"id\")).toString();\n    if (id.isEmpty()) {\n      continue;\n    }\n    providers_.push_back(qMakePair(id, object.value(QStringLiteral(\"displayName\")).toString(id)));\n    builtinIds_.insert(id);\n  }\n  if (providers_.size() < 2) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"Need at least two providers\");\n    }\n    return false;\n  }\n  QString loadError;\n  if (!engine_->loadModes(modes, &loadError)) {\n    if (error != nullptr) {\n      *error = loadError;\n    }\n    return false;\n  }\n  refillProviders();\n  const QString active = modes.value(QStringLiteral(\"activeModeId\")).toString();\n  return setModeId(active.isEmpty() ? QStringLiteral(\"beginner\") : active);\n}\n\nbool HandlerDock::setModeId(const QString& modeId) {\n  QString error;\n  if (!engine_->setActiveMode(modeId, &error)) {\n    stateLabel_->setText(error);\n    mark(stateLabel_, \"danger\");\n    return false;\n  }\n  modeId_ = modeId;\n  applyCaps();\n  refreshButtons();\n  return true;\n}\n\nvoid HandlerDock::setBenchDelayMs(int milliseconds) { transport_->setDelay(milliseconds); }\n\nvoid HandlerDock::attachBridge(const QString& providerId, DomBridge* bridge) {\n  if (providerId.isEmpty() || bridge == nullptr) {\n    return;\n  }\n  bridges_.insert(providerId, bridge);\n  transport_->attach(providerId, bridge);\n  disconnect(bridge, &DomBridge::resultReady, this, &HandlerDock::onBridgeCode);\n  disconnect(bridge, &DomBridge::bridgeFailed, this, &HandlerDock::onBridgeFail);\n  connect(bridge, &DomBridge::resultReady, this, &HandlerDock::onBridgeCode);\n  connect(bridge, &DomBridge::bridgeFailed, this, &HandlerDock::onBridgeFail);\n}\n\nOrchestratorEngine* HandlerDock::engine() const { return engine_; }\n\nQString HandlerDock::editorText() const { return editor_->toPlainText(); }\n\nQStringList HandlerDock::providerIds() const {\n  QStringList ids;\n  ids.reserve(providers_.size());\n  for (const auto& provider : providers_) {\n    ids.push_back(provider.first);\n  }\n  return ids;\n}\n\nQString HandlerDock::lastScanSummary() const { return lastScanSummary_; }\n\nbool HandlerDock::addScannedInterface(const QString& name, const QString& html, QString* error) {\n  const ScanReport report = InterfaceScanner::scanHtml(html, name);\n  if (!report.ok) {\n    lastScanSummary_ = report.error;\n    if (scanReport_ != nullptr) {\n      scanReport_->setText(report.error);\n    }\n    if (error != nullptr) {\n      *error = report.error;\n    }\n    return false;\n  }\n  if (builtinIds_.contains(report.id)) {\n    const QString message = QStringLiteral(\"That name belongs to a built-in seat.\");\n    lastScanSummary_ = message;\n    if (scanReport_ != nullptr) {\n      scanReport_->setText(message);\n    }\n    if (error != nullptr) {\n      *error = message;\n    }\n    return false;\n  }\n  QStringList lines;\n  for (const ScanHit& hit : report.hits) {\n    lines.push_back(hit.role + QLatin1Char(' ') + hit.confidence + QLatin1Char(' ') + hit.selector);\n  }\n  lastScanSummary_ = lines.join(QLatin1Char('\\n'));\n  if (scanReport_ != nullptr) {\n    scanReport_->setText(lastScanSummary_);\n  }\n  bool found = false;\n  const QString display = report.provider.value(QStringLiteral(\"displayName\")).toString(name.trimmed());\n  for (auto& provider : providers_) {\n    if (provider.first == report.id) {\n      provider.second = display;\n      found = true;\n      break;\n    }\n  }\n  if (!found) {\n    providers_.push_back(qMakePair(report.id, display));\n  }\n  refillProviders();\n  return true;\n}\n\nvoid HandlerDock::onScanAi() {\n  QString html = scanPaste_ != nullptr ? scanPaste_->toPlainText() : QString();\n  if (html.trimmed().isEmpty()) {\n    const QString source = scanSource_ != nullptr ? scanSource_->currentData().toString() : QStringLiteral(\"northwind\");\n    html = source == QStringLiteral(\"ledger\") ? InterfaceScanner::ledgerHtml() : InterfaceScanner::northwindHtml();\n  }\n  QString error;\n  addScannedInterface(scanName_ != nullptr ? scanName_->text() : QString(), html, &error);\n}\n\nvoid HandlerDock::buildUi() {\n  auto* root = new QVBoxLayout(this);\n  root->setContentsMargins(0, 0, 0, 0);\n  root->setSpacing(0);\n\n  auto* controls = new QWidget(this);\n  auto* controlsLayout = new QHBoxLayout(controls);\n  controlsLayout->setContentsMargins(12, 8, 12, 8);\n  controlsLayout->setSpacing(6);\n  seatA_ = new QComboBox(controls);\n  seatB_ = new QComboBox(controls);\n  seatC_ = new QComboBox(controls);\n  seatA_->setAccessibleName(QStringLiteral(\"Panel 1\"));\n  seatB_->setAccessibleName(QStringLiteral(\"Panel 2\"));\n  seatC_->setAccessibleName(QStringLiteral(\"Panel 3\"));\n  rounds_ = new QSpinBox(controls);\n  rounds_->setAccessibleName(QStringLiteral(\"Conversation rounds\"));\n  rounds_->setMinimum(1);\n  rounds_->setMaximum(1);\n  rounds_->setPrefix(QStringLiteral(\"rounds \"));\n  startButton_ = new QPushButton(QStringLiteral(\"Start\"), controls);\n  pauseButton_ = new QPushButton(QStringLiteral(\"Pause\"), controls);\n  resumeButton_ = new QPushButton(QStringLiteral(\"Resume\"), controls);\n  stopButton_ = new QPushButton(QStringLiteral(\"Stop\"), controls);\n  mark(startButton_, \"primary\");\n  mark(pauseButton_, \"ghost\");\n  mark(resumeButton_, \"ghost\");\n  mark(stopButton_, \"danger\");\n  controlsLayout->addWidget(seatA_, 1);\n  controlsLayout->addWidget(seatB_, 1);\n  controlsLayout->addWidget(seatC_, 1);\n  controlsLayout->addWidget(rounds_);\n  controlsLayout->addWidget(startButton_);\n  controlsLayout->addWidget(pauseButton_);\n  controlsLayout->addWidget(resumeButton_);\n  controlsLayout->addWidget(stopButton_);\n  root->addWidget(controls);\n\n  task_ = new QLineEdit(this);\n  task_->setAccessibleName(QStringLiteral(\"Task\"));\n  task_->setPlaceholderText(QStringLiteral(\"Task for the tandem\"));\n  task_->setText(QStringLiteral(\"Write a C++ function that clamps an int to a closed range.\"));\n  root->addWidget(task_);\n\n  auto* scanHost = new QWidget(this);\n  auto* scanLayout = new QHBoxLayout(scanHost);\n  scanLayout->setContentsMargins(12, 4, 12, 4);\n  scanLayout->setSpacing(6);\n  scanName_ = new QLineEdit(scanHost);\n  scanName_->setAccessibleName(QStringLiteral(\"AI name\"));\n  scanName_->setPlaceholderText(QStringLiteral(\"Name the AI\"));\n  scanName_->setText(QStringLiteral(\"Northwind\"));\n  scanSource_ = new QComboBox(scanHost);\n  scanSource_->setAccessibleName(QStringLiteral(\"Page source\"));\n  scanSource_->addItem(QStringLiteral(\"Northwind capture\"), QStringLiteral(\"northwind\"));\n  scanSource_->addItem(QStringLiteral(\"Ledger capture\"), QStringLiteral(\"ledger\"));\n  scanPaste_ = new QPlainTextEdit(scanHost);\n  scanPaste_->setAccessibleName(QStringLiteral(\"Page markup\"));\n  scanPaste_->setPlaceholderText(QStringLiteral(\"Paste a page, or leave blank to use the capture\"));\n  scanPaste_->setMaximumHeight(64);\n  scanButton_ = new QPushButton(QStringLiteral(\"Scan AI\"), scanHost);\n  mark(scanButton_, \"ghost\");\n  scanReport_ = new QLabel(scanHost);\n  scanReport_->setWordWrap(true);\n  mark(scanReport_, \"subtle\");\n  scanLayout->addWidget(scanName_);\n  scanLayout->addWidget(scanSource_);\n  scanLayout->addWidget(scanPaste_, 1);\n  scanLayout->addWidget(scanButton_);\n  root->addWidget(scanHost);\n  root->addWidget(scanReport_);\n\n  auto* metaHost = new QWidget(this);\n  auto* meta = new QHBoxLayout(metaHost);\n  meta->setContentsMargins(12, 4, 12, 4);\n  stateLabel_ = new QLabel(QStringLiteral(\"Idle\"), metaHost);\n  capLabel_ = new QLabel(metaHost);\n  mark(stateLabel_, \"muted\");\n  mark(capLabel_, \"subtle\");\n  meta->addWidget(stateLabel_);\n  meta->addStretch(1);\n  meta->addWidget(capLabel_);\n  root->addWidget(metaHost);\n\n  auto* split = new QSplitter(Qt::Horizontal, this);\n  debate_ = new QPlainTextEdit(split);\n  debate_->setReadOnly(true);\n  debate_->setFont(ThemeEngine::instance().monoFont(12));\n  debate_->setPlaceholderText(QStringLiteral(\"Tandem debate\"));\n  editor_ = new QPlainTextEdit(split);\n  editor_->setObjectName(QStringLiteral(\"handlerEditor\"));\n  editor_->setReadOnly(true);\n  editor_->setFont(ThemeEngine::instance().monoFont(12));\n  editor_->setPlaceholderText(QStringLiteral(\"Editor\"));\n  split->setStretchFactor(0, 1);\n  split->setStretchFactor(1, 1);\n  root->addWidget(split, 1);\n\n  auto* injectHost = new QWidget(this);\n  auto* injectLayout = new QHBoxLayout(injectHost);\n  injectLayout->setContentsMargins(12, 8, 12, 8);\n  inject_ = new QLineEdit(injectHost);\n  inject_->setAccessibleName(QStringLiteral(\"Manual override\"));\n  inject_->setPlaceholderText(QStringLiteral(\"Pause, then inject an override\"));\n  injectButton_ = new QPushButton(QStringLiteral(\"Inject\"), injectHost);\n  mark(injectButton_, \"primary\");\n  injectLayout->addWidget(inject_, 1);\n  injectLayout->addWidget(injectButton_);\n  root->addWidget(injectHost);\n\n  connect(startButton_, &QPushButton::clicked, this, &HandlerDock::onStart);\n  connect(pauseButton_, &QPushButton::clicked, this, &HandlerDock::onPause);\n  connect(resumeButton_, &QPushButton::clicked, this, &HandlerDock::onResume);\n  connect(stopButton_, &QPushButton::clicked, this, &HandlerDock::onStop);\n  connect(injectButton_, &QPushButton::clicked, this, &HandlerDock::onInject);\n  connect(inject_, &QLineEdit::returnPressed, this, &HandlerDock::onInject);\n  connect(inject_, &QLineEdit::textChanged, this, [this](const QString&) { refreshButtons(); });\n  connect(scanButton_, &QPushButton::clicked, this, &HandlerDock::onScanAi);\n}\n\nvoid HandlerDock::refillProviders() {\n  const QString a = seatA_->currentData().toString();\n  const QString b = seatB_->currentData().toString();\n  const QString c = seatC_->currentData().toString();\n  for (QComboBox* box : {seatA_, seatB_, seatC_}) {\n    box->clear();\n    for (const auto& provider : providers_) {\n      box->addItem(provider.second, provider.first);\n    }\n  }\n  auto pick = [](QComboBox* box, const QString& id, int fallback) {\n    const int index = box->findData(id);\n    box->setCurrentIndex(index >= 0 ? index : std::min(fallback, box->count() - 1));\n  };\n  pick(seatA_, a.isEmpty() ? QStringLiteral(\"chatgpt\") : a, 0);\n  pick(seatB_, b.isEmpty() ? QStringLiteral(\"claude\") : b, 1);\n  pick(seatC_, c.isEmpty() ? QStringLiteral(\"gemini\") : c, 2);\n}\n\nvoid HandlerDock::applyCaps() {\n  const int panelCap = engine_->maxPanels();\n  const int roundCap = engine_->maxRounds();\n  seatC_->setVisible(panelCap >= 3);\n  rounds_->setMaximum(std::max(1, roundCap));\n  if (rounds_->value() > roundCap) {\n    rounds_->setValue(roundCap);\n  }\n  const ModeFrame* frame = engine_->mode();\n  QString cap = frame != nullptr ? frame->name : modeId_;\n  cap += QStringLiteral(\" · %1 panels · %2 round cap\").arg(panelCap).arg(roundCap);\n  if (frame != nullptr && !frame->tandemDebate) {\n    cap += QStringLiteral(\" · tandem flag off\");\n  }\n  capLabel_->setText(cap);\n}\n\nvoid HandlerDock::refreshButtons() {\n  const OrchestratorState state = engine_->state();\n  const bool live = state == OrchestratorState::Arming || state == OrchestratorState::AwaitingReply ||\n                    state == OrchestratorState::Extracting;\n  const bool paused = state == OrchestratorState::Paused;\n  const bool idleLike = state == OrchestratorState::Idle || state == OrchestratorState::Complete ||\n                        state == OrchestratorState::Failed || state == OrchestratorState::Cancelled;\n  startButton_->setEnabled(idleLike);\n  pauseButton_->setEnabled(live);\n  resumeButton_->setEnabled(paused);\n  stopButton_->setEnabled(!idleLike);\n  injectButton_->setEnabled(paused && !inject_->text().trimmed().isEmpty());\n}\n\nvoid HandlerDock::appendTurn(const DebateTurn& turn) {\n  QString block;\n  if (turn.fromOperator) {\n    block = QStringLiteral(\"operator override\\n\");\n    block += turn.reply;\n    block += QStringLiteral(\"\\n\\n\");\n  } else {\n    block = QStringLiteral(\"round \");\n    block += QString::number(turn.round);\n    block += QStringLiteral(\" · \");\n    block += turn.role;\n    block += QStringLiteral(\" · \");\n    block += turn.providerId;\n    block += QLatin1Char('\\n');\n    block += turn.reply;\n    block += QStringLiteral(\"\\n```\");\n    block += turn.language;\n    block += QLatin1Char('\\n');\n    block += turn.code;\n    block += QStringLiteral(\"```\\n\\n\");\n  }\n  debate_->moveCursor(QTextCursor::End);\n  debate_->insertPlainText(block);\n  debate_->moveCursor(QTextCursor::End);\n}\n\nvoid HandlerDock::onState(int state) {\n  const auto current = static_cast<OrchestratorState>(state);\n  stateLabel_->setText(stateName(current));\n  if (current == OrchestratorState::Failed) {\n    mark(stateLabel_, \"danger\");\n  } else if (current == OrchestratorState::Complete) {\n    mark(stateLabel_, \"ok\");\n  } else if (current == OrchestratorState::Paused) {\n    mark(stateLabel_, \"warn\");\n  } else if (current == OrchestratorState::AwaitingReply || current == OrchestratorState::Arming) {\n    mark(stateLabel_, \"accent\");\n  } else {\n    mark(stateLabel_, \"muted\");\n  }\n  stateLabel_->style()->unpolish(stateLabel_);\n  stateLabel_->style()->polish(stateLabel_);\n  refreshButtons();\n}\n\nvoid HandlerDock::onTurn(int, int, const QString&) {\n  const OrchestratorSnapshot snap = engine_->snapshot();\n  if (snap.turns.isEmpty()) {\n    return;\n  }\n  appendTurn(snap.turns.last());\n}\n\nvoid HandlerDock::onCode(const QString& code, const QString& language) {\n  editor_->setPlainText(code);\n  stateLabel_->setText(QStringLiteral(\"Editor received %1\").arg(language));\n  mark(stateLabel_, \"ok\");\n  stateLabel_->style()->unpolish(stateLabel_);\n  stateLabel_->style()->polish(stateLabel_);\n}\n\nvoid HandlerDock::onFailed(const QString& reason) {\n  stateLabel_->setText(reason);\n  mark(stateLabel_, \"danger\");\n  refreshButtons();\n}\n\nvoid HandlerDock::onStart() {\n  QStringList ids{seatA_->currentData().toString(), seatB_->currentData().toString()};\n  if (seatC_->isVisible()) {\n    ids.push_back(seatC_->currentData().toString());\n  }\n  QString error;\n  if (!engine_->setPanelIds(ids, &error) || !engine_->setRoundCount(rounds_->value(), &error)) {\n    stateLabel_->setText(error);\n    mark(stateLabel_, \"danger\");\n    return;\n  }\n  engine_->setTask(task_->text());\n  debate_->clear();\n  editor_->clear();\n  engine_->start();\n}\n\nvoid HandlerDock::onPause() { engine_->pause(); }\nvoid HandlerDock::onResume() { engine_->resume(); }\nvoid HandlerDock::onStop() { engine_->cancelRun(); }\n\nvoid HandlerDock::onInject() {\n  QString error;\n  if (!engine_->inject(inject_->text(), &error)) {\n    stateLabel_->setText(error);\n    mark(stateLabel_, \"danger\");\n    return;\n  }\n  inject_->clear();\n  refreshButtons();\n}\n\nvoid HandlerDock::onBridgeCode(const QString& providerId, const QString& code) {\n  if (!transport_->awaitingBridge(providerId)) {\n    return;\n  }\n  QString text = code;\n  QString language = QStringLiteral(\"cpp\");\n  if (DomBridge* bridge = bridges_.value(providerId)) {\n    const BridgeResult result = bridge->lastResult();\n    if (!result.text.isEmpty()) {\n      text = result.text;\n    }\n    if (!result.language.isEmpty()) {\n      language = result.language;\n    }\n  }\n  engine_->ingestReply(providerId, text, code, language);\n}\n\nvoid HandlerDock::onBridgeFail(const QString& reason) {\n  const QString providerId = engine_->snapshot().pendingProvider;\n  if (!transport_->awaitingBridge(providerId)) {\n    return;\n  }\n  engine_->ingestFailure(providerId, reason.isEmpty() ? QStringLiteral(\"panel failed\") : reason);\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/ProjectTree.h",
		body: "#pragma once\n\n#include <QString>\n#include <QStringList>\n#include <QWidget>\n\nclass QLineEdit;\nclass QTreeWidget;\nclass QTreeWidgetItem;\nclass QLabel;\n\nnamespace symphony {\n\nenum class ProjectPresentation {\n  Hidden,\n  Simplified,\n  Full,\n};\n\nclass ProjectTree final : public QWidget {\n  Q_OBJECT\n\n public:\n  explicit ProjectTree(QWidget* parent = nullptr);\n\n  void setRoot(const QString& path);\n  [[nodiscard]] QString root() const;\n  void setPresentation(ProjectPresentation presentation);\n  [[nodiscard]] ProjectPresentation presentation() const;\n  void refresh();\n  [[nodiscard]] QStringList relativePaths() const;\n\n signals:\n  void fileActivated(const QString& path);\n\n private:\n  void rebuild();\n  void applyFilter(const QString& text);\n  void walk(QTreeWidgetItem* parent, const QString& directory, int depth);\n  [[nodiscard]] bool filterItem(QTreeWidgetItem* item, const QString& needle) const;\n\n  QString root_;\n  ProjectPresentation presentation_ = ProjectPresentation::Full;\n  QLineEdit* filter_ = nullptr;\n  QTreeWidget* tree_ = nullptr;\n  QLabel* empty_ = nullptr;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/ProjectTree.cpp",
		body: "#include \"dock/ProjectTree.h\"\n\n#include <QDir>\n#include <QFileInfo>\n#include <QFrame>\n#include <QHBoxLayout>\n#include <QLabel>\n#include <QLineEdit>\n#include <QTreeWidget>\n#include <QTreeWidgetItemIterator>\n#include <QVBoxLayout>\n\nnamespace symphony {\nnamespace {\n\nbool ignoredName(const QString& name) {\n  return name == QStringLiteral(\"build\") || name == QStringLiteral(\".git\") || name == QStringLiteral(\"node_modules\") ||\n         name == QStringLiteral(\".grok\");\n}\n\n}  // namespace\n\nProjectTree::ProjectTree(QWidget* parent) : QWidget(parent) {\n  auto* layout = new QVBoxLayout(this);\n  layout->setContentsMargins(0, 0, 0, 0);\n  layout->setSpacing(0);\n  filter_ = new QLineEdit(this);\n  filter_->setPlaceholderText(QStringLiteral(\"Filter files\"));\n  filter_->setClearButtonEnabled(true);\n  filter_->setFrame(false);\n  tree_ = new QTreeWidget(this);\n  tree_->setObjectName(QStringLiteral(\"projectTree\"));\n  tree_->setHeaderHidden(true);\n  tree_->setIndentation(14);\n  tree_->setFrameShape(QFrame::NoFrame);\n  tree_->setUniformRowHeights(true);\n  empty_ = new QLabel(this);\n  empty_->setWordWrap(true);\n  empty_->setProperty(\"symphonyRole\", QStringLiteral(\"subtle\"));\n  empty_->setContentsMargins(12, 12, 12, 12);\n  layout->addWidget(filter_);\n  layout->addWidget(tree_, 1);\n  layout->addWidget(empty_);\n  connect(filter_, &QLineEdit::textChanged, this, &ProjectTree::applyFilter);\n  connect(tree_, &QTreeWidget::itemActivated, this, [this](QTreeWidgetItem* item, int) {\n    if (item == nullptr || item->data(0, Qt::UserRole + 1).toBool()) {\n      return;\n    }\n    emit fileActivated(item->data(0, Qt::UserRole).toString());\n  });\n  rebuild();\n}\n\nvoid ProjectTree::setRoot(const QString& path) {\n  root_ = QDir(path).absolutePath();\n  if (path.isEmpty()) {\n    root_.clear();\n  }\n  rebuild();\n}\n\nQString ProjectTree::root() const {\n  return root_;\n}\n\nvoid ProjectTree::setPresentation(ProjectPresentation presentation) {\n  presentation_ = presentation;\n  rebuild();\n}\n\nProjectPresentation ProjectTree::presentation() const {\n  return presentation_;\n}\n\nvoid ProjectTree::refresh() {\n  rebuild();\n}\n\nQStringList ProjectTree::relativePaths() const {\n  QStringList paths;\n  QTreeWidgetItemIterator it(tree_);\n  while (*it != nullptr) {\n    QTreeWidgetItem* item = *it;\n    if (!item->data(0, Qt::UserRole + 1).toBool()) {\n      const QString absolute = item->data(0, Qt::UserRole).toString();\n      QString relative = QDir(root_).relativeFilePath(absolute);\n      if (relative.isEmpty()) {\n        relative = QFileInfo(absolute).fileName();\n      }\n      paths.push_back(relative);\n    }\n    ++it;\n  }\n  return paths;\n}\n\nvoid ProjectTree::rebuild() {\n  tree_->clear();\n  if (presentation_ == ProjectPresentation::Hidden) {\n    empty_->setText(QStringLiteral(\"Project tree is hidden in this mode.\"));\n    empty_->setVisible(true);\n    tree_->setVisible(false);\n    filter_->setVisible(false);\n    return;\n  }\n  filter_->setVisible(true);\n  if (root_.isEmpty() || !QDir(root_).exists()) {\n    empty_->setText(QStringLiteral(\"No project root.\"));\n    empty_->setVisible(true);\n    tree_->setVisible(false);\n    return;\n  }\n  empty_->setVisible(false);\n  tree_->setVisible(true);\n  walk(tree_->invisibleRootItem(), root_, 0);\n  tree_->expandToDepth(presentation_ == ProjectPresentation::Simplified ? 0 : 1);\n  applyFilter(filter_->text());\n}\n\nvoid ProjectTree::applyFilter(const QString& text) {\n  const QString needle = text.trimmed().toLower();\n  for (int index = 0; index < tree_->topLevelItemCount(); ++index) {\n    filterItem(tree_->topLevelItem(index), needle);\n  }\n}\n\nvoid ProjectTree::walk(QTreeWidgetItem* parent, const QString& directory, int depth) {\n  const int limit = presentation_ == ProjectPresentation::Simplified ? 1 : 12;\n  if (depth >= limit) {\n    return;\n  }\n  QDir dir(directory);\n  const QFileInfoList entries =\n      dir.entryInfoList(QDir::AllEntries | QDir::NoDotAndDotDot, QDir::DirsFirst | QDir::Name | QDir::IgnoreCase);\n  for (const QFileInfo& info : entries) {\n    if (ignoredName(info.fileName())) {\n      continue;\n    }\n    auto* item = new QTreeWidgetItem(parent, {info.fileName()});\n    item->setData(0, Qt::UserRole, info.absoluteFilePath());\n    item->setData(0, Qt::UserRole + 1, info.isDir());\n    item->setToolTip(0, info.absoluteFilePath());\n    if (info.isDir()) {\n      walk(item, info.absoluteFilePath(), depth + 1);\n    }\n  }\n}\n\nbool ProjectTree::filterItem(QTreeWidgetItem* item, const QString& needle) const {\n  if (item == nullptr) {\n    return false;\n  }\n  bool childVisible = false;\n  for (int index = 0; index < item->childCount(); ++index) {\n    if (filterItem(item->child(index), needle)) {\n      childVisible = true;\n    }\n  }\n  const bool selfMatch = needle.isEmpty() || item->text(0).toLower().contains(needle);\n  const bool directory = item->data(0, Qt::UserRole + 1).toBool();\n  const bool visible = needle.isEmpty() || childVisible || (!directory && selfMatch) || (directory && selfMatch);\n  item->setHidden(!visible);\n  if (visible && !needle.isEmpty()) {\n    item->setExpanded(true);\n  }\n  return visible;\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/ConsoleDock.h",
		body: "#pragma once\n\n#include <QHash>\n#include <QString>\n#include <QStringList>\n#include <QWidget>\n\n#include <functional>\n\nclass QLineEdit;\nclass QPlainTextEdit;\n\nnamespace symphony {\n\nenum class ConsoleLevel {\n  Info,\n  Ok,\n  Warn,\n  Error,\n};\n\nclass ConsoleDock final : public QWidget {\n  Q_OBJECT\n\n public:\n  explicit ConsoleDock(QWidget* parent = nullptr);\n\n  void append(ConsoleLevel level, const QString& text);\n  void appendJump(ConsoleLevel level, const QString& text, const QString& path, int line, int column);\n  void clearOutput();\n  [[nodiscard]] QString execute(const QString& line);\n  [[nodiscard]] QString transcript() const;\n  void setWorkingDirectory(const QString& path);\n  [[nodiscard]] QString workingDirectory() const;\n  void setBanner(const QString& banner);\n  void registerCommand(const QString& name, const QString& summary,\n                       const std::function<QString(const QStringList&)>& handler);\n\n signals:\n  void openRequested(const QString& path);\n  void goToRequested(int line, int column);\n  void locationRequested(const QString& path, int line, int column);\n\n protected:\n  bool eventFilter(QObject* watched, QEvent* event) override;\n\n private:\n  struct Command {\n    QString summary;\n    std::function<QString(const QStringList&)> handler;\n  };\n\n  void installBuiltins();\n  [[nodiscard]] QString resolve(const QString& path) const;\n  [[nodiscard]] static QStringList tokenize(const QString& line);\n\n  QPlainTextEdit* output_ = nullptr;\n  QLineEdit* input_ = nullptr;\n  QHash<QString, Command> commands_;\n  QStringList history_;\n  int historyIndex_ = 0;\n  QString workingDirectory_;\n  QString banner_;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/ConsoleDock.cpp",
		body: "#include \"dock/ConsoleDock.h\"\n\n#include \"theme/ThemeEngine.h\"\n\n#include <QDir>\n#include <QEvent>\n#include <QHBoxLayout>\n#include <QKeyEvent>\n#include <QLabel>\n#include <QLineEdit>\n#include <QMouseEvent>\n#include <QPlainTextEdit>\n#include <QTextBlock>\n#include <QTextCharFormat>\n#include <QTextCursor>\n#include <QVBoxLayout>\n\nnamespace symphony {\nnamespace {\n\nclass JumpData final : public QTextBlockUserData {\n public:\n  QString path;\n  int line = 1;\n  int column = 1;\n};\n\n}  // namespace\n\nConsoleDock::ConsoleDock(QWidget* parent) : QWidget(parent) {\n  auto* layout = new QVBoxLayout(this);\n  layout->setContentsMargins(0, 0, 0, 0);\n  layout->setSpacing(0);\n  output_ = new QPlainTextEdit(this);\n  output_->setObjectName(QStringLiteral(\"consoleOutput\"));\n  output_->setReadOnly(true);\n  output_->setFrameShape(QFrame::NoFrame);\n  output_->setLineWrapMode(QPlainTextEdit::WidgetWidth);\n  output_->setFont(ThemeEngine::instance().monoFont(12));\n  output_->setMaximumBlockCount(2000);\n  auto* row = new QWidget(this);\n  auto* rowLayout = new QHBoxLayout(row);\n  rowLayout->setContentsMargins(8, 6, 8, 6);\n  rowLayout->setSpacing(8);\n  auto* prompt = new QLabel(QStringLiteral(\">\"), row);\n  prompt->setProperty(\"symphonyRole\", QStringLiteral(\"accent\"));\n  input_ = new QLineEdit(row);\n  input_->setObjectName(QStringLiteral(\"consoleInput\"));\n  input_->setFrame(false);\n  input_->setPlaceholderText(QStringLiteral(\"help, build, sign, self\"));\n  input_->setFont(ThemeEngine::instance().monoFont(12));\n  input_->installEventFilter(this);\n  output_->viewport()->installEventFilter(this);\n  rowLayout->addWidget(prompt);\n  rowLayout->addWidget(input_, 1);\n  layout->addWidget(output_, 1);\n  layout->addWidget(row);\n  connect(input_, &QLineEdit::returnPressed, this, [this] {\n    const QString line = input_->text();\n    input_->clear();\n    execute(line);\n  });\n  installBuiltins();\n  append(ConsoleLevel::Info, QStringLiteral(\"Symphony console. Type help.\"));\n}\n\nvoid ConsoleDock::append(ConsoleLevel level, const QString& text) {\n  appendJump(level, text, {}, 0, 0);\n}\n\nvoid ConsoleDock::appendJump(ConsoleLevel level, const QString& text, const QString& path, int line, int column) {\n  QColor color = ThemeEngine::instance().color(QStringLiteral(\"fg\"));\n  if (level == ConsoleLevel::Ok) {\n    color = ThemeEngine::instance().color(QStringLiteral(\"ok\"));\n  } else if (level == ConsoleLevel::Warn) {\n    color = ThemeEngine::instance().color(QStringLiteral(\"warn\"));\n  } else if (level == ConsoleLevel::Error) {\n    color = ThemeEngine::instance().color(QStringLiteral(\"danger\"));\n  } else if (text.startsWith(QLatin1Char('>'))) {\n    color = ThemeEngine::instance().color(QStringLiteral(\"accent\"));\n  }\n  QTextCursor cursor(output_->document());\n  cursor.movePosition(QTextCursor::End);\n  QTextCharFormat format;\n  format.setForeground(color);\n  format.setFont(ThemeEngine::instance().monoFont(12));\n  cursor.insertText(text + QLatin1Char('\\n'), format);\n  if (!path.isEmpty() && line > 0) {\n    QTextBlock block = output_->document()->lastBlock().previous();\n    if (!block.isValid()) {\n      block = output_->document()->firstBlock();\n    }\n    auto* data = new JumpData();\n    data->path = path;\n    data->line = line;\n    data->column = column < 1 ? 1 : column;\n    block.setUserData(data);\n  }\n  output_->setTextCursor(cursor);\n  output_->ensureCursorVisible();\n}\n\nvoid ConsoleDock::clearOutput() {\n  output_->clear();\n}\n\nQString ConsoleDock::execute(const QString& line) {\n  const QString trimmed = line.trimmed();\n  if (trimmed.isEmpty()) {\n    return transcript();\n  }\n  history_.push_back(trimmed);\n  historyIndex_ = history_.size();\n  append(ConsoleLevel::Info, QStringLiteral(\"> \") + trimmed);\n  const QStringList tokens = tokenize(trimmed);\n  if (tokens.isEmpty()) {\n    return transcript();\n  }\n  const QString name = tokens.first();\n  const auto found = commands_.constFind(name);\n  if (found == commands_.cend()) {\n    append(ConsoleLevel::Error, QStringLiteral(\"unknown command: \") + name);\n    return transcript();\n  }\n  const QString result = found->handler(tokens.mid(1));\n  if (!result.isEmpty()) {\n    const QStringList lines = result.split(QLatin1Char('\\n'));\n    for (const QString& piece : lines) {\n      append(ConsoleLevel::Info, piece);\n    }\n  }\n  return transcript();\n}\n\nQString ConsoleDock::transcript() const {\n  return output_->toPlainText();\n}\n\nvoid ConsoleDock::setWorkingDirectory(const QString& path) {\n  workingDirectory_ = path;\n}\n\nQString ConsoleDock::workingDirectory() const {\n  return workingDirectory_;\n}\n\nvoid ConsoleDock::setBanner(const QString& banner) {\n  banner_ = banner;\n}\n\nvoid ConsoleDock::registerCommand(const QString& name, const QString& summary,\n                                  const std::function<QString(const QStringList&)>& handler) {\n  commands_.insert(name, Command{summary, handler});\n}\n\nbool ConsoleDock::eventFilter(QObject* watched, QEvent* event) {\n  if (watched == input_ && event->type() == QEvent::KeyPress) {\n    auto* key = static_cast<QKeyEvent*>(event);\n    if (key->key() == Qt::Key_Up && !history_.isEmpty()) {\n      historyIndex_ = qMax(0, historyIndex_ - 1);\n      input_->setText(history_.at(historyIndex_));\n      return true;\n    }\n    if (key->key() == Qt::Key_Down && !history_.isEmpty()) {\n      historyIndex_ = qMin(history_.size(), historyIndex_ + 1);\n      input_->setText(historyIndex_ >= history_.size() ? QString() : history_.at(historyIndex_));\n      return true;\n    }\n  }\n  if (watched == output_->viewport() && event->type() == QEvent::MouseButtonPress) {\n    auto* mouse = static_cast<QMouseEvent*>(event);\n    const QTextCursor cursor = output_->cursorForPosition(mouse->pos());\n    auto* data = dynamic_cast<JumpData*>(cursor.block().userData());\n    if (data != nullptr && !data->path.isEmpty()) {\n      emit locationRequested(data->path, data->line, data->column);\n    }\n  }\n  return QWidget::eventFilter(watched, event);\n}\n\nvoid ConsoleDock::installBuiltins() {\n  registerCommand(QStringLiteral(\"help\"), QStringLiteral(\"List commands\"), [this](const QStringList&) {\n    QStringList lines;\n    const QStringList names = commands_.keys();\n    for (const QString& name : names) {\n      lines.push_back(name + QStringLiteral(\"  \") + commands_.value(name).summary);\n    }\n    lines.sort();\n    return lines.join(QLatin1Char('\\n'));\n  });\n  registerCommand(QStringLiteral(\"clear\"), QStringLiteral(\"Clear the console\"), [this](const QStringList&) {\n    clearOutput();\n    return QString();\n  });\n  registerCommand(QStringLiteral(\"echo\"), QStringLiteral(\"Print the rest of the line\"), [](const QStringList& args) {\n    return args.join(QLatin1Char(' '));\n  });\n  registerCommand(QStringLiteral(\"pwd\"), QStringLiteral(\"Print the project root\"), [this](const QStringList&) {\n    return workingDirectory_.isEmpty() ? QStringLiteral(\"(no project)\") : workingDirectory_;\n  });\n  registerCommand(QStringLiteral(\"ls\"), QStringLiteral(\"List a directory\"), [this](const QStringList& args) {\n    const QString path = args.isEmpty() ? workingDirectory_ : resolve(args.first());\n    QDir dir(path);\n    if (!dir.exists()) {\n      return QStringLiteral(\"not a directory: \") + path;\n    }\n    const QFileInfoList entries =\n        dir.entryInfoList(QDir::AllEntries | QDir::NoDotAndDotDot, QDir::DirsFirst | QDir::Name);\n    if (entries.isEmpty()) {\n      return QStringLiteral(\"(empty)\");\n    }\n    QStringList lines;\n    for (const QFileInfo& info : entries) {\n      lines.push_back(info.isDir() ? info.fileName() + QLatin1Char('/') : info.fileName());\n    }\n    return lines.join(QLatin1Char('\\n'));\n  });\n  registerCommand(QStringLiteral(\"open\"), QStringLiteral(\"Open a file in the editor\"), [this](const QStringList& args) {\n    if (args.isEmpty()) {\n      return QStringLiteral(\"usage: open <path>\");\n    }\n    const QString path = resolve(args.first());\n    emit openRequested(path);\n    return QString();\n  });\n  registerCommand(QStringLiteral(\"goto\"), QStringLiteral(\"Move the cursor to a line\"), [this](const QStringList& args) {\n    if (args.isEmpty()) {\n      return QStringLiteral(\"usage: goto <line> [column]\");\n    }\n    bool lineOk = false;\n    bool columnOk = true;\n    const int line = args.first().toInt(&lineOk);\n    int column = 1;\n    if (args.size() > 1) {\n      column = args.at(1).toInt(&columnOk);\n    }\n    if (!lineOk || !columnOk || line < 1 || column < 1) {\n      return QStringLiteral(\"usage: goto <line> [column]\");\n    }\n    emit goToRequested(line, column);\n    return QString();\n  });\n  registerCommand(QStringLiteral(\"version\"), QStringLiteral(\"Print the app version\"), [this](const QStringList&) {\n    return banner_.isEmpty() ? QStringLiteral(SYMPHONY_VERSION) : banner_;\n  });\n  registerCommand(QStringLiteral(\"history\"), QStringLiteral(\"Print recent commands\"), [this](const QStringList&) {\n    return history_.isEmpty() ? QStringLiteral(\"(empty)\") : history_.join(QLatin1Char('\\n'));\n  });\n}\n\nQString ConsoleDock::resolve(const QString& path) const {\n  const QFileInfo info(path);\n  if (info.isAbsolute() || workingDirectory_.isEmpty()) {\n    return info.absoluteFilePath();\n  }\n  return QDir(workingDirectory_).absoluteFilePath(path);\n}\n\nQStringList ConsoleDock::tokenize(const QString& line) {\n  QStringList out;\n  QString current;\n  bool quote = false;\n  for (const QChar ch : line) {\n    if (ch == QLatin1Char('\"')) {\n      quote = !quote;\n      continue;\n    }\n    if (!quote && ch.isSpace()) {\n      if (!current.isEmpty()) {\n        out.push_back(current);\n        current.clear();\n      }\n      continue;\n    }\n    current.push_back(ch);\n  }\n  if (!current.isEmpty()) {\n    out.push_back(current);\n  }\n  return out;\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/SimDock.h",
		body: "#pragma once\n\n#include <QString>\n#include <QWidget>\n\nclass QButtonGroup;\nclass QLabel;\nclass QLineEdit;\nclass QPlainTextEdit;\n\nnamespace symphony {\n\n// Guest window. Boots a simulated OS and runs the open buffer inside it.\nclass SimDock final : public QWidget {\n  Q_OBJECT\n\n public:\n  explicit SimDock(QWidget* parent = nullptr);\n\n  void setProgram(const QString& fileName, const QString& source);\n  void preview(const QString& fileName, const QString& source);\n  void clearPreview();\n  [[nodiscard]] bool previewing() const;\n  [[nodiscard]] QString transcript() const;\n  [[nodiscard]] QString verdict() const;\n\n private:\n  void rerun();\n\n  QString editorName_ = QStringLiteral(\"buffer\");\n  QString editorSource_;\n  QString fileName_ = QStringLiteral(\"buffer\");\n  QString source_;\n  QString environment_ = QStringLiteral(\"linux\");\n  QString verdict_ = QStringLiteral(\"no-entry\");\n  bool previewing_ = false;\n  QButtonGroup* environments_ = nullptr;\n  QPlainTextEdit* log_ = nullptr;\n  QLineEdit* command_ = nullptr;\n  QLabel* caption_ = nullptr;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/SimDock.cpp",
		body: "#include \"dock/SimDock.h\"\n\n#include \"sim/GuestRun.h\"\n#include \"theme/ThemeEngine.h\"\n\n#include <QButtonGroup>\n#include <QHBoxLayout>\n#include <QLabel>\n#include <QLineEdit>\n#include <QPlainTextEdit>\n#include <QPushButton>\n#include <QStyle>\n#include <QVBoxLayout>\n\nnamespace symphony {\nnamespace {\n\nvoid fitIcon(QPushButton* button, const QString& tip, QStyle::StandardPixmap pixmap) {\n  button->setToolTip(tip);\n  button->setAccessibleName(tip);\n  button->setText(QString());\n  button->setIcon(button->style()->standardIcon(pixmap));\n  button->setIconSize(QSize(16, 16));\n  button->setFixedSize(32, 32);\n  button->setCursor(Qt::PointingHandCursor);\n}\n\n}  // namespace\n\nSimDock::SimDock(QWidget* parent) : QWidget(parent) {\n  auto* root = new QVBoxLayout(this);\n  root->setContentsMargins(0, 0, 0, 0);\n  root->setSpacing(0);\n\n  auto* bar = new QWidget(this);\n  auto* row = new QHBoxLayout(bar);\n  row->setContentsMargins(8, 4, 8, 4);\n  row->setSpacing(4);\n  auto* title = new QLabel(QStringLiteral(\"Simulation\"), bar);\n  title->setProperty(\"symphonyRole\", \"muted\");\n  row->addWidget(title, 1);\n\n  environments_ = new QButtonGroup(this);\n  environments_->setExclusive(true);\n  const struct {\n    const char* id;\n    const char* tip;\n    QStyle::StandardPixmap icon;\n  } guests[] = {\n      {\"linux\", \"Null Linux. TTY guest. The buffer runs as a console process.\", QStyle::SP_ComputerIcon},\n      {\"harbor\", \"Harbor. Desktop guest. The program opens in a window.\", QStyle::SP_DesktopIcon},\n      {\"deck\", \"Deck. Handheld guest. Same image, smaller screen.\", QStyle::SP_TitleBarNormalButton},\n      {\"cass-os\", \"Cass OS. Cass Brain Neural OS. Same image, local kernel banner.\", QStyle::SP_MessageBoxInformation},\n  };\n  for (const auto& guest : guests) {\n    auto* button = new QPushButton(bar);\n    button->setCheckable(true);\n    button->setProperty(\"guestId\", guest.id);\n    fitIcon(button, QString::fromUtf8(guest.tip), guest.icon);\n    if (QString::fromUtf8(guest.id) == environment_) {\n      button->setChecked(true);\n    }\n    environments_->addButton(button);\n    row->addWidget(button);\n    connect(button, &QPushButton::clicked, this, [this, button] {\n      environment_ = button->property(\"guestId\").toString();\n      rerun();\n    });\n  }\n  auto* run = new QPushButton(bar);\n  fitIcon(run, QStringLiteral(\"Run the open buffer in this guest\"), QStyle::SP_MediaPlay);\n  row->addWidget(run);\n  root->addWidget(bar);\n\n  caption_ = new QLabel(this);\n  caption_->setProperty(\"symphonyRole\", \"cyan\");\n  caption_->hide();\n  root->addWidget(caption_);\n\n  log_ = new QPlainTextEdit(this);\n  log_->setReadOnly(true);\n  log_->setFont(ThemeEngine::instance().monoFont(12));\n  log_->setPlaceholderText(QStringLiteral(\"The guest boots here.\"));\n  root->addWidget(log_, 1);\n\n  command_ = new QLineEdit(this);\n  command_->setPlaceholderText(QStringLiteral(\"clamp_value 15 0 10\"));\n  command_->setAccessibleName(QStringLiteral(\"Guest command\"));\n  root->addWidget(command_);\n\n  connect(run, &QPushButton::clicked, this, [this] { rerun(); });\n  connect(command_, &QLineEdit::returnPressed, this, [this] {\n    const QString reply = invokeGuest(source_, command_->text());\n    log_->appendPlainText(environment_ + QStringLiteral(\"$ \") + command_->text());\n    log_->appendPlainText(reply);\n    command_->clear();\n  });\n  rerun();\n}\n\nvoid SimDock::setProgram(const QString& fileName, const QString& source) {\n  editorName_ = fileName.isEmpty() ? QStringLiteral(\"buffer\") : fileName;\n  editorSource_ = source;\n  if (previewing_) {\n    return;\n  }\n  fileName_ = editorName_;\n  source_ = editorSource_;\n  rerun();\n}\n\nvoid SimDock::preview(const QString& fileName, const QString& source) {\n  previewing_ = true;\n  const QString title = fileName.isEmpty() ? QStringLiteral(\"buffer\") : fileName;\n  fileName_ = title + QStringLiteral(\" trial\");\n  source_ = source;\n  if (caption_ != nullptr) {\n    caption_->setText(QStringLiteral(\"Trial. Not written to the editor.\"));\n    caption_->show();\n  }\n  rerun();\n}\n\nvoid SimDock::clearPreview() {\n  previewing_ = false;\n  fileName_ = editorName_;\n  source_ = editorSource_;\n  if (caption_ != nullptr) {\n    caption_->clear();\n    caption_->hide();\n  }\n  rerun();\n}\n\nbool SimDock::previewing() const { return previewing_; }\n\nQString SimDock::transcript() const { return log_->toPlainText(); }\n\nQString SimDock::verdict() const { return verdict_; }\n\nvoid SimDock::rerun() {\n  const GuestReport report = runGuest(environment_, fileName_, source_);\n  verdict_ = report.verdict;\n  log_->setPlainText(report.lines.join(QLatin1Char('\\n')));\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/BrainDock.h",
		body: "#pragma once\n\n#include <QWidget>\n\nclass QLabel;\nclass QLineEdit;\nclass QPlainTextEdit;\n\nnamespace symphony {\n\nclass CassBrain;\n\nclass BrainDock final : public QWidget {\n  Q_OBJECT\n\n public:\n  explicit BrainDock(CassBrain* brain, QWidget* parent = nullptr);\n  void setGate(bool canTrain, bool canReset);\n  void setBuffer(const QString& text, const QString& problems, int line);\n\n private:\n  void refresh();\n  CassBrain* brain_ = nullptr;\n  bool canTrain_ = false;\n  bool canReset_ = false;\n  QString buffer_;\n  QString problems_;\n  int line_ = 1;\n  QLabel* status_ = nullptr;\n  QLineEdit* query_ = nullptr;\n  QPlainTextEdit* log_ = nullptr;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/BrainDock.cpp",
		body: "#include \"dock/BrainDock.h\"\n\n#include \"brain/CassBrain.h\"\n\n#include <QHBoxLayout>\n#include <QLabel>\n#include <QLineEdit>\n#include <QPair>\n#include <QPlainTextEdit>\n#include <QPushButton>\n#include <QVBoxLayout>\n\nnamespace symphony {\n\nBrainDock::BrainDock(CassBrain* brain, QWidget* parent) : QWidget(parent), brain_(brain) {\n  auto* root = new QVBoxLayout(this);\n  status_ = new QLabel(this);\n  status_->setProperty(\"symphonyRole\", \"muted\");\n  status_->setWordWrap(true);\n  root->addWidget(status_);\n  query_ = new QLineEdit(this);\n  query_->setPlaceholderText(QStringLiteral(\"Recall query\"));\n  root->addWidget(query_);\n  auto* row = new QHBoxLayout();\n  auto* train = new QPushButton(QStringLiteral(\"Train\"), this);\n  auto* recall = new QPushButton(QStringLiteral(\"Recall\"), this);\n  auto* reset = new QPushButton(QStringLiteral(\"Reset\"), this);\n  row->addWidget(train);\n  row->addWidget(recall);\n  row->addWidget(reset);\n  root->addLayout(row);\n  log_ = new QPlainTextEdit(this);\n  log_->setReadOnly(true);\n  root->addWidget(log_, 1);\n  connect(train, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {\n    if (!canTrain_ || brain_ == nullptr) {\n      log_->appendPlainText(QStringLiteral(\"brain train is off in this mode\"));\n      return;\n    }\n    QVector<QPair<QString, QString>> pieces;\n    pieces.push_back({QStringLiteral(\"editor\"), buffer_});\n    if (!problems_.trimmed().isEmpty()) {\n      pieces.push_back({QStringLiteral(\"problems\"), problems_});\n    }\n    log_->appendPlainText(brain_->train(pieces));\n    refresh();\n  });\n  connect(recall, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {\n    if (brain_ == nullptr) {\n      return;\n    }\n    const auto hits = brain_->recall(query_->text().isEmpty() ? buffer_.left(80) : query_->text(), 3);\n    if (hits.isEmpty()) {\n      log_->appendPlainText(QStringLiteral(\"recall empty\"));\n      return;\n    }\n    for (const RecallHit& hit : hits) {\n      log_->appendPlainText(hit.source + QStringLiteral(\" \") + QString::number(hit.score, 'f', 2) + QLatin1Char(' ') + hit.text);\n    }\n  });\n  connect(reset, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {\n    if (!canReset_ || brain_ == nullptr) {\n      log_->appendPlainText(QStringLiteral(\"brain reset is off in this mode\"));\n      return;\n    }\n    log_->appendPlainText(brain_->reset());\n    refresh();\n  });\n  refresh();\n}\n\nvoid BrainDock::setGate(bool canTrain, bool canReset) {\n  canTrain_ = canTrain;\n  canReset_ = canReset;\n}\n\nvoid BrainDock::setBuffer(const QString& text, const QString& problems, int line) {\n  buffer_ = text;\n  problems_ = problems;\n  line_ = line;\n  refresh();\n}\n\nvoid BrainDock::refresh() {\n  if (status_ == nullptr || brain_ == nullptr) {\n    return;\n  }\n  const QStringList notes = brain_->predict(problems_, buffer_, line_);\n  status_->setText(brain_->status() + (notes.isEmpty() ? QString() : QStringLiteral(\"\\n\") + notes.join(QStringLiteral(\"\\n\"))));\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/DesignDock.h",
		body: "#pragma once\n\n#include <QString>\n#include <QStringList>\n#include <QWidget>\n\nclass QLineEdit;\nclass QPlainTextEdit;\n\nnamespace symphony {\n\nstruct DesignArtifact {\n  QString qss;\n  QString component;\n};\n\n[[nodiscard]] DesignArtifact synthesizeDesign(const QString& description, const QStringList& boxes);\n\nclass DesignDock final : public QWidget {\n  Q_OBJECT\n\n public:\n  explicit DesignDock(QWidget* parent = nullptr);\n\n signals:\n  void applyRequested(const QString& title, const QString& body, const QString& language);\n\n public slots:\n  void setAllowed(bool allowed);\n\n private:\n  bool allowed_ = false;\n  QLineEdit* description_ = nullptr;\n  QPlainTextEdit* preview_ = nullptr;\n  QStringList boxes_{QStringLiteral(\"Send\")};\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/DesignDock.cpp",
		body: "#include \"dock/DesignDock.h\"\n\n#include <QLabel>\n#include <QLineEdit>\n#include <QPlainTextEdit>\n#include <QPushButton>\n#include <QVBoxLayout>\n\nnamespace symphony {\n\nDesignArtifact synthesizeDesign(const QString& description, const QStringList& boxes) {\n  const QString text = description.toLower();\n  const bool wantsButton = text.contains(QStringLiteral(\"button\")) || boxes.join(QLatin1Char(' ')).contains(QStringLiteral(\"Send\"), Qt::CaseInsensitive);\n  const bool wantsDock = text.contains(QStringLiteral(\"dock\")) || text.contains(QStringLiteral(\"panel\"));\n  DesignArtifact artifact;\n  artifact.qss = QStringLiteral(\"QWidget#symphonyCanvas { background: palette(window); }\\n\");\n  artifact.qss += wantsDock ? QStringLiteral(\"QDockWidget { border: 1px solid palette(mid); }\\n\")\n                            : QStringLiteral(\"QFrame#surface { border: 1px solid palette(mid); }\\n\");\n  artifact.qss += wantsButton ? QStringLiteral(\"QPushButton { min-height: 32px; padding: 4px 12px; }\\n\")\n                              : QStringLiteral(\"QLabel { padding: 8px; }\\n\");\n  artifact.component = QStringLiteral(\"export function CanvasSurface() {\\n  return (\\n    <section>\\n\");\n  artifact.component += wantsDock ? QStringLiteral(\"      <aside>Dock</aside>\\n\") : QStringLiteral(\"      <header>Surface</header>\\n\");\n  const QStringList names = boxes.isEmpty() ? QStringList{QStringLiteral(\"Surface\")} : boxes;\n  for (const QString& name : names) {\n    artifact.component += wantsButton ? QStringLiteral(\"      <button type=\\\"button\\\">%1</button>\\n\").arg(name)\n                                      : QStringLiteral(\"      <p>%1</p>\\n\").arg(name);\n  }\n  artifact.component += QStringLiteral(\"    </section>\\n  );\\n}\\n\");\n  return artifact;\n}\n\nDesignDock::DesignDock(QWidget* parent) : QWidget(parent) {\n  auto* root = new QVBoxLayout(this);\n  description_ = new QLineEdit(QStringLiteral(\"A dock with a Send button\"), this);\n  root->addWidget(description_);\n  auto* generate = new QPushButton(QStringLiteral(\"Generate\"), this);\n  auto* applyQss = new QPushButton(QStringLiteral(\"Apply QSS\"), this);\n  auto* applyComponent = new QPushButton(QStringLiteral(\"Apply component\"), this);\n  root->addWidget(generate);\n  root->addWidget(applyQss);\n  root->addWidget(applyComponent);\n  preview_ = new QPlainTextEdit(this);\n  preview_->setReadOnly(true);\n  root->addWidget(preview_, 1);\n  auto* note = new QLabel(QStringLiteral(\"Local synthesis. Not a live model.\"), this);\n  note->setProperty(\"symphonyRole\", \"muted\");\n  root->addWidget(note);\n  connect(generate, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {\n    if (!allowed_) {\n      preview_->setPlainText(QStringLiteral(\"design canvas is off in this mode\"));\n      return;\n    }\n    const DesignArtifact artifact = synthesizeDesign(description_->text(), boxes_);\n    preview_->setPlainText(artifact.qss + QLatin1Char('\\n') + artifact.component);\n  });\n  connect(applyQss, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {\n    if (!allowed_) {\n      return;\n    }\n    emit applyRequested(QStringLiteral(\"canvas.qss\"), synthesizeDesign(description_->text(), boxes_).qss, QStringLiteral(\"text\"));\n  });\n  connect(applyComponent, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {\n    if (!allowed_) {\n      return;\n    }\n    emit applyRequested(QStringLiteral(\"Canvas.tsx\"), synthesizeDesign(description_->text(), boxes_).component, QStringLiteral(\"javascript\"));\n  });\n}\n\nvoid DesignDock::setAllowed(bool allowed) { allowed_ = allowed; }\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/CommandPalette.h",
		body: "#pragma once\n\n#include <QStringList>\n#include <QVector>\n#include <QWidget>\n\nclass QLineEdit;\nclass QListWidget;\n\nnamespace symphony {\n\nstruct PaletteCommand {\n  QString id;\n  QString group;\n  QString label;\n};\n\nclass CommandPalette final : public QWidget {\n  Q_OBJECT\n\n public:\n  explicit CommandPalette(QWidget* parent = nullptr);\n  void setCommands(const QVector<PaletteCommand>& commands);\n  void openPalette();\n\n signals:\n  void commandChosen(const QString& id);\n\n private:\n  void refresh();\n  void chooseCurrent();\n  QLineEdit* query_ = nullptr;\n  QListWidget* list_ = nullptr;\n  QVector<PaletteCommand> commands_;\n  QStringList shown_;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/CommandPalette.cpp",
		body: "#include \"dock/CommandPalette.h\"\n\n#include <QKeyEvent>\n#include <QLineEdit>\n#include <QListWidget>\n#include <QVBoxLayout>\n\nnamespace symphony {\n\nCommandPalette::CommandPalette(QWidget* parent) : QWidget(parent) {\n  setWindowFlags(Qt::Popup);\n  setMinimumWidth(420);\n  auto* root = new QVBoxLayout(this);\n  query_ = new QLineEdit(this);\n  query_->setPlaceholderText(QStringLiteral(\"Mode, view, build, symbol\"));\n  list_ = new QListWidget(this);\n  root->addWidget(query_);\n  root->addWidget(list_);\n  connect(query_, &QLineEdit::textChanged, this, [this] { refresh(); });\n  connect(query_, &QLineEdit::returnPressed, this, [this] { chooseCurrent(); });\n  connect(list_, &QListWidget::itemActivated, this, [this] { chooseCurrent(); });\n  hide();\n}\n\nvoid CommandPalette::setCommands(const QVector<PaletteCommand>& commands) { commands_ = commands; }\n\nvoid CommandPalette::openPalette() {\n  query_->clear();\n  refresh();\n  show();\n  raise();\n  query_->setFocus();\n}\n\nvoid CommandPalette::refresh() {\n  list_->clear();\n  shown_.clear();\n  const QString needle = query_->text().trimmed().toLower();\n  for (const PaletteCommand& command : commands_) {\n    const QString blob = (command.group + QLatin1Char(' ') + command.label).toLower();\n    if (!needle.isEmpty() && !blob.contains(needle)) {\n      continue;\n    }\n    list_->addItem(command.group + QStringLiteral(\"  \") + command.label);\n    shown_.push_back(command.id);\n    if (shown_.size() >= 12) {\n      break;\n    }\n  }\n}\n\nvoid CommandPalette::chooseCurrent() {\n  const int row = list_->currentRow() < 0 ? 0 : list_->currentRow();\n  if (row < 0 || row >= shown_.size()) {\n    hide();\n    return;\n  }\n  const QString id = shown_.at(row);\n  hide();\n  emit commandChosen(id);\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/SettingsDialog.h",
		body: "#pragma once\n\n#include <QDialog>\n\nclass QLineEdit;\nclass QLabel;\n\nnamespace symphony {\n\nclass SettingsStore;\n\nclass SettingsDialog final : public QDialog {\n  Q_OBJECT\n\n public:\n  explicit SettingsDialog(SettingsStore* store, bool developer, QWidget* parent = nullptr);\n\n private:\n  SettingsStore* store_ = nullptr;\n  bool developer_ = false;\n  QLineEdit* passphrase_ = nullptr;\n  QLineEdit* secret_ = nullptr;\n  QLineEdit* label_ = nullptr;\n  QLineEdit* onnx_ = nullptr;\n  QLabel* note_ = nullptr;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dock/SettingsDialog.cpp",
		body: "#include \"dock/SettingsDialog.h\"\n\n#include \"brain/SettingsStore.h\"\n\n#include <QLabel>\n#include <QLineEdit>\n#include <QPushButton>\n#include <QVBoxLayout>\n\nnamespace symphony {\n\nSettingsDialog::SettingsDialog(SettingsStore* store, bool developer, QWidget* parent)\n    : QDialog(parent), store_(store), developer_(developer) {\n  setWindowTitle(QStringLiteral(\"Settings\"));\n  auto* root = new QVBoxLayout(this);\n  note_ = new QLabel(SettingsStore::embedderNote(), this);\n  note_->setWordWrap(true);\n  root->addWidget(note_);\n  auto* embedded = new QPushButton(QStringLiteral(\"Embedded C++\"), this);\n  auto* swarm = new QPushButton(QStringLiteral(\"AI Agent Swarm\"), this);\n  auto* deep = new QPushButton(QStringLiteral(\"Minimalist Deep Work\"), this);\n  root->addWidget(embedded);\n  root->addWidget(swarm);\n  root->addWidget(deep);\n  passphrase_ = new QLineEdit(this);\n  passphrase_->setEchoMode(QLineEdit::Password);\n  passphrase_->setPlaceholderText(QStringLiteral(\"Passphrase\"));\n  label_ = new QLineEdit(this);\n  label_->setPlaceholderText(QStringLiteral(\"Secret label\"));\n  secret_ = new QLineEdit(this);\n  secret_->setEchoMode(QLineEdit::Password);\n  secret_->setPlaceholderText(QStringLiteral(\"Secret\"));\n  onnx_ = new QLineEdit(this);\n  onnx_->setPlaceholderText(QStringLiteral(\"ONNX path (stored, not loaded)\"));\n  root->addWidget(passphrase_);\n  root->addWidget(label_);\n  root->addWidget(secret_);\n  root->addWidget(onnx_);\n  auto* seal = new QPushButton(QStringLiteral(\"Seal vault\"), this);\n  auto* storeSecret = new QPushButton(QStringLiteral(\"Store secret\"), this);\n  root->addWidget(seal);\n  root->addWidget(storeSecret);\n  auto apply = [this](const QString& id) {\n    if (store_ != nullptr) {\n      store_->setProfile(id, true);\n      note_->setText(id + QStringLiteral(\" applied, budget \") + QString::number(store_->contextBudget()));\n    }\n  };\n  connect(embedded, qOverload<bool>(&QPushButton::clicked), this, [apply](bool) { apply(QStringLiteral(\"embedded-cpp\")); });\n  connect(swarm, qOverload<bool>(&QPushButton::clicked), this, [apply](bool) { apply(QStringLiteral(\"swarm\")); });\n  connect(deep, qOverload<bool>(&QPushButton::clicked), this, [apply](bool) { apply(QStringLiteral(\"deep-work\")); });\n  connect(seal, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {\n    QString error;\n    if (store_ == nullptr || !store_->sealVault(passphrase_->text(), QString(), &error)) {\n      note_->setText(error.isEmpty() ? QStringLiteral(\"vault failed\") : error);\n      return;\n    }\n    note_->setText(QStringLiteral(\"vault sealed\"));\n  });\n  connect(storeSecret, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {\n    QString error;\n    QString sealDigest;\n    if (store_ == nullptr || !store_->putSecret(label_->text(), secret_->text(), passphrase_->text(), &sealDigest, &error)) {\n      note_->setText(error);\n      return;\n    }\n    note_->setText(QStringLiteral(\"vault seal \") + sealDigest.left(12));\n    secret_->clear();\n  });\n  connect(onnx_, &QLineEdit::editingFinished, this, [this] {\n    if (store_ != nullptr) {\n      store_->setOnnxPath(onnx_->text());\n    }\n  });\n  Q_UNUSED(developer_);\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/brain/LocalEmbedder.h",
		body: "#pragma once\n\n#include <QString>\n#include <QVector>\n#include <QtGlobal>\n\nnamespace symphony {\n\ninline constexpr int kEmbedDim = 64;\n\n[[nodiscard]] quint32 fnv1a(const QByteArray& bytes);\n[[nodiscard]] QVector<double> embedText(const QString& text);\n[[nodiscard]] double cosine(const QVector<double>& left, const QVector<double>& right);\n[[nodiscard]] QString pulseLine(const QString& task);\n\ninline const char* kEmbedderId = \"local-hash-v1\";\ninline const char* kEmbedderNote =\n    \"Local hash embedder, 64 dimensions. An ONNX path can be stored. No ONNX runtime is linked, so that path is not loaded \"\n    \"and nothing leaves the machine.\";\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/brain/LocalEmbedder.cpp",
		body: "#include \"brain/LocalEmbedder.h\"\n\n#include <QtGlobal>\n\n#include <cmath>\n\nnamespace symphony {\nnamespace {\n\nconst char* kPatterns[] = {\n    \"Neural pulse: consider a lock-free single-producer queue.\",\n    \"Neural pulse: consider splitting the frame codec from the widget.\",\n    \"Neural pulse: consider a small explicit state machine.\",\n};\n\n}  // namespace\n\nquint32 fnv1a(const QByteArray& bytes) {\n  quint32 hash = 2166136261u;\n  for (const char byte : bytes) {\n    hash ^= static_cast<unsigned char>(byte);\n    hash *= 16777619u;\n  }\n  return hash;\n}\n\nQVector<double> embedText(const QString& text) {\n  QVector<double> vector(kEmbedDim, 0.0);\n  QString token;\n  int count = 0;\n  const auto flush = [&] {\n    if (token.isEmpty()) {\n      return;\n    }\n    const quint32 hash = fnv1a(token.toUtf8());\n    const int bucket = static_cast<int>(hash % static_cast<quint32>(kEmbedDim));\n    const double sign = (hash & 1u) == 0u ? 1.0 : -1.0;\n    vector[bucket] += sign;\n    token.clear();\n    ++count;\n  };\n  const QString lower = text.toLower();\n  for (const QChar ch : lower) {\n    const char latin = ch.toLatin1();\n    const bool word = (latin >= 'a' && latin <= 'z') || (latin >= '0' && latin <= '9') || latin == '_';\n    if (word) {\n      token.append(ch);\n    } else {\n      flush();\n    }\n  }\n  flush();\n  if (count == 0) {\n    const quint32 hash = fnv1a(QByteArrayLiteral(\"_\"));\n    vector[static_cast<int>(hash % static_cast<quint32>(kEmbedDim))] += (hash & 1u) == 0u ? 1.0 : -1.0;\n  }\n  double sum = 0.0;\n  for (const double value : vector) {\n    sum += value * value;\n  }\n  const double norm = std::sqrt(sum);\n  const double scale = norm > 0.0 ? norm : 1.0;\n  for (double& value : vector) {\n    value /= scale;\n  }\n  return vector;\n}\n\ndouble cosine(const QVector<double>& left, const QVector<double>& right) {\n  double dot = 0.0;\n  const int count = std::min(left.size(), right.size());\n  for (int index = 0; index < count; ++index) {\n    dot += left.at(index) * right.at(index);\n  }\n  return dot;\n}\n\nQString pulseLine(const QString& task) {\n  const quint32 hash = fnv1a(task.toLower().toUtf8());\n  return QString::fromUtf8(kPatterns[hash % 3u]);\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/brain/Cabla.h",
		body: "#pragma once\n\n#include <QString>\n#include <QStringList>\n\nnamespace symphony {\n\nstruct CablaView {\n  QString modeId;\n  bool signing = false;\n  bool selfCompiler = false;\n  bool inject = false;\n  bool design = false;\n  bool pulse = false;\n};\n\nstruct CablaDecision {\n  bool allowed = false;\n  QString reason;\n};\n\n[[nodiscard]] CablaDecision cablaAllow(const QString& actor, const CablaView& view, const QString& cap);\n[[nodiscard]] QString boundContext(const QStringList& parts, int limit = 12000);\n[[nodiscard]] QString mutationGate(const QString& action);\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/brain/Cabla.cpp",
		body: "#include \"brain/Cabla.h\"\n\nnamespace symphony {\n\nCablaDecision cablaAllow(const QString& actor, const CablaView& view, const QString& cap) {\n  CablaDecision decision;\n  if (cap == QStringLiteral(\"vault-reveal\")) {\n    decision.allowed = actor == QStringLiteral(\"operator\");\n    decision.reason = decision.allowed ? QStringLiteral(\"operator vault\") : QStringLiteral(\"agents cannot read the vault\");\n    return decision;\n  }\n  if (cap == QStringLiteral(\"debate\") || cap == QStringLiteral(\"trial\") || cap == QStringLiteral(\"land\")) {\n    decision.allowed = true;\n    decision.reason = QStringLiteral(\"open\");\n    return decision;\n  }\n  if (cap == QStringLiteral(\"sign\")) {\n    decision.allowed = view.signing;\n    decision.reason = view.signing ? QStringLiteral(\"signing on\") : QStringLiteral(\"signing is off in this mode\");\n    return decision;\n  }\n  if (cap == QStringLiteral(\"self-apply\")) {\n    decision.allowed = view.selfCompiler;\n    decision.reason = view.selfCompiler ? QStringLiteral(\"self on\") : QStringLiteral(\"self compiler is off in this mode\");\n    return decision;\n  }\n  if (cap == QStringLiteral(\"inject\")) {\n    decision.allowed = view.inject;\n    decision.reason = view.inject ? QStringLiteral(\"inject on\") : QStringLiteral(\"inject is off in this mode\");\n    return decision;\n  }\n  if (cap == QStringLiteral(\"brain-train\")) {\n    decision.allowed = view.modeId != QStringLiteral(\"beginner\");\n    decision.reason = decision.allowed ? QStringLiteral(\"train\") : QStringLiteral(\"brain train is off in this mode\");\n    return decision;\n  }\n  if (cap == QStringLiteral(\"brain-reset\")) {\n    decision.allowed = view.modeId == QStringLiteral(\"advanced\") || view.modeId == QStringLiteral(\"developer\");\n    decision.reason = decision.allowed ? QStringLiteral(\"reset\") : QStringLiteral(\"brain reset is off in this mode\");\n    return decision;\n  }\n  if (cap == QStringLiteral(\"design-generate\") || cap == QStringLiteral(\"design-apply\")) {\n    decision.allowed = view.design;\n    decision.reason = view.design ? QStringLiteral(\"design\") : QStringLiteral(\"design canvas is off in this mode\");\n    return decision;\n  }\n  if (cap == QStringLiteral(\"neural-pulse\")) {\n    decision.allowed = view.pulse;\n    decision.reason = view.pulse ? QStringLiteral(\"pulse\") : QStringLiteral(\"neural pulse is off in this mode\");\n    return decision;\n  }\n  if (cap == QStringLiteral(\"live-provider\")) {\n    decision.allowed = view.modeId == QStringLiteral(\"developer\");\n    decision.reason = decision.allowed ? QStringLiteral(\"live endpoints\") : QStringLiteral(\"live providers are off in this mode\");\n    return decision;\n  }\n  decision.reason = QStringLiteral(\"unknown capability\");\n  return decision;\n}\n\nQString boundContext(const QStringList& parts, int limit) {\n  QStringList kept;\n  int used = 0;\n  for (const QString& part : parts) {\n    const QString text = part.trimmed();\n    if (text.isEmpty()) {\n      continue;\n    }\n    const int room = limit - used;\n    if (room <= 0) {\n      break;\n    }\n    const QString slice = text.left(room);\n    kept.push_back(slice);\n    used += slice.size() + 2;\n  }\n  return kept.join(QStringLiteral(\"\\n\\n\"));\n}\n\nQString mutationGate(const QString& action) {\n  if (action == QStringLiteral(\"trial\")) {\n    return QStringLiteral(\"trial does not write the editor\");\n  }\n  if (action == QStringLiteral(\"self-apply\")) {\n    return QStringLiteral(\"self apply needs a matching digest and a human gate\");\n  }\n  return QStringLiteral(\"editor write needs an explicit accept\");\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/brain/CassBrain.h",
		body: "#pragma once\n\n#include <QString>\n#include <QStringList>\n#include <QVector>\n\nnamespace symphony {\n\nstruct BrainChunk {\n  QString id;\n  QString source;\n  QString text;\n  QVector<double> vector;\n};\n\nstruct RecallHit {\n  QString source;\n  QString text;\n  double score = 0.0;\n};\n\nstruct BrainWeights {\n  double temperatureBias = 0.0;\n  int converged = 0;\n  int rejected = 0;\n  int trialsPassed = 0;\n  int trialsFailed = 0;\n  int buildsOk = 0;\n  int buildsFailed = 0;\n};\n\nclass CassBrain {\n public:\n  [[nodiscard]] QString train(const QVector<QPair<QString, QString>>& pieces);\n  [[nodiscard]] QVector<RecallHit> recall(const QString& query, int limit = 3) const;\n  [[nodiscard]] QString reset();\n  [[nodiscard]] QString status() const;\n  [[nodiscard]] QStringList predict(const QString& problems, const QString& buffer, int line) const;\n  void note(const QString& event);\n  [[nodiscard]] double tunedTemperature(double base) const;\n  [[nodiscard]] int chunkCount() const;\n\n private:\n  QVector<BrainChunk> chunks_;\n  BrainWeights weights_;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/brain/CassBrain.cpp",
		body: "#include \"brain/CassBrain.h\"\n\n#include \"brain/LocalEmbedder.h\"\n\n#include <QPair>\n#include <QStringList>\n\n#include <algorithm>\n#include <cmath>\n\nnamespace symphony {\nnamespace {\n\nQString clip(const QString& text) {\n  const QString trimmed = text.simplified();\n  return trimmed.size() > 400 ? trimmed.left(400) : trimmed;\n}\n\n}  // namespace\n\nQString CassBrain::train(const QVector<QPair<QString, QString>>& pieces) {\n  int added = 0;\n  for (const auto& piece : pieces) {\n    const QString text = clip(piece.second);\n    if (text.size() < 8) {\n      continue;\n    }\n    BrainChunk chunk;\n    chunk.source = piece.first;\n    chunk.text = text;\n    chunk.id = piece.first + QStringLiteral(\":\") + text.left(24);\n    chunk.vector = embedText(text);\n    const auto found = std::find_if(chunks_.begin(), chunks_.end(), [&](const BrainChunk& item) { return item.id == chunk.id; });\n    if (found == chunks_.end()) {\n      chunks_.push_back(chunk);\n    } else {\n      *found = chunk;\n    }\n    ++added;\n  }\n  if (chunks_.size() > 48) {\n    chunks_ = chunks_.mid(chunks_.size() - 48);\n  }\n  return QStringLiteral(\"trained %1 chunk(s), %2 stored\").arg(QString::number(added), QString::number(chunks_.size()));\n}\n\nQVector<RecallHit> CassBrain::recall(const QString& query, int limit) const {\n  QVector<RecallHit> hits;\n  if (query.trimmed().isEmpty()) {\n    return hits;\n  }\n  const QVector<double> vector = embedText(query.trimmed());\n  for (const BrainChunk& chunk : chunks_) {\n    RecallHit hit;\n    hit.source = chunk.source;\n    hit.text = chunk.text;\n    hit.score = cosine(vector, chunk.vector);\n    if (hit.score > 0.05) {\n      hits.push_back(hit);\n    }\n  }\n  std::sort(hits.begin(), hits.end(), [](const RecallHit& left, const RecallHit& right) { return left.score > right.score; });\n  if (hits.size() > limit) {\n    hits.resize(limit);\n  }\n  return hits;\n}\n\nQString CassBrain::reset() {\n  chunks_.clear();\n  weights_ = {};\n  return QStringLiteral(\"brain reset\");\n}\n\nQString CassBrain::status() const {\n  return QStringLiteral(\"chunks %1  bias %2  converged %3  trials %4/%5  builds %6/%7\")\n      .arg(QString::number(chunks_.size()), QString::number(weights_.temperatureBias, 'f', 2),\n           QString::number(weights_.converged), QString::number(weights_.trialsPassed),\n           QString::number(weights_.trialsPassed + weights_.trialsFailed), QString::number(weights_.buildsOk),\n           QString::number(weights_.buildsOk + weights_.buildsFailed));\n}\n\nQStringList CassBrain::predict(const QString& problems, const QString& buffer, int line) const {\n  QStringList notes;\n  const QString folded = problems.toLower();\n  if (folded.contains(QStringLiteral(\"brace\")) || folded.contains(QStringLiteral(\"unclosed\")) || folded.contains(QLatin1Char('{'))) {\n    notes.push_back(QStringLiteral(\"Pin the problems list before the next round.\"));\n  }\n  if (buffer.contains(QStringLiteral(\"clamp_value\"))) {\n    notes.push_back(QStringLiteral(\"Warm clamp_value before debating bounds.\"));\n  } else if (line > 1 && !buffer.trimmed().isEmpty()) {\n    notes.push_back(QStringLiteral(\"Cursor is in the open buffer. Pin that tab.\"));\n  }\n  if (notes.size() > 3) {\n    notes = notes.mid(0, 3);\n  }\n  return notes;\n}\n\nvoid CassBrain::note(const QString& event) {\n  if (event == QStringLiteral(\"converged\")) {\n    ++weights_.converged;\n    weights_.temperatureBias -= 0.01;\n  } else if (event == QStringLiteral(\"rejected\")) {\n    ++weights_.rejected;\n    weights_.temperatureBias += 0.01;\n  } else if (event == QStringLiteral(\"trial-pass\")) {\n    ++weights_.trialsPassed;\n    weights_.temperatureBias += 0.01;\n  } else if (event == QStringLiteral(\"trial-fail\")) {\n    ++weights_.trialsFailed;\n    weights_.temperatureBias -= 0.02;\n  } else if (event == QStringLiteral(\"build-ok\")) {\n    ++weights_.buildsOk;\n    weights_.temperatureBias += 0.01;\n  } else if (event == QStringLiteral(\"build-fail\")) {\n    ++weights_.buildsFailed;\n    weights_.temperatureBias -= 0.02;\n  }\n  weights_.temperatureBias = std::clamp(std::round(weights_.temperatureBias * 100.0) / 100.0, -0.2, 0.2);\n}\n\ndouble CassBrain::tunedTemperature(double base) const {\n  const double next = std::round((base + weights_.temperatureBias) * 100.0) / 100.0;\n  return std::clamp(next, 0.05, 1.0);\n}\n\nint CassBrain::chunkCount() const { return chunks_.size(); }\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/brain/SettingsStore.h",
		body: "#pragma once\n\n#include <QString>\n#include <QVector>\n\nnamespace symphony {\n\nstruct VaultEntry {\n  QString id;\n  QString blob;\n  QString seal;\n};\n\nclass SettingsStore {\n public:\n  void setProfile(const QString& profile, bool applied);\n  [[nodiscard]] QString profile() const;\n  [[nodiscard]] bool profileApplied() const;\n  [[nodiscard]] int contextBudget() const;\n  [[nodiscard]] double profileBias() const;\n\n  void setOnnxPath(const QString& path);\n  [[nodiscard]] QString onnxPath() const;\n  [[nodiscard]] static QString embedderNote();\n\n  [[nodiscard]] bool sealVault(const QString& passphrase, const QString& passkey, QString* error);\n  [[nodiscard]] bool unlock(const QString& passphrase, const QString& passkey) const;\n  [[nodiscard]] bool putSecret(const QString& label, const QString& secret, const QString& passphrase, QString* sealOut, QString* error);\n  [[nodiscard]] QString reveal(const QString& label, const QString& passphrase, QString* error) const;\n  [[nodiscard]] bool hasVault() const;\n\n  [[nodiscard]] bool addProvider(const QString& name, const QString& baseUrl, int rate, const QString& profileName, bool live,\n                                 bool developer, QString* error);\n  [[nodiscard]] int providerCount() const;\n\n private:\n  QString profile_ = QStringLiteral(\"embedded-cpp\");\n  bool applied_ = false;\n  QString onnxPath_;\n  QString salt_;\n  QString check_;\n  QString passkeyDigest_;\n  QVector<VaultEntry> entries_;\n  int providers_ = 0;\n\n  [[nodiscard]] static QByteArray keystream(const QString& passphrase, const QString& salt, int index);\n  [[nodiscard]] static QString sealBytes(const QString& passphrase, const QString& salt, const QByteArray& plain, QByteArray* out);\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/brain/SettingsStore.cpp",
		body: "#include \"brain/SettingsStore.h\"\n\n#include \"brain/LocalEmbedder.h\"\n#include \"crypto/Sha256.h\"\n\nnamespace symphony {\n\nvoid SettingsStore::setProfile(const QString& profile, bool applied) {\n  profile_ = profile;\n  applied_ = applied;\n}\n\nQString SettingsStore::profile() const { return profile_; }\n\nbool SettingsStore::profileApplied() const { return applied_; }\n\nint SettingsStore::contextBudget() const {\n  if (!applied_) {\n    return 12000;\n  }\n  if (profile_ == QStringLiteral(\"deep-work\")) {\n    return 900;\n  }\n  if (profile_ == QStringLiteral(\"embedded-cpp\")) {\n    return 1200;\n  }\n  return 1800;\n}\n\ndouble SettingsStore::profileBias() const {\n  if (!applied_) {\n    return 0.0;\n  }\n  if (profile_ == QStringLiteral(\"embedded-cpp\")) {\n    return -0.05;\n  }\n  if (profile_ == QStringLiteral(\"deep-work\")) {\n    return -0.1;\n  }\n  return 0.0;\n}\n\nvoid SettingsStore::setOnnxPath(const QString& path) { onnxPath_ = path; }\n\nQString SettingsStore::onnxPath() const { return onnxPath_; }\n\nQString SettingsStore::embedderNote() { return QString::fromUtf8(kEmbedderNote); }\n\nQByteArray SettingsStore::keystream(const QString& passphrase, const QString& salt, int index) {\n  const QByteArray digest = Sha256::hash((passphrase + QLatin1Char(':') + salt + QLatin1Char(':') + QString::number(index)).toUtf8());\n  return digest;\n}\n\nQString SettingsStore::sealBytes(const QString& passphrase, const QString& salt, const QByteArray& plain, QByteArray* out) {\n  QByteArray sealed(plain.size(), '\\0');\n  for (int index = 0; index < plain.size(); index += 32) {\n    const QByteArray block = keystream(passphrase, salt, index / 32);\n    for (int offset = 0; offset < 32 && index + offset < plain.size(); ++offset) {\n      sealed[index + offset] = static_cast<char>(static_cast<unsigned char>(plain.at(index + offset)) ^\n                                                  static_cast<unsigned char>(block.at(offset)));\n    }\n  }\n  if (out != nullptr) {\n    *out = sealed;\n  }\n  return Sha256::hex(Sha256::hash(sealed));\n}\n\nbool SettingsStore::sealVault(const QString& passphrase, const QString& passkey, QString* error) {\n  if (passphrase.trimmed().size() < 4) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"passphrase needs 4 characters\");\n    }\n    return false;\n  }\n  salt_ = Sha256::hex(Sha256::hash((passphrase + QString::number(passphrase.size())).toUtf8())).left(32);\n  const QString material = passphrase + QLatin1Char(':') + salt_ + QLatin1Char(':') + passkey;\n  check_ = Sha256::hex(Sha256::hash(material.toUtf8()));\n  passkeyDigest_ = passkey.isEmpty() ? QString() : Sha256::hex(Sha256::hash(passkey.toUtf8()));\n  entries_.clear();\n  return true;\n}\n\nbool SettingsStore::unlock(const QString& passphrase, const QString& passkey) const {\n  if (salt_.isEmpty()) {\n    return false;\n  }\n  if (!passkeyDigest_.isEmpty() && Sha256::hex(Sha256::hash(passkey.toUtf8())) != passkeyDigest_) {\n    return false;\n  }\n  const QString material = passphrase + QLatin1Char(':') + salt_ + QLatin1Char(':') + passkey;\n  return Sha256::hex(Sha256::hash(material.toUtf8())) == check_;\n}\n\nbool SettingsStore::putSecret(const QString& label, const QString& secret, const QString& passphrase, QString* sealOut, QString* error) {\n  if (!unlock(passphrase, QString())) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"vault locked\");\n    }\n    return false;\n  }\n  QByteArray blob;\n  const QString seal = sealBytes(passphrase, salt_, secret.toUtf8(), &blob);\n  VaultEntry entry;\n  entry.id = label.trimmed();\n  entry.blob = QString::fromLatin1(blob.toHex());\n  entry.seal = seal;\n  for (int index = 0; index < entries_.size(); ++index) {\n    if (entries_.at(index).id == entry.id) {\n      entries_[index] = entry;\n      if (sealOut != nullptr) {\n        *sealOut = seal;\n      }\n      return true;\n    }\n  }\n  entries_.push_back(entry);\n  if (sealOut != nullptr) {\n    *sealOut = seal;\n  }\n  return true;\n}\n\nQString SettingsStore::reveal(const QString& label, const QString& passphrase, QString* error) const {\n  if (!unlock(passphrase, QString())) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"vault locked\");\n    }\n    return {};\n  }\n  for (const VaultEntry& entry : entries_) {\n    if (entry.id != label) {\n      continue;\n    }\n    const QByteArray blob = QByteArray::fromHex(entry.blob.toLatin1());\n    QByteArray plain(blob.size(), '\\0');\n    for (int index = 0; index < blob.size(); index += 32) {\n      const QByteArray block = keystream(passphrase, salt_, index / 32);\n      for (int offset = 0; offset < 32 && index + offset < blob.size(); ++offset) {\n        plain[index + offset] = static_cast<char>(static_cast<unsigned char>(blob.at(index + offset)) ^\n                                                   static_cast<unsigned char>(block.at(offset)));\n      }\n    }\n    return QString::fromUtf8(plain);\n  }\n  if (error != nullptr) {\n    *error = QStringLiteral(\"no such secret\");\n  }\n  return {};\n}\n\nbool SettingsStore::hasVault() const { return !salt_.isEmpty(); }\n\nbool SettingsStore::addProvider(const QString& name, const QString& baseUrl, int rate, const QString& profileName, bool live, bool developer,\n                                QString* error) {\n  Q_UNUSED(baseUrl);\n  Q_UNUSED(rate);\n  Q_UNUSED(profileName);\n  if (name.trimmed().isEmpty()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"provider name\");\n    }\n    return false;\n  }\n  if (live && !developer) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"live providers are off in this mode\");\n    }\n    return false;\n  }\n  ++providers_;\n  return true;\n}\n\nint SettingsStore::providerCount() const { return providers_; }\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/sim/GuestRun.h",
		body: "#pragma once\n\n#include <QString>\n#include <QStringList>\n#include <QVector>\n\nnamespace symphony {\n\nstruct GuestCase {\n  QString call;\n  QString actual;\n  QString expected;\n  bool pass = false;\n};\n\nstruct GuestReport {\n  QString environment;\n  QString fileName;\n  QString verdict;\n  QStringList lines;\n  QVector<GuestCase> cases;\n  int passed = 0;\n  int failed = 0;\n};\n\n[[nodiscard]] QStringList guestBootLines(const QString& environment, const QString& fileName);\n[[nodiscard]] GuestReport runGuest(const QString& environment, const QString& fileName, const QString& source);\n[[nodiscard]] QString invokeGuest(const QString& source, const QString& command);\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/sim/GuestRun.cpp",
		body: "#include \"sim/GuestRun.h\"\n\n#include <QRegularExpression>\n\nnamespace symphony {\nnamespace {\n\nQString bodyOf(const QString& source, const QString& name) {\n  const int start = source.indexOf(name + QStringLiteral(\"(\"));\n  if (start < 0) {\n    return {};\n  }\n  const int brace = source.indexOf(QLatin1Char('{'), start);\n  if (brace < 0) {\n    return {};\n  }\n  int depth = 0;\n  for (int index = brace; index < source.size(); ++index) {\n    const QChar character = source.at(index);\n    if (character == QLatin1Char('{')) {\n      ++depth;\n    } else if (character == QLatin1Char('}')) {\n      --depth;\n      if (depth == 0) {\n        return source.mid(brace, index - brace + 1);\n      }\n    }\n  }\n  return {};\n}\n\nint clampOf(const QString& body, int value, int low, int high) {\n  const bool swapped = body.contains(QStringLiteral(\"if (value < high) return high;\"));\n  const bool orders = body.contains(QStringLiteral(\"low > high\"));\n  if (orders && low > high) {\n    const int hold = low;\n    low = high;\n    high = hold;\n  }\n  if (swapped) {\n    if (value < high) {\n      return high;\n    }\n    if (value > low) {\n      return low;\n    }\n    return value;\n  }\n  if (value < low) {\n    return low;\n  }\n  if (value > high) {\n    return high;\n  }\n  return value;\n}\n\nQString sortOf(const QString& body, int a, int b, int c) {\n  const bool ignoresTail = body.contains(QStringLiteral(\"(void)c\"));\n  auto swap = [](int& left, int& right) {\n    if (left > right) {\n      const int hold = left;\n      left = right;\n      right = hold;\n    }\n  };\n  swap(a, b);\n  if (!ignoresTail) {\n    swap(b, c);\n    swap(a, b);\n  }\n  return QStringLiteral(\"%1 %2 %3\").arg(a).arg(b).arg(c);\n}\n\nQString parseOf(const QString& body, const QString& text) {\n  if (body.contains(QStringLiteral(\"return text != nullptr\"))) {\n    return QStringLiteral(\"true out=0\");\n  }\n  static const QRegularExpression digits(QStringLiteral(\"^\\\\d+$\"));\n  if (!digits.match(text).hasMatch()) {\n    return QStringLiteral(\"false\");\n  }\n  return QStringLiteral(\"true out=%1\").arg(text.toInt());\n}\n\nQString applyOf(const QString& body, int value) {\n  const bool identity = body.contains(QStringLiteral(\"return value;\")) && !body.contains(QStringLiteral(\"value < 0\")) &&\n                        !body.contains(QStringLiteral(\"T{}\"));\n  if (identity) {\n    return QString::number(value);\n  }\n  if (value < 0) {\n    return QStringLiteral(\"0\");\n  }\n  return QString::number(value);\n}\n\nvoid addCase(QVector<GuestCase>& cases, const QString& call, const QString& actual, const QString& expected) {\n  GuestCase item;\n  item.call = call;\n  item.actual = actual;\n  item.expected = expected;\n  item.pass = actual == expected;\n  cases.push_back(item);\n}\n\nQVector<GuestCase> collect(const QString& source) {\n  QVector<GuestCase> cases;\n  const QString clamp = bodyOf(source, QStringLiteral(\"clamp_value\"));\n  if (!clamp.isEmpty()) {\n    const int trials[4][4] = {{5, 0, 10, 5}, {-3, 0, 10, 0}, {40, 0, 10, 10}, {1, 9, 4, 4}};\n    for (const auto& trial : trials) {\n      addCase(cases, QStringLiteral(\"clamp_value(%1, %2, %3)\").arg(trial[0]).arg(trial[1]).arg(trial[2]),\n              QString::number(clampOf(clamp, trial[0], trial[1], trial[2])), QString::number(trial[3]));\n    }\n  }\n  const QString sort = bodyOf(source, QStringLiteral(\"sort_three\"));\n  if (!sort.isEmpty()) {\n    addCase(cases, QStringLiteral(\"sort_three(3, 1, 2)\"), sortOf(sort, 3, 1, 2), QStringLiteral(\"1 2 3\"));\n  }\n  const QString parse = bodyOf(source, QStringLiteral(\"parse_token\"));\n  if (!parse.isEmpty()) {\n    addCase(cases, QStringLiteral(\"parse_token(\\\"42\\\")\"), parseOf(parse, QStringLiteral(\"42\")), QStringLiteral(\"true out=42\"));\n    addCase(cases, QStringLiteral(\"parse_token(\\\"\\\")\"), parseOf(parse, QString()), QStringLiteral(\"false\"));\n  }\n  const QString apply = bodyOf(source, QStringLiteral(\"apply_task\"));\n  if (!apply.isEmpty()) {\n    addCase(cases, QStringLiteral(\"apply_task(-4)\"), applyOf(apply, -4), QStringLiteral(\"0\"));\n    addCase(cases, QStringLiteral(\"apply_task(6)\"), applyOf(apply, 6), QStringLiteral(\"6\"));\n  }\n  if (cases.isEmpty()) {\n    const QString mainBody = bodyOf(source, QStringLiteral(\"main\"));\n    if (!mainBody.isEmpty()) {\n      const QRegularExpression returned(QStringLiteral(\"return\\\\s+(-?\\\\d+)\\\\s*;\"));\n      const QRegularExpressionMatch matched = returned.match(mainBody);\n      const QString actual = matched.hasMatch() ? matched.captured(1) : QStringLiteral(\"0\");\n      addCase(cases, QStringLiteral(\"main()\"), actual, QStringLiteral(\"0\"));\n    }\n  }\n  return cases;\n}\n\n}  // namespace\n\nQStringList guestBootLines(const QString& environment, const QString& fileName) {\n  if (environment == QStringLiteral(\"harbor\")) {\n    return {QStringLiteral(\"Harbor desktop\"), QStringLiteral(\"session symphony\"), QStringLiteral(\"window: \") + fileName};\n  }\n  if (environment == QStringLiteral(\"deck\")) {\n    return {QStringLiteral(\"Deck\"), QStringLiteral(\"battery 100%\"), QStringLiteral(\"launch \") + fileName};\n  }\n  if (environment == QStringLiteral(\"cass-os\")) {\n    return {QStringLiteral(\"Cass Brain Neural OS\"), QStringLiteral(\"kernel local\"),\n            QStringLiteral(\"cass$ exec ./\") + fileName};\n  }\n  return {QStringLiteral(\"Null Linux 6.12 (tty1)\"), QStringLiteral(\"login: symphony\"),\n          QStringLiteral(\"exec ./\") + fileName};\n}\n\nGuestReport runGuest(const QString& environment, const QString& fileName, const QString& source) {\n  GuestReport report;\n  report.environment = environment;\n  report.fileName = fileName;\n  report.lines = guestBootLines(environment, fileName);\n  report.cases = collect(source);\n  if (report.cases.isEmpty()) {\n    report.lines.push_back(QStringLiteral(\"guest: %1 is not an executable image\").arg(fileName));\n    report.lines.push_back(QStringLiteral(\"guest: no recognized entry point\"));\n    report.lines.push_back(QStringLiteral(\"exit 1\"));\n    report.verdict = QStringLiteral(\"no-entry\");\n    return report;\n  }\n  for (const GuestCase& item : report.cases) {\n    if (item.pass) {\n      ++report.passed;\n      report.lines.push_back(QStringLiteral(\"pass %1 = %2\").arg(item.call, item.actual));\n    } else {\n      ++report.failed;\n      report.lines.push_back(QStringLiteral(\"fail %1 = %2, expected %3\").arg(item.call, item.actual, item.expected));\n    }\n  }\n  report.lines.push_back(report.failed == 0 ? QStringLiteral(\"exit 0  %1 passed\").arg(report.passed)\n                                             : QStringLiteral(\"exit 1  %1 passed, %2 failed\").arg(report.passed).arg(report.failed));\n  report.verdict = report.failed == 0 ? QStringLiteral(\"passed\") : QStringLiteral(\"failed\");\n  return report;\n}\n\nQString invokeGuest(const QString& source, const QString& command) {\n  const QString trimmed = command.trimmed();\n  if (trimmed.isEmpty()) {\n    return QStringLiteral(\"guest: empty command\");\n  }\n  const QStringList parts = trimmed.split(QRegularExpression(QStringLiteral(\"\\\\s+\")), Qt::SkipEmptyParts);\n  const QString name = parts.first();\n  const QString body = bodyOf(source, name);\n  if (body.isEmpty()) {\n    return QStringLiteral(\"guest: %1 is not in this image\").arg(name);\n  }\n  const QStringList args = parts.mid(1);\n  auto number = [](const QString& text, bool* ok) { return text.toInt(ok); };\n  if (name == QStringLiteral(\"clamp_value\") && args.size() == 3) {\n    bool okA = false;\n    bool okB = false;\n    bool okC = false;\n    const int value = number(args.at(0), &okA);\n    const int low = number(args.at(1), &okB);\n    const int high = number(args.at(2), &okC);\n    if (!okA || !okB || !okC) {\n      return QStringLiteral(\"guest: clamp_value wants three ints\");\n    }\n    return QString::number(clampOf(body, value, low, high));\n  }\n  if (name == QStringLiteral(\"sort_three\") && args.size() == 3) {\n    bool okA = false;\n    bool okB = false;\n    bool okC = false;\n    const int a = number(args.at(0), &okA);\n    const int b = number(args.at(1), &okB);\n    const int c = number(args.at(2), &okC);\n    if (!okA || !okB || !okC) {\n      return QStringLiteral(\"guest: sort_three wants three ints\");\n    }\n    return sortOf(body, a, b, c);\n  }\n  if (name == QStringLiteral(\"parse_token\")) {\n    return parseOf(body, args.isEmpty() ? QString() : args.first());\n  }\n  if (name == QStringLiteral(\"apply_task\") && args.size() == 1) {\n    bool ok = false;\n    const int value = number(args.first(), &ok);\n    if (!ok) {\n      return QStringLiteral(\"guest: apply_task wants an int\");\n    }\n    return applyOf(body, value);\n  }\n  if (name == QStringLiteral(\"main\")) {\n    const QRegularExpression returned(QStringLiteral(\"return\\\\s+(-?\\\\d+)\\\\s*;\"));\n    const QRegularExpressionMatch matched = returned.match(body);\n    return matched.hasMatch() ? matched.captured(1) : QStringLiteral(\"0\");\n  }\n  return QStringLiteral(\"guest: %1 has no guest binding\").arg(name);\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/editor/CodeEditor.h",
		body: "#pragma once\n\n#include <QPlainTextEdit>\n#include <QSet>\n#include <QString>\n#include <QSyntaxHighlighter>\n#include <QTextCharFormat>\n\nclass QPaintEvent;\nclass QResizeEvent;\n\nnamespace symphony {\n\n[[nodiscard]] QString languageForPath(const QString& path);\n\nclass SyntaxHighlighter final : public QSyntaxHighlighter {\n  Q_OBJECT\n\n public:\n  explicit SyntaxHighlighter(QTextDocument* document);\n\n  void setLanguage(const QString& language);\n  [[nodiscard]] QString language() const;\n\n protected:\n  void highlightBlock(const QString& text) override;\n\n private:\n  void buildFormats();\n  [[nodiscard]] int scanString(const QString& text, int start) const;\n  [[nodiscard]] bool supportsBlockComment() const;\n\n  QString language_;\n  QSet<QString> keywords_;\n  QSet<QString> types_;\n  QTextCharFormat keywordFormat_;\n  QTextCharFormat typeFormat_;\n  QTextCharFormat stringFormat_;\n  QTextCharFormat commentFormat_;\n  QTextCharFormat numberFormat_;\n  QTextCharFormat preprocFormat_;\n};\n\nclass CodeEditor final : public QPlainTextEdit {\n  Q_OBJECT\n\n public:\n  explicit CodeEditor(QWidget* parent = nullptr);\n\n  void setLanguage(const QString& language);\n  [[nodiscard]] QString language() const;\n  void setDocumentText(const QString& text);\n  void setFilePath(const QString& path);\n  [[nodiscard]] QString filePath() const;\n  void setTitle(const QString& title);\n  [[nodiscard]] QString title() const;\n  [[nodiscard]] bool isDirty() const;\n  void markClean();\n  void goTo(int line, int column);\n  [[nodiscard]] int currentLine() const;\n  [[nodiscard]] int currentColumn() const;\n  [[nodiscard]] int lineNumberAreaWidth() const;\n  void paintLineNumbers(QPaintEvent* event);\n\n signals:\n  void dirtyChanged(bool dirty);\n  void cursorMoved(int line, int column);\n\n protected:\n  void resizeEvent(QResizeEvent* event) override;\n\n private:\n  void updateLineNumberWidth();\n  void updateLineNumberArea(const QRect& rect, int dy);\n\n  SyntaxHighlighter* highlighter_ = nullptr;\n  QWidget* lineNumberArea_ = nullptr;\n  QString path_;\n  QString title_;\n  QString language_;\n  bool loading_ = false;\n  bool dirty_ = false;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/editor/CodeEditor.cpp",
		body: "#include \"editor/CodeEditor.h\"\n\n#include \"theme/ThemeEngine.h\"\n\n#include <QFont>\n#include <QPainter>\n#include <QPaintEvent>\n#include <QResizeEvent>\n#include <QTextBlock>\n\n#include <initializer_list>\n\nnamespace symphony {\nnamespace {\n\nclass LineNumberArea final : public QWidget {\n public:\n  explicit LineNumberArea(CodeEditor* editor) : QWidget(editor), editor_(editor) {}\n\n  [[nodiscard]] QSize sizeHint() const override { return {editor_->lineNumberAreaWidth(), 0}; }\n\n protected:\n  void paintEvent(QPaintEvent* event) override { editor_->paintLineNumbers(event); }\n\n private:\n  CodeEditor* editor_ = nullptr;\n};\n\nQSet<QString> wordSet(std::initializer_list<const char*> words) {\n  QSet<QString> set;\n  for (const char* word : words) {\n    set.insert(QString::fromLatin1(word));\n  }\n  return set;\n}\n\nconst QSet<QString>& cppKeywords() {\n  static const QSet<QString> words = wordSet(\n      {\"alignas\",    \"alignof\",   \"and\",       \"and_eq\",    \"asm\",       \"auto\",      \"bitand\",    \"bitor\",\n       \"break\",      \"case\",      \"catch\",     \"class\",     \"compl\",     \"concept\",   \"const\",     \"consteval\",\n       \"constexpr\",  \"constinit\", \"const_cast\",\"continue\",  \"co_await\",  \"co_return\", \"co_yield\",  \"decltype\",\n       \"default\",    \"delete\",    \"do\",        \"dynamic_cast\",\"else\",    \"enum\",      \"explicit\",  \"export\",\n       \"extern\",     \"false\",     \"for\",       \"friend\",    \"goto\",      \"if\",        \"inline\",    \"mutable\",\n       \"namespace\",  \"new\",       \"noexcept\",  \"not\",       \"not_eq\",    \"nullptr\",   \"operator\",  \"or\",\n       \"or_eq\",      \"private\",   \"protected\", \"public\",    \"reflexpr\",  \"register\",  \"reinterpret_cast\",\n       \"requires\",   \"return\",    \"sizeof\",    \"static\",    \"static_assert\",\"static_cast\",\"struct\",\"switch\",\n       \"template\",   \"this\",      \"thread_local\",\"throw\",   \"true\",      \"try\",       \"typedef\",   \"typeid\",\n       \"typename\",   \"union\",     \"using\",     \"virtual\",   \"volatile\",  \"while\",     \"xor\",       \"xor_eq\",\n       \"override\",   \"final\"});\n  return words;\n}\n\nconst QSet<QString>& cppTypes() {\n  static const QSet<QString> words =\n      wordSet({\"bool\", \"char\", \"char8_t\", \"char16_t\", \"char32_t\", \"double\", \"float\", \"int\", \"long\", \"short\",\n               \"signed\", \"unsigned\", \"void\", \"wchar_t\", \"size_t\", \"int32_t\", \"int64_t\", \"uint32_t\", \"uint64_t\",\n               \"QString\", \"QWidget\"});\n  return words;\n}\n\nconst QSet<QString>& cmakeKeywords() {\n  static const QSet<QString> words = wordSet(\n      {\"cmake_minimum_required\", \"project\", \"set\", \"if\", \"else\", \"elseif\", \"endif\", \"foreach\", \"endforeach\",\n       \"while\", \"endwhile\", \"function\", \"endfunction\", \"macro\", \"endmacro\", \"option\", \"find_package\",\n       \"add_compile_options\", \"add_compile_definitions\", \"target_link_libraries\", \"target_include_directories\",\n       \"target_compile_definitions\", \"add_custom_command\", \"install\", \"include\", \"message\", \"return\",\n       \"qt_add_executable\", \"qt_standard_project_setup\", \"check_ipo_supported\"});\n  return words;\n}\n\nconst QSet<QString>& jsKeywords() {\n  static const QSet<QString> words =\n      wordSet({\"break\", \"case\", \"catch\", \"class\", \"const\", \"continue\", \"debugger\", \"default\", \"delete\", \"do\",\n               \"else\", \"export\", \"extends\", \"false\", \"finally\", \"for\", \"function\", \"if\", \"import\", \"in\",\n               \"instanceof\", \"let\", \"new\", \"null\", \"return\", \"static\", \"super\", \"switch\", \"this\", \"throw\",\n               \"true\", \"try\", \"typeof\", \"undefined\", \"var\", \"void\", \"while\", \"yield\", \"of\", \"async\", \"await\"});\n  return words;\n}\n\n}  // namespace\n\nQString languageForPath(const QString& path) {\n  const QString lower = path.toLower();\n  if (lower.endsWith(QStringLiteral(\".cpp\")) || lower.endsWith(QStringLiteral(\".cc\")) ||\n      lower.endsWith(QStringLiteral(\".cxx\")) || lower.endsWith(QStringLiteral(\".c\")) ||\n      lower.endsWith(QStringLiteral(\".h\")) || lower.endsWith(QStringLiteral(\".hpp\")) ||\n      lower.endsWith(QStringLiteral(\".hh\"))) {\n    return QStringLiteral(\"cpp\");\n  }\n  if (lower.endsWith(QStringLiteral(\".cmake\")) || lower.endsWith(QStringLiteral(\"cmakelists.txt\"))) {\n    return QStringLiteral(\"cmake\");\n  }\n  if (lower.endsWith(QStringLiteral(\".json\"))) {\n    return QStringLiteral(\"json\");\n  }\n  if (lower.endsWith(QStringLiteral(\".js\")) || lower.endsWith(QStringLiteral(\".mjs\"))) {\n    return QStringLiteral(\"javascript\");\n  }\n  return QStringLiteral(\"text\");\n}\n\nSyntaxHighlighter::SyntaxHighlighter(QTextDocument* document) : QSyntaxHighlighter(document) {\n  buildFormats();\n  connect(&ThemeEngine::instance(), &ThemeEngine::themeChanged, this, [this] {\n    buildFormats();\n    rehighlight();\n  });\n}\n\nvoid SyntaxHighlighter::setLanguage(const QString& language) {\n  language_ = language;\n  keywords_.clear();\n  types_.clear();\n  if (language_ == QStringLiteral(\"cpp\")) {\n    keywords_ = cppKeywords();\n    types_ = cppTypes();\n  } else if (language_ == QStringLiteral(\"cmake\")) {\n    keywords_ = cmakeKeywords();\n  } else if (language_ == QStringLiteral(\"javascript\")) {\n    keywords_ = jsKeywords();\n  } else if (language_ == QStringLiteral(\"json\")) {\n    keywords_ = wordSet({\"true\", \"false\", \"null\"});\n  }\n  rehighlight();\n}\n\nQString SyntaxHighlighter::language() const {\n  return language_;\n}\n\nvoid SyntaxHighlighter::buildFormats() {\n  const ThemeEngine& theme = ThemeEngine::instance();\n  keywordFormat_.setForeground(theme.color(QStringLiteral(\"accent\")));\n  keywordFormat_.setFontWeight(QFont::DemiBold);\n  typeFormat_.setForeground(theme.color(QStringLiteral(\"accentAlt\")));\n  stringFormat_.setForeground(theme.color(QStringLiteral(\"ok\")));\n  commentFormat_.setForeground(theme.color(QStringLiteral(\"subtle\")));\n  commentFormat_.setFontItalic(true);\n  numberFormat_.setForeground(theme.color(QStringLiteral(\"warn\")));\n  preprocFormat_.setForeground(theme.color(QStringLiteral(\"accentAlt\")));\n}\n\nint SyntaxHighlighter::scanString(const QString& text, int start) const {\n  const QChar quote = text.at(start);\n  int index = start + 1;\n  while (index < text.size()) {\n    if (text.at(index) == QLatin1Char('\\\\')) {\n      index += 2;\n      continue;\n    }\n    if (text.at(index) == quote) {\n      return index + 1;\n    }\n    ++index;\n  }\n  return text.size();\n}\n\nbool SyntaxHighlighter::supportsBlockComment() const {\n  return language_ == QStringLiteral(\"cpp\") || language_ == QStringLiteral(\"javascript\");\n}\n\nvoid SyntaxHighlighter::highlightBlock(const QString& text) {\n  if (language_.isEmpty() || language_ == QStringLiteral(\"text\")) {\n    setCurrentBlockState(0);\n    return;\n  }\n  int index = 0;\n  if (previousBlockState() == 1 && supportsBlockComment()) {\n    const int end = text.indexOf(QStringLiteral(\"*/\"));\n    if (end < 0) {\n      setFormat(0, text.size(), commentFormat_);\n      setCurrentBlockState(1);\n      return;\n    }\n    setFormat(0, end + 2, commentFormat_);\n    index = end + 2;\n  }\n  setCurrentBlockState(0);\n  while (index < text.size()) {\n    const QChar ch = text.at(index);\n    const bool lineComment = (language_ == QStringLiteral(\"cmake\") && ch == QLatin1Char('#')) ||\n                             ((language_ == QStringLiteral(\"cpp\") || language_ == QStringLiteral(\"javascript\")) &&\n                              text.mid(index, 2) == QStringLiteral(\"//\"));\n    if (lineComment) {\n      setFormat(index, text.size() - index, commentFormat_);\n      return;\n    }\n    if (supportsBlockComment() && text.mid(index, 2) == QStringLiteral(\"/*\")) {\n      const int end = text.indexOf(QStringLiteral(\"*/\"), index + 2);\n      if (end < 0) {\n        setFormat(index, text.size() - index, commentFormat_);\n        setCurrentBlockState(1);\n        return;\n      }\n      setFormat(index, end + 2 - index, commentFormat_);\n      index = end + 2;\n      continue;\n    }\n    if (ch == QLatin1Char('\"') || (ch == QLatin1Char('\\'') && language_ != QStringLiteral(\"json\") &&\n                                   language_ != QStringLiteral(\"cmake\"))) {\n      const int end = scanString(text, index);\n      int look = end;\n      while (look < text.size() && text.at(look).isSpace()) {\n        ++look;\n      }\n      const bool key = language_ == QStringLiteral(\"json\") && look < text.size() && text.at(look) == QLatin1Char(':');\n      setFormat(index, end - index, key ? keywordFormat_ : stringFormat_);\n      index = end;\n      continue;\n    }\n    if (language_ == QStringLiteral(\"cpp\") && ch == QLatin1Char('#')) {\n      int end = index + 1;\n      while (end < text.size() && (text.at(end).isLetter() || text.at(end) == QLatin1Char('_'))) {\n        ++end;\n      }\n      setFormat(index, end - index, preprocFormat_);\n      index = end;\n      continue;\n    }\n    if (ch.isDigit()) {\n      int end = index + 1;\n      while (end < text.size() && (text.at(end).isDigit() || text.at(end) == QLatin1Char('x') ||\n                                   text.at(end) == QLatin1Char('X') || text.at(end) == QLatin1Char('.'))) {\n        ++end;\n      }\n      setFormat(index, end - index, numberFormat_);\n      index = end;\n      continue;\n    }\n    if (ch.isLetter() || ch == QLatin1Char('_')) {\n      int end = index + 1;\n      while (end < text.size() && (text.at(end).isLetterOrNumber() || text.at(end) == QLatin1Char('_'))) {\n        ++end;\n      }\n      const QString word = text.mid(index, end - index);\n      if (keywords_.contains(word)) {\n        setFormat(index, end - index, keywordFormat_);\n      } else if (types_.contains(word)) {\n        setFormat(index, end - index, typeFormat_);\n      }\n      index = end;\n      continue;\n    }\n    ++index;\n  }\n}\n\nCodeEditor::CodeEditor(QWidget* parent) : QPlainTextEdit(parent) {\n  setFrameShape(QFrame::NoFrame);\n  setLineWrapMode(QPlainTextEdit::NoWrap);\n  setFont(ThemeEngine::instance().monoFont(13));\n  setTabStopDistance(fontMetrics().horizontalAdvance(QStringLiteral(\"  \")));\n  highlighter_ = new SyntaxHighlighter(document());\n  lineNumberArea_ = new LineNumberArea(this);\n  connect(this, &CodeEditor::blockCountChanged, this, [this](int) { updateLineNumberWidth(); });\n  connect(this, &CodeEditor::updateRequest, this, &CodeEditor::updateLineNumberArea);\n  connect(this, &CodeEditor::cursorPositionChanged, this, [this] {\n    emit cursorMoved(currentLine(), currentColumn());\n  });\n  connect(document(), &QTextDocument::modificationChanged, this, [this](bool modified) {\n    if (loading_) {\n      return;\n    }\n    dirty_ = modified;\n    emit dirtyChanged(dirty_);\n  });\n  updateLineNumberWidth();\n}\n\nvoid CodeEditor::setLanguage(const QString& language) {\n  language_ = language;\n  highlighter_->setLanguage(language);\n}\n\nQString CodeEditor::language() const {\n  return language_;\n}\n\nvoid CodeEditor::setDocumentText(const QString& text) {\n  loading_ = true;\n  setPlainText(text);\n  document()->setModified(false);\n  dirty_ = false;\n  loading_ = false;\n  emit dirtyChanged(false);\n}\n\nvoid CodeEditor::setFilePath(const QString& path) {\n  path_ = path;\n}\n\nQString CodeEditor::filePath() const {\n  return path_;\n}\n\nvoid CodeEditor::setTitle(const QString& title) {\n  title_ = title;\n}\n\nQString CodeEditor::title() const {\n  return title_.isEmpty() ? QStringLiteral(\"untitled\") : title_;\n}\n\nbool CodeEditor::isDirty() const {\n  return dirty_;\n}\n\nvoid CodeEditor::markClean() {\n  loading_ = true;\n  document()->setModified(false);\n  dirty_ = false;\n  loading_ = false;\n  emit dirtyChanged(false);\n}\n\nvoid CodeEditor::goTo(int line, int column) {\n  QTextBlock block = document()->findBlockByNumber(qMax(0, line - 1));\n  if (!block.isValid()) {\n    block = document()->lastBlock();\n  }\n  QTextCursor cursor(block);\n  cursor.movePosition(QTextCursor::Right, QTextCursor::MoveAnchor, qMax(0, column - 1));\n  setTextCursor(cursor);\n  ensureCursorVisible();\n}\n\nint CodeEditor::currentLine() const {\n  return textCursor().blockNumber() + 1;\n}\n\nint CodeEditor::currentColumn() const {\n  return textCursor().positionInBlock() + 1;\n}\n\nint CodeEditor::lineNumberAreaWidth() const {\n  int digits = 1;\n  int max = qMax(1, blockCount());\n  while (max >= 10) {\n    max /= 10;\n    ++digits;\n  }\n  digits = qMax(3, digits);\n  return 12 + fontMetrics().horizontalAdvance(QLatin1Char('9')) * digits;\n}\n\nvoid CodeEditor::paintLineNumbers(QPaintEvent* event) {\n  QPainter painter(lineNumberArea_);\n  painter.fillRect(event->rect(), ThemeEngine::instance().color(QStringLiteral(\"bg1\")));\n  QTextBlock block = firstVisibleBlock();\n  int number = block.blockNumber();\n  int top = qRound(blockBoundingGeometry(block).translated(contentOffset()).top());\n  int bottom = top + qRound(blockBoundingRect(block).height());\n  const QColor muted = ThemeEngine::instance().color(QStringLiteral(\"subtle\"));\n  const QColor accent = ThemeEngine::instance().color(QStringLiteral(\"accent\"));\n  painter.setFont(font());\n  while (block.isValid() && top <= event->rect().bottom()) {\n    if (block.isVisible() && bottom >= event->rect().top()) {\n      painter.setPen(number == textCursor().blockNumber() ? accent : muted);\n      painter.drawText(0, top, lineNumberArea_->width() - 8, fontMetrics().height(), Qt::AlignRight,\n                       QString::number(number + 1));\n    }\n    block = block.next();\n    top = bottom;\n    bottom = top + qRound(blockBoundingRect(block).height());\n    ++number;\n  }\n}\n\nvoid CodeEditor::resizeEvent(QResizeEvent* event) {\n  QPlainTextEdit::resizeEvent(event);\n  const QRect contents = contentsRect();\n  lineNumberArea_->setGeometry(QRect(contents.left(), contents.top(), lineNumberAreaWidth(), contents.height()));\n}\n\nvoid CodeEditor::updateLineNumberWidth() {\n  setViewportMargins(lineNumberAreaWidth(), 0, 0, 0);\n}\n\nvoid CodeEditor::updateLineNumberArea(const QRect& rect, int dy) {\n  if (dy != 0) {\n    lineNumberArea_->scroll(0, dy);\n  } else {\n    lineNumberArea_->update(0, rect.y(), lineNumberArea_->width(), rect.height());\n  }\n  if (rect.contains(viewport()->rect())) {\n    updateLineNumberWidth();\n  }\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/editor/EditorTabs.h",
		body: "#pragma once\n\n#include \"editor/CodeEditor.h\"\n\n#include <QWidget>\n\nclass QLabel;\nclass QTabWidget;\n\nnamespace symphony {\n\nclass EditorTabs final : public QWidget {\n  Q_OBJECT\n\n public:\n  explicit EditorTabs(QWidget* parent = nullptr);\n\n  CodeEditor* openBuffer(const QString& title, const QString& text, const QString& language, const QString& path);\n  CodeEditor* openPath(const QString& path, QString* error);\n  CodeEditor* landCode(const QString& code, const QString& language);\n  [[nodiscard]] CodeEditor* currentEditor() const;\n  [[nodiscard]] QString currentText() const;\n  [[nodiscard]] int count() const;\n  void closeIndex(int index);\n  bool goToCurrent(int line, int column);\n\n signals:\n  void editorActivated(CodeEditor* editor);\n  void cursorMoved(int line, int column);\n  void bufferChanged();\n\n private:\n  void refreshTitle(CodeEditor* editor);\n  void syncEmpty();\n  [[nodiscard]] CodeEditor* editorAt(int index) const;\n  [[nodiscard]] int indexOfPath(const QString& path) const;\n  [[nodiscard]] CodeEditor* landedEditor() const;\n  [[nodiscard]] static QString landedTitle(const QString& language);\n\n  QTabWidget* tabs_ = nullptr;\n  QLabel* empty_ = nullptr;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/editor/EditorTabs.cpp",
		body: "#include \"editor/EditorTabs.h\"\n\n#include <QFile>\n#include <QFileInfo>\n#include <QLabel>\n#include <QTabWidget>\n#include <QVBoxLayout>\n\nnamespace symphony {\n\nEditorTabs::EditorTabs(QWidget* parent) : QWidget(parent) {\n  auto* layout = new QVBoxLayout(this);\n  layout->setContentsMargins(0, 0, 0, 0);\n  layout->setSpacing(0);\n  tabs_ = new QTabWidget(this);\n  tabs_->setObjectName(QStringLiteral(\"editorTabs\"));\n  tabs_->setDocumentMode(true);\n  tabs_->setTabsClosable(true);\n  tabs_->setMovable(true);\n  tabs_->setElideMode(Qt::ElideRight);\n  empty_ = new QLabel(QStringLiteral(\"No editor\"), this);\n  empty_->setAlignment(Qt::AlignCenter);\n  empty_->setProperty(\"symphonyRole\", QStringLiteral(\"subtle\"));\n  layout->addWidget(tabs_);\n  layout->addWidget(empty_);\n  connect(tabs_, &QTabWidget::tabCloseRequested, this, &EditorTabs::closeIndex);\n  connect(tabs_, &QTabWidget::currentChanged, this, [this](int index) {\n    syncEmpty();\n    CodeEditor* editor = editorAt(index);\n    emit editorActivated(editor);\n    if (editor != nullptr) {\n      emit cursorMoved(editor->currentLine(), editor->currentColumn());\n    }\n    emit bufferChanged();\n  });\n  syncEmpty();\n}\n\nCodeEditor* EditorTabs::openBuffer(const QString& title, const QString& text, const QString& language,\n                                   const QString& path) {\n  if (!path.isEmpty()) {\n    const int existing = indexOfPath(path);\n    if (existing >= 0) {\n      tabs_->setCurrentIndex(existing);\n      return editorAt(existing);\n    }\n  }\n  auto* editor = new CodeEditor(tabs_);\n  editor->setTitle(title);\n  editor->setFilePath(path);\n  editor->setLanguage(language);\n  editor->setDocumentText(text);\n  const int index = tabs_->addTab(editor, title);\n  tabs_->setCurrentIndex(index);\n  refreshTitle(editor);\n  connect(editor, &CodeEditor::dirtyChanged, this, [this, editor](bool) { refreshTitle(editor); });\n  connect(editor, &CodeEditor::cursorMoved, this, [this, editor](int line, int column) {\n    if (editor == currentEditor()) {\n      emit cursorMoved(line, column);\n    }\n  });\n  connect(editor, &QPlainTextEdit::textChanged, this, [this] { emit bufferChanged(); });\n  syncEmpty();\n  emit editorActivated(editor);\n  emit bufferChanged();\n  return editor;\n}\n\nCodeEditor* EditorTabs::openPath(const QString& path, QString* error) {\n  QFile file(path);\n  if (!file.open(QIODevice::ReadOnly)) {\n    if (error != nullptr) {\n      *error = file.errorString();\n    }\n    return nullptr;\n  }\n  const QString text = QString::fromUtf8(file.readAll());\n  const QFileInfo info(path);\n  return openBuffer(info.fileName(), text, languageForPath(path), info.absoluteFilePath());\n}\n\nCodeEditor* EditorTabs::landCode(const QString& code, const QString& language) {\n  const QString title = landedTitle(language);\n  if (CodeEditor* existing = landedEditor()) {\n    existing->setTitle(title);\n    existing->setLanguage(language.isEmpty() ? QStringLiteral(\"cpp\") : language);\n    existing->setProperty(\"symphonyLanded\", true);\n    existing->setDocumentText(code);\n    refreshTitle(existing);\n    tabs_->setCurrentWidget(existing);\n    emit bufferChanged();\n    return existing;\n  }\n  CodeEditor* editor = openBuffer(title, code, language.isEmpty() ? QStringLiteral(\"cpp\") : language, {});\n  editor->setProperty(\"symphonyLanded\", true);\n  return editor;\n}\n\nCodeEditor* EditorTabs::currentEditor() const {\n  return editorAt(tabs_->currentIndex());\n}\n\nQString EditorTabs::currentText() const {\n  const CodeEditor* editor = currentEditor();\n  return editor == nullptr ? QString() : editor->toPlainText();\n}\n\nint EditorTabs::count() const {\n  return tabs_->count();\n}\n\nvoid EditorTabs::closeIndex(int index) {\n  QWidget* page = tabs_->widget(index);\n  tabs_->removeTab(index);\n  if (page != nullptr) {\n    page->deleteLater();\n  }\n  syncEmpty();\n  emit bufferChanged();\n  emit editorActivated(currentEditor());\n}\n\nbool EditorTabs::goToCurrent(int line, int column) {\n  CodeEditor* editor = currentEditor();\n  if (editor == nullptr) {\n    return false;\n  }\n  editor->goTo(line, column);\n  return true;\n}\n\nvoid EditorTabs::refreshTitle(CodeEditor* editor) {\n  const int index = tabs_->indexOf(editor);\n  if (index < 0 || editor == nullptr) {\n    return;\n  }\n  QString name = editor->title();\n  if (editor->isDirty()) {\n    name += QStringLiteral(\" *\");\n  }\n  tabs_->setTabText(index, name);\n  const QString tip = editor->filePath().isEmpty() ? editor->title() : editor->filePath();\n  tabs_->setTabToolTip(index, tip);\n}\n\nvoid EditorTabs::syncEmpty() {\n  const bool none = tabs_->count() == 0;\n  empty_->setVisible(none);\n  tabs_->setVisible(!none);\n}\n\nCodeEditor* EditorTabs::editorAt(int index) const {\n  return qobject_cast<CodeEditor*>(tabs_->widget(index));\n}\n\nint EditorTabs::indexOfPath(const QString& path) const {\n  const QString absolute = QFileInfo(path).absoluteFilePath();\n  for (int index = 0; index < tabs_->count(); ++index) {\n    const CodeEditor* editor = editorAt(index);\n    if (editor != nullptr && editor->filePath() == absolute) {\n      return index;\n    }\n  }\n  return -1;\n}\n\nCodeEditor* EditorTabs::landedEditor() const {\n  for (int index = 0; index < tabs_->count(); ++index) {\n    CodeEditor* editor = editorAt(index);\n    if (editor != nullptr && editor->property(\"symphonyLanded\").toBool()) {\n      return editor;\n    }\n  }\n  return nullptr;\n}\n\nQString EditorTabs::landedTitle(const QString& language) {\n  if (language == QStringLiteral(\"json\")) {\n    return QStringLiteral(\"landed.json\");\n  }\n  if (language == QStringLiteral(\"cmake\")) {\n    return QStringLiteral(\"landed.cmake\");\n  }\n  if (language == QStringLiteral(\"javascript\")) {\n    return QStringLiteral(\"landed.js\");\n  }\n  if (language == QStringLiteral(\"text\")) {\n    return QStringLiteral(\"landed.txt\");\n  }\n  return QStringLiteral(\"landed.cpp\");\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/editor/DiffEngine.h",
		body: "#pragma once\n\n#include <QString>\n\nnamespace symphony {\n\n// Line unified diff. No external diff tool. Caps each side at 200 lines.\n[[nodiscard]] QString unifiedDiff(const QString& before, const QString& after, const QString& file = QStringLiteral(\"buffer\"));\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/editor/DiffEngine.cpp",
		body: "#include \"editor/DiffEngine.h\"\n\n#include <QStringList>\n#include <QVector>\n\n#include <algorithm>\n\nnamespace symphony {\n\nQString unifiedDiff(const QString& before, const QString& after, const QString& file) {\n  QStringList left = before.split(QLatin1Char('\\n'));\n  QStringList right = after.split(QLatin1Char('\\n'));\n  if (!left.isEmpty() && left.last().isEmpty()) left.removeLast();\n  if (!right.isEmpty() && right.last().isEmpty()) right.removeLast();\n  if (left.size() > 200) left = left.mid(0, 200);\n  if (right.size() > 200) right = right.mid(0, 200);\n  const int rows = left.size();\n  const int cols = right.size();\n  QVector<int> dp((rows + 1) * (cols + 1), 0);\n  auto at = [cols](int i, int j) { return i * (cols + 1) + j; };\n  for (int i = rows - 1; i >= 0; --i) {\n    for (int j = cols - 1; j >= 0; --j) {\n      if (left.at(i) == right.at(j)) {\n        dp[at(i, j)] = dp[at(i + 1, j + 1)] + 1;\n      } else {\n        dp[at(i, j)] = std::max(dp[at(i + 1, j)], dp[at(i, j + 1)]);\n      }\n    }\n  }\n  QStringList lines;\n  lines << QStringLiteral(\"--- a/\") + file;\n  lines << QStringLiteral(\"+++ b/\") + file;\n  int i = 0;\n  int j = 0;\n  while (i < rows && j < cols) {\n    if (left.at(i) == right.at(j)) {\n      lines << QStringLiteral(\" \") + left.at(i);\n      ++i;\n      ++j;\n    } else if (dp[at(i + 1, j)] >= dp[at(i, j + 1)]) {\n      lines << QStringLiteral(\"-\") + left.at(i);\n      ++i;\n    } else {\n      lines << QStringLiteral(\"+\") + right.at(j);\n      ++j;\n    }\n  }\n  while (i < rows) lines << QStringLiteral(\"-\") + left.at(i++);\n  while (j < cols) lines << QStringLiteral(\"+\") + right.at(j++);\n  return lines.join(QLatin1Char('\\n')) + QLatin1Char('\\n');\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/editor/PatchReview.h",
		body: "#pragma once\n\n#include <QWidget>\n\nclass QPlainTextEdit;\n\nnamespace symphony {\n\nclass PatchReview final : public QWidget {\n  Q_OBJECT\n\n public:\n  explicit PatchReview(QWidget* parent = nullptr);\n  void setPatch(const QString& before, const QString& after, const QString& fileName);\n\n signals:\n  void accepted(const QString& next, const QString& language);\n  void discarded();\n  void trialRequested(const QString& next);\n\n private:\n  QString next_;\n  QString language_ = QStringLiteral(\"cpp\");\n  QPlainTextEdit* before_ = nullptr;\n  QPlainTextEdit* after_ = nullptr;\n  QPlainTextEdit* diff_ = nullptr;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/editor/PatchReview.cpp",
		body: "#include \"editor/PatchReview.h\"\n\n#include \"editor/DiffEngine.h\"\n\n#include <QLabel>\n#include <QPlainTextEdit>\n#include <QPushButton>\n#include <QSplitter>\n#include <QVBoxLayout>\n\nnamespace symphony {\n\nPatchReview::PatchReview(QWidget* parent) : QWidget(parent) {\n  auto* root = new QVBoxLayout(this);\n  auto* banner = new QLabel(QStringLiteral(\"Proposed patch. Accept writes the editor. Run does not.\"), this);\n  banner->setProperty(\"symphonyRole\", \"muted\");\n  root->addWidget(banner);\n  auto* split = new QSplitter(Qt::Horizontal, this);\n  before_ = new QPlainTextEdit(this);\n  after_ = new QPlainTextEdit(this);\n  before_->setReadOnly(true);\n  after_->setReadOnly(true);\n  split->addWidget(before_);\n  split->addWidget(after_);\n  root->addWidget(split, 1);\n  diff_ = new QPlainTextEdit(this);\n  diff_->setReadOnly(true);\n  diff_->setMaximumHeight(120);\n  root->addWidget(diff_);\n  auto* accept = new QPushButton(QStringLiteral(\"Accept Patch\"), this);\n  auto* run = new QPushButton(QStringLiteral(\"Run Patch\"), this);\n  auto* discard = new QPushButton(QStringLiteral(\"Discard\"), this);\n  root->addWidget(accept);\n  root->addWidget(run);\n  root->addWidget(discard);\n  connect(accept, qOverload<bool>(&QPushButton::clicked), this, [this](bool) { emit accepted(next_, language_); });\n  connect(run, qOverload<bool>(&QPushButton::clicked), this, [this](bool) { emit trialRequested(next_); });\n  connect(discard, qOverload<bool>(&QPushButton::clicked), this, [this](bool) { emit discarded(); });\n}\n\nvoid PatchReview::setPatch(const QString& before, const QString& after, const QString& fileName) {\n  next_ = after;\n  before_->setPlainText(before);\n  after_->setPlainText(after);\n  diff_->setPlainText(unifiedDiff(before, after, fileName.isEmpty() ? QStringLiteral(\"buffer\") : fileName));\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/protocol/FrameCodec.h",
		body: "#pragma once\n\n#include <QByteArray>\n#include <QString>\n\nnamespace symphony {\n\n// Content-Length framing shared by LSP (JSON-RPC) and DAP.\nenum class FrameStatus {\n  NeedMore,\n  Ok,\n  Corrupt,\n};\n\nclass FrameCodec {\n public:\n  FrameCodec() = delete;\n\n  [[nodiscard]] static QByteArray encode(const QByteArray& payload);\n  // On NeedMore the buffer is unchanged. On Ok the frame is removed and payload is set.\n  // On Corrupt the bad header is dropped and error is set.\n  [[nodiscard]] static FrameStatus takeFrame(QByteArray* buffer, QByteArray* payload, QString* error);\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/protocol/FrameCodec.cpp",
		body: "#include \"protocol/FrameCodec.h\"\n\nnamespace symphony {\n\nQByteArray FrameCodec::encode(const QByteArray& payload) {\n  const QByteArray header = QByteArrayLiteral(\"Content-Length: \") + QByteArray::number(payload.size()) +\n                            QByteArrayLiteral(\"\\r\\n\\r\\n\");\n  return header + payload;\n}\n\nFrameStatus FrameCodec::takeFrame(QByteArray* buffer, QByteArray* payload, QString* error) {\n  if (buffer == nullptr || payload == nullptr) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"frame buffer is null\");\n    }\n    return FrameStatus::Corrupt;\n  }\n  const int headerEnd = buffer->indexOf(\"\\r\\n\\r\\n\");\n  if (headerEnd < 0) {\n    if (buffer->size() > 64 * 1024) {\n      buffer->clear();\n      if (error != nullptr) {\n        *error = QStringLiteral(\"frame header exceeded 64KiB\");\n      }\n      return FrameStatus::Corrupt;\n    }\n    return FrameStatus::NeedMore;\n  }\n  const QByteArray header = buffer->left(headerEnd);\n  int length = -1;\n  const QList<QByteArray> lines = header.split('\\n');\n  for (QByteArray line : lines) {\n    if (line.endsWith('\\r')) {\n      line.chop(1);\n    }\n    const int colon = line.indexOf(':');\n    if (colon <= 0) {\n      continue;\n    }\n    const QByteArray name = line.left(colon).trimmed().toLower();\n    if (name == \"content-length\") {\n      bool ok = false;\n      length = line.mid(colon + 1).trimmed().toInt(&ok);\n      if (!ok) {\n        length = -1;\n      }\n    }\n  }\n  if (length < 0 || length > 32 * 1024 * 1024) {\n    buffer->remove(0, headerEnd + 4);\n    if (error != nullptr) {\n      *error = QStringLiteral(\"frame is missing a valid Content-Length\");\n    }\n    return FrameStatus::Corrupt;\n  }\n  const int total = headerEnd + 4 + length;\n  if (buffer->size() < total) {\n    return FrameStatus::NeedMore;\n  }\n  *payload = buffer->mid(headerEnd + 4, length);\n  buffer->remove(0, total);\n  return FrameStatus::Ok;\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/lsp/LspClient.h",
		body: "#pragma once\n\n#include <QHash>\n#include <QJsonArray>\n#include <QJsonObject>\n#include <QJsonValue>\n#include <QObject>\n#include <QString>\n#include <QStringList>\n\nclass QProcess;\n\nnamespace symphony {\n\n// JSON-RPC 2.0 language client over stdio. Subclasses override handleServerRequest\n// for client-handled methods; the base answers the common capability and UI requests.\nclass LspClient : public QObject {\n  Q_OBJECT\n\n public:\n  explicit LspClient(QObject* parent = nullptr);\n  ~LspClient() override;\n\n  [[nodiscard]] bool start(const QString& program, const QStringList& arguments, QString* error);\n  void stop();\n  [[nodiscard]] bool isRunning() const;\n  [[nodiscard]] QString program() const;\n  [[nodiscard]] int pendingCount() const;\n  [[nodiscard]] QString methodFor(qint64 id) const;\n\n  // Builds a request, remembers it, and returns the framed bytes.\n  // If a server process is running the same bytes are written to stdin.\n  [[nodiscard]] QByteArray previewRequest(const QString& method, const QJsonValue& params, qint64* id);\n  void sendNotification(const QString& method, const QJsonValue& params);\n  void cancel(qint64 id);\n\n  qint64 initialize(const QString& rootUri, const QJsonObject& extraCapabilities = {});\n  void initialized();\n  void didOpen(const QString& uri, const QString& languageId, int version, const QString& text);\n  void didChange(const QString& uri, int version, const QString& text);\n  void didClose(const QString& uri);\n  qint64 completion(const QString& uri, int line, int character);\n  qint64 hover(const QString& uri, int line, int character);\n  qint64 definition(const QString& uri, int line, int character);\n  qint64 shutdown();\n  void exitNotify();\n\n  void reply(qint64 id, const QJsonValue& result);\n  void replyError(qint64 id, int code, const QString& message);\n\n signals:\n  void responseReceived(qint64 id, const QString& method, const QJsonValue& result);\n  void errorReceived(qint64 id, int code, const QString& message);\n  void notificationReceived(const QString& method, const QJsonValue& params);\n  void serverRequestReceived(qint64 id, const QString& method, const QJsonValue& params);\n  void diagnosticsReceived(const QString& uri, int count);\n  void logLine(const QString& line);\n  void serverExited(int code);\n\n protected:\n  virtual void handleServerRequest(qint64 id, const QString& method, const QJsonValue& params);\n\n private:\n  void onReadyRead();\n  void onFinished(int code);\n  void onStartError();\n  void dispatch(const QJsonObject& message);\n  void writeObject(const QJsonObject& object);\n\n  QProcess* process_ = nullptr;\n  QByteArray buffer_;\n  qint64 nextId_ = 1;\n  QHash<qint64, QString> pending_;\n  QString program_;\n  bool stopRequested_ = false;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/lsp/LspClient.cpp",
		body: "#include \"lsp/LspClient.h\"\n\n#include \"protocol/FrameCodec.h\"\n\n#include <QCoreApplication>\n#include <QJsonDocument>\n#include <QProcess>\n\nnamespace symphony {\nnamespace {\n\nQJsonObject positionParams(const QString& uri, int line, int character) {\n  return QJsonObject{\n      {QStringLiteral(\"textDocument\"), QJsonObject{{QStringLiteral(\"uri\"), uri}}},\n      {QStringLiteral(\"position\"),\n       QJsonObject{{QStringLiteral(\"line\"), line}, {QStringLiteral(\"character\"), character}}},\n  };\n}\n\n}  // namespace\n\nLspClient::LspClient(QObject* parent) : QObject(parent) {\n  process_ = new QProcess(this);\n  process_->setProcessChannelMode(QProcess::SeparateChannels);\n  connect(process_, &QProcess::readyReadStandardOutput, this, &LspClient::onReadyRead);\n  connect(process_, &QProcess::readyReadStandardError, this, [this] {\n    const QByteArray err = process_->readAllStandardError();\n    if (!err.isEmpty()) {\n      emit logLine(QString::fromUtf8(err).trimmed());\n    }\n  });\n  connect(process_, &QProcess::finished, this, [this](int code, QProcess::ExitStatus) { onFinished(code); });\n  connect(process_, &QProcess::errorOccurred, this, [this](QProcess::ProcessError error) {\n    if (error == QProcess::FailedToStart) {\n      onStartError();\n    }\n  });\n}\n\nLspClient::~LspClient() {\n  stop();\n}\n\nbool LspClient::start(const QString& program, const QStringList& arguments, QString* error) {\n  if (program.trimmed().isEmpty()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"lsp program is empty\");\n    }\n    return false;\n  }\n  if (process_->state() != QProcess::NotRunning) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"lsp server is already running\");\n    }\n    return false;\n  }\n  stopRequested_ = false;\n  program_ = program;\n  buffer_.clear();\n  process_->start(program, arguments);\n  emit logLine(QStringLiteral(\"lsp start \") + program);\n  return true;\n}\n\nvoid LspClient::stop() {\n  if (process_->state() == QProcess::NotRunning) {\n    pending_.clear();\n    return;\n  }\n  stopRequested_ = true;\n  process_->kill();\n  process_->waitForFinished(200);\n  pending_.clear();\n}\n\nbool LspClient::isRunning() const {\n  return process_->state() != QProcess::NotRunning;\n}\n\nQString LspClient::program() const {\n  return program_;\n}\n\nint LspClient::pendingCount() const {\n  return pending_.size();\n}\n\nQString LspClient::methodFor(qint64 id) const {\n  return pending_.value(id);\n}\n\nQByteArray LspClient::previewRequest(const QString& method, const QJsonValue& params, qint64* id) {\n  const qint64 assigned = nextId_++;\n  if (id != nullptr) {\n    *id = assigned;\n  }\n  pending_.insert(assigned, method);\n  QJsonObject message{{QStringLiteral(\"jsonrpc\"), QStringLiteral(\"2.0\")},\n                      {QStringLiteral(\"id\"), assigned},\n                      {QStringLiteral(\"method\"), method}};\n  if (!params.isUndefined()) {\n    message.insert(QStringLiteral(\"params\"), params);\n  }\n  const QByteArray bytes = QJsonDocument(message).toJson(QJsonDocument::Compact);\n  const QByteArray framed = FrameCodec::encode(bytes);\n  if (isRunning()) {\n    process_->write(framed);\n  }\n  return framed;\n}\n\nvoid LspClient::sendNotification(const QString& method, const QJsonValue& params) {\n  QJsonObject message{{QStringLiteral(\"jsonrpc\"), QStringLiteral(\"2.0\")}, {QStringLiteral(\"method\"), method}};\n  if (!params.isUndefined()) {\n    message.insert(QStringLiteral(\"params\"), params);\n  }\n  writeObject(message);\n}\n\nvoid LspClient::cancel(qint64 id) {\n  if (!pending_.contains(id)) {\n    return;\n  }\n  pending_.remove(id);\n  sendNotification(QStringLiteral(\"$/cancelRequest\"), QJsonObject{{QStringLiteral(\"id\"), id}});\n  emit logLine(QStringLiteral(\"lsp cancel \") + QString::number(id));\n}\n\nqint64 LspClient::initialize(const QString& rootUri, const QJsonObject& extraCapabilities) {\n  QJsonObject textDocument{{QStringLiteral(\"synchronization\"),\n                            QJsonObject{{QStringLiteral(\"didSave\"), true},\n                                        {QStringLiteral(\"dynamicRegistration\"), false}}},\n                           {QStringLiteral(\"completion\"),\n                            QJsonObject{{QStringLiteral(\"completionItem\"),\n                                         QJsonObject{{QStringLiteral(\"snippetSupport\"), false}}}}},\n                           {QStringLiteral(\"hover\"),\n                            QJsonObject{{QStringLiteral(\"contentFormat\"), QJsonArray{QStringLiteral(\"plaintext\")}}}},\n                           {QStringLiteral(\"definition\"), QJsonObject{{QStringLiteral(\"linkSupport\"), false}}},\n                           {QStringLiteral(\"publishDiagnostics\"),\n                            QJsonObject{{QStringLiteral(\"relatedInformation\"), false}}}};\n  QJsonObject capabilities{{QStringLiteral(\"textDocument\"), textDocument},\n                           {QStringLiteral(\"workspace\"), QJsonObject{{QStringLiteral(\"applyEdit\"), false}}}};\n  for (auto it = extraCapabilities.begin(); it != extraCapabilities.end(); ++it) {\n    capabilities.insert(it.key(), it.value());\n  }\n  const QJsonObject params{\n      {QStringLiteral(\"processId\"), static_cast<qint64>(QCoreApplication::applicationPid())},\n      {QStringLiteral(\"rootUri\"), rootUri},\n      {QStringLiteral(\"capabilities\"), capabilities},\n      {QStringLiteral(\"clientInfo\"),\n       QJsonObject{{QStringLiteral(\"name\"), QStringLiteral(\"devnull-symphony\")},\n                   {QStringLiteral(\"version\"), QStringLiteral(SYMPHONY_VERSION)}}},\n  };\n  qint64 id = 0;\n  previewRequest(QStringLiteral(\"initialize\"), params, &id);\n  return id;\n}\n\nvoid LspClient::initialized() {\n  sendNotification(QStringLiteral(\"initialized\"), QJsonObject{});\n}\n\nvoid LspClient::didOpen(const QString& uri, const QString& languageId, int version, const QString& text) {\n  const QJsonObject params{\n      {QStringLiteral(\"textDocument\"),\n       QJsonObject{{QStringLiteral(\"uri\"), uri},\n                   {QStringLiteral(\"languageId\"), languageId},\n                   {QStringLiteral(\"version\"), version},\n                   {QStringLiteral(\"text\"), text}}},\n  };\n  sendNotification(QStringLiteral(\"textDocument/didOpen\"), params);\n}\n\nvoid LspClient::didChange(const QString& uri, int version, const QString& text) {\n  const QJsonObject params{\n      {QStringLiteral(\"textDocument\"),\n       QJsonObject{{QStringLiteral(\"uri\"), uri}, {QStringLiteral(\"version\"), version}}},\n      {QStringLiteral(\"contentChanges\"), QJsonArray{QJsonObject{{QStringLiteral(\"text\"), text}}}},\n  };\n  sendNotification(QStringLiteral(\"textDocument/didChange\"), params);\n}\n\nvoid LspClient::didClose(const QString& uri) {\n  sendNotification(QStringLiteral(\"textDocument/didClose\"),\n                   QJsonObject{{QStringLiteral(\"textDocument\"), QJsonObject{{QStringLiteral(\"uri\"), uri}}}});\n}\n\nqint64 LspClient::completion(const QString& uri, int line, int character) {\n  qint64 id = 0;\n  previewRequest(QStringLiteral(\"textDocument/completion\"), positionParams(uri, line, character), &id);\n  return id;\n}\n\nqint64 LspClient::hover(const QString& uri, int line, int character) {\n  qint64 id = 0;\n  previewRequest(QStringLiteral(\"textDocument/hover\"), positionParams(uri, line, character), &id);\n  return id;\n}\n\nqint64 LspClient::definition(const QString& uri, int line, int character) {\n  qint64 id = 0;\n  previewRequest(QStringLiteral(\"textDocument/definition\"), positionParams(uri, line, character), &id);\n  return id;\n}\n\nqint64 LspClient::shutdown() {\n  qint64 id = 0;\n  previewRequest(QStringLiteral(\"shutdown\"), QJsonValue(), &id);\n  return id;\n}\n\nvoid LspClient::exitNotify() {\n  sendNotification(QStringLiteral(\"exit\"), QJsonValue());\n}\n\nvoid LspClient::reply(qint64 id, const QJsonValue& result) {\n  QJsonObject message{{QStringLiteral(\"jsonrpc\"), QStringLiteral(\"2.0\")}, {QStringLiteral(\"id\"), id}};\n  if (result.isUndefined()) {\n    message.insert(QStringLiteral(\"result\"), QJsonValue::Null);\n  } else {\n    message.insert(QStringLiteral(\"result\"), result);\n  }\n  writeObject(message);\n}\n\nvoid LspClient::replyError(qint64 id, int code, const QString& message) {\n  const QJsonObject error{{QStringLiteral(\"code\"), code}, {QStringLiteral(\"message\"), message}};\n  writeObject(QJsonObject{{QStringLiteral(\"jsonrpc\"), QStringLiteral(\"2.0\")},\n                          {QStringLiteral(\"id\"), id},\n                          {QStringLiteral(\"error\"), error}});\n}\n\nvoid LspClient::handleServerRequest(qint64 id, const QString& method, const QJsonValue& params) {\n  Q_UNUSED(params);\n  if (method == QStringLiteral(\"window/workDoneProgress/create\") ||\n      method == QStringLiteral(\"client/registerCapability\") ||\n      method == QStringLiteral(\"client/unregisterCapability\") ||\n      method == QStringLiteral(\"window/showMessageRequest\")) {\n    reply(id, QJsonValue::Null);\n    return;\n  }\n  if (method == QStringLiteral(\"workspace/applyEdit\")) {\n    reply(id, QJsonObject{{QStringLiteral(\"applied\"), false}});\n    return;\n  }\n  if (method == QStringLiteral(\"workspace/configuration\")) {\n    reply(id, QJsonArray());\n    return;\n  }\n  replyError(id, -32601, QStringLiteral(\"method not found: \") + method);\n}\n\nvoid LspClient::onReadyRead() {\n  buffer_.append(process_->readAllStandardOutput());\n  while (true) {\n    QByteArray payload;\n    QString error;\n    const FrameStatus status = FrameCodec::takeFrame(&buffer_, &payload, &error);\n    if (status == FrameStatus::NeedMore) {\n      return;\n    }\n    if (status == FrameStatus::Corrupt) {\n      emit logLine(error.isEmpty() ? QStringLiteral(\"lsp frame corrupt\") : error);\n      continue;\n    }\n    QJsonParseError parseError;\n    const QJsonDocument doc = QJsonDocument::fromJson(payload, &parseError);\n    if (parseError.error != QJsonParseError::NoError || !doc.isObject()) {\n      emit logLine(QStringLiteral(\"lsp payload is not an object\"));\n      continue;\n    }\n    dispatch(doc.object());\n  }\n}\n\nvoid LspClient::onFinished(int code) {\n  buffer_.clear();\n  pending_.clear();\n  if (!stopRequested_) {\n    emit logLine(QStringLiteral(\"lsp exited \") + QString::number(code));\n  }\n  emit serverExited(code);\n}\n\nvoid LspClient::onStartError() {\n  emit logLine(QStringLiteral(\"lsp failed to start \") + program_);\n  program_.clear();\n}\n\nvoid LspClient::dispatch(const QJsonObject& message) {\n  const QString method = message.value(QStringLiteral(\"method\")).toString();\n  const bool hasId = message.contains(QStringLiteral(\"id\")) && !message.value(QStringLiteral(\"id\")).isNull();\n  if (!method.isEmpty() && hasId) {\n    const qint64 id = static_cast<qint64>(message.value(QStringLiteral(\"id\")).toDouble());\n    const QJsonValue params = message.value(QStringLiteral(\"params\"));\n    emit serverRequestReceived(id, method, params);\n    handleServerRequest(id, method, params);\n    return;\n  }\n  if (!method.isEmpty()) {\n    const QJsonValue params = message.value(QStringLiteral(\"params\"));\n    if (method == QStringLiteral(\"textDocument/publishDiagnostics\")) {\n      const QJsonObject body = params.toObject();\n      const int count = body.value(QStringLiteral(\"diagnostics\")).toArray().size();\n      emit diagnosticsReceived(body.value(QStringLiteral(\"uri\")).toString(), count);\n    }\n    emit notificationReceived(method, params);\n    return;\n  }\n  if (!hasId) {\n    return;\n  }\n  const qint64 id = static_cast<qint64>(message.value(QStringLiteral(\"id\")).toDouble());\n  const QString pendingMethod = pending_.take(id);\n  if (message.contains(QStringLiteral(\"error\"))) {\n    const QJsonObject error = message.value(QStringLiteral(\"error\")).toObject();\n    emit errorReceived(id, error.value(QStringLiteral(\"code\")).toInt(),\n                       error.value(QStringLiteral(\"message\")).toString());\n    return;\n  }\n  emit responseReceived(id, pendingMethod, message.value(QStringLiteral(\"result\")));\n}\n\nvoid LspClient::writeObject(const QJsonObject& object) {\n  const QByteArray bytes = QJsonDocument(object).toJson(QJsonDocument::Compact);\n  const QByteArray framed = FrameCodec::encode(bytes);\n  if (isRunning()) {\n    process_->write(framed);\n  }\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dap/DapClient.h",
		body: "#pragma once\n\n#include <QHash>\n#include <QJsonObject>\n#include <QObject>\n#include <QString>\n#include <QStringList>\n#include <QVector>\n\nclass QProcess;\n\nnamespace symphony {\n\n// Debug Adapter Protocol client. Requests carry a seq; responses and events\n// are dispatched through virtual hooks so a concrete adapter can extend them.\nclass DapClient : public QObject {\n  Q_OBJECT\n\n public:\n  explicit DapClient(QObject* parent = nullptr);\n  ~DapClient() override;\n\n  [[nodiscard]] bool start(const QString& program, const QStringList& arguments, QString* error);\n  void stop();\n  [[nodiscard]] bool isRunning() const;\n  [[nodiscard]] QString program() const;\n  [[nodiscard]] int pendingCount() const;\n  [[nodiscard]] QString commandFor(int seq) const;\n\n  [[nodiscard]] QByteArray previewRequest(const QString& command, const QJsonObject& arguments, int* seq);\n  void sendResponse(int requestSeq, const QString& command, bool success, const QJsonObject& body,\n                    const QString& message);\n\n  int initialize(const QString& adapterId);\n  int launch(const QJsonObject& arguments);\n  int attach(const QJsonObject& arguments);\n  int setBreakpoints(const QString& sourcePath, const QVector<int>& lines);\n  int configurationDone();\n  int threads();\n  int stackTrace(int threadId);\n  int scopes(int frameId);\n  int variables(int variablesReference);\n  int continueThread(int threadId);\n  int next(int threadId);\n  int stepIn(int threadId);\n  int stepOut(int threadId);\n  int pause(int threadId);\n  int disconnect(bool terminateDebuggee);\n\n signals:\n  void responseReceived(int requestSeq, const QString& command, bool success, const QJsonObject& body,\n                        const QString& message);\n  void eventReceived(const QString& event, const QJsonObject& body);\n  void logLine(const QString& line);\n  void adapterExited(int code);\n\n protected:\n  virtual void onResponse(int requestSeq, const QString& command, bool success, const QJsonObject& body,\n                          const QString& message);\n  virtual void onEvent(const QString& event, const QJsonObject& body);\n\n private:\n  int send(const QString& command, const QJsonObject& arguments, int* seq, bool write);\n  void onReadyRead();\n  void onFinished(int code);\n  void onStartError();\n  void dispatch(const QJsonObject& message);\n  void writeObject(const QJsonObject& object);\n\n  QProcess* process_ = nullptr;\n  QByteArray buffer_;\n  int nextSeq_ = 1;\n  QHash<int, QString> pending_;\n  QString program_;\n  bool stopRequested_ = false;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/dap/DapClient.cpp",
		body: "#include \"dap/DapClient.h\"\n\n#include \"protocol/FrameCodec.h\"\n\n#include <QJsonArray>\n#include <QJsonDocument>\n#include <QProcess>\n\nnamespace symphony {\nnamespace {\n\nQJsonObject threadArgs(int threadId) {\n  return QJsonObject{{QStringLiteral(\"threadId\"), threadId}};\n}\n\n}  // namespace\n\nDapClient::DapClient(QObject* parent) : QObject(parent) {\n  process_ = new QProcess(this);\n  process_->setProcessChannelMode(QProcess::SeparateChannels);\n  connect(process_, &QProcess::readyReadStandardOutput, this, &DapClient::onReadyRead);\n  connect(process_, &QProcess::readyReadStandardError, this, [this] {\n    const QByteArray err = process_->readAllStandardError();\n    if (!err.isEmpty()) {\n      emit logLine(QString::fromUtf8(err).trimmed());\n    }\n  });\n  connect(process_, &QProcess::finished, this, [this](int code, QProcess::ExitStatus) { onFinished(code); });\n  connect(process_, &QProcess::errorOccurred, this, [this](QProcess::ProcessError error) {\n    if (error == QProcess::FailedToStart) {\n      onStartError();\n    }\n  });\n}\n\nDapClient::~DapClient() {\n  stop();\n}\n\nbool DapClient::start(const QString& program, const QStringList& arguments, QString* error) {\n  if (program.trimmed().isEmpty()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"dap program is empty\");\n    }\n    return false;\n  }\n  if (process_->state() != QProcess::NotRunning) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"debug adapter is already running\");\n    }\n    return false;\n  }\n  stopRequested_ = false;\n  program_ = program;\n  buffer_.clear();\n  process_->start(program, arguments);\n  emit logLine(QStringLiteral(\"dap start \") + program);\n  return true;\n}\n\nvoid DapClient::stop() {\n  if (process_->state() == QProcess::NotRunning) {\n    pending_.clear();\n    return;\n  }\n  stopRequested_ = true;\n  process_->kill();\n  process_->waitForFinished(200);\n  pending_.clear();\n}\n\nbool DapClient::isRunning() const {\n  return process_->state() != QProcess::NotRunning;\n}\n\nQString DapClient::program() const {\n  return program_;\n}\n\nint DapClient::pendingCount() const {\n  return pending_.size();\n}\n\nQString DapClient::commandFor(int seq) const {\n  return pending_.value(seq);\n}\n\nQByteArray DapClient::previewRequest(const QString& command, const QJsonObject& arguments, int* seq) {\n  const int assigned = nextSeq_++;\n  if (seq != nullptr) {\n    *seq = assigned;\n  }\n  pending_.insert(assigned, command);\n  QJsonObject message{{QStringLiteral(\"seq\"), assigned},\n                      {QStringLiteral(\"type\"), QStringLiteral(\"request\")},\n                      {QStringLiteral(\"command\"), command}};\n  if (!arguments.isEmpty()) {\n    message.insert(QStringLiteral(\"arguments\"), arguments);\n  }\n  const QByteArray bytes = QJsonDocument(message).toJson(QJsonDocument::Compact);\n  const QByteArray framed = FrameCodec::encode(bytes);\n  if (isRunning()) {\n    process_->write(framed);\n  }\n  return framed;\n}\n\nvoid DapClient::sendResponse(int requestSeq, const QString& command, bool success, const QJsonObject& body,\n                             const QString& message) {\n  const int assigned = nextSeq_++;\n  QJsonObject object{{QStringLiteral(\"seq\"), assigned},\n                     {QStringLiteral(\"type\"), QStringLiteral(\"response\")},\n                     {QStringLiteral(\"request_seq\"), requestSeq},\n                     {QStringLiteral(\"success\"), success},\n                     {QStringLiteral(\"command\"), command}};\n  if (!body.isEmpty()) {\n    object.insert(QStringLiteral(\"body\"), body);\n  }\n  if (!message.isEmpty()) {\n    object.insert(QStringLiteral(\"message\"), message);\n  }\n  writeObject(object);\n}\n\nint DapClient::initialize(const QString& adapterId) {\n  const QJsonObject arguments{{QStringLiteral(\"clientID\"), QStringLiteral(\"devnull-symphony\")},\n                              {QStringLiteral(\"clientName\"), QStringLiteral(SYMPHONY_APP_NAME)},\n                              {QStringLiteral(\"adapterID\"), adapterId},\n                              {QStringLiteral(\"locale\"), QStringLiteral(\"en-US\")},\n                              {QStringLiteral(\"linesStartAt1\"), true},\n                              {QStringLiteral(\"columnsStartAt1\"), true},\n                              {QStringLiteral(\"pathFormat\"), QStringLiteral(\"path\")},\n                              {QStringLiteral(\"supportsVariableType\"), true},\n                              {QStringLiteral(\"supportsProgressReporting\"), false}};\n  int seq = 0;\n  previewRequest(QStringLiteral(\"initialize\"), arguments, &seq);\n  return seq;\n}\n\nint DapClient::launch(const QJsonObject& arguments) {\n  int seq = 0;\n  previewRequest(QStringLiteral(\"launch\"), arguments, &seq);\n  return seq;\n}\n\nint DapClient::attach(const QJsonObject& arguments) {\n  int seq = 0;\n  previewRequest(QStringLiteral(\"attach\"), arguments, &seq);\n  return seq;\n}\n\nint DapClient::setBreakpoints(const QString& sourcePath, const QVector<int>& lines) {\n  QJsonArray points;\n  for (int line : lines) {\n    points.append(QJsonObject{{QStringLiteral(\"line\"), line}});\n  }\n  const QJsonObject arguments{{QStringLiteral(\"source\"), QJsonObject{{QStringLiteral(\"path\"), sourcePath}}},\n                              {QStringLiteral(\"breakpoints\"), points}};\n  int seq = 0;\n  previewRequest(QStringLiteral(\"setBreakpoints\"), arguments, &seq);\n  return seq;\n}\n\nint DapClient::configurationDone() {\n  int seq = 0;\n  previewRequest(QStringLiteral(\"configurationDone\"), {}, &seq);\n  return seq;\n}\n\nint DapClient::threads() {\n  int seq = 0;\n  previewRequest(QStringLiteral(\"threads\"), {}, &seq);\n  return seq;\n}\n\nint DapClient::stackTrace(int threadId) {\n  int seq = 0;\n  previewRequest(QStringLiteral(\"stackTrace\"), threadArgs(threadId), &seq);\n  return seq;\n}\n\nint DapClient::scopes(int frameId) {\n  int seq = 0;\n  previewRequest(QStringLiteral(\"scopes\"), QJsonObject{{QStringLiteral(\"frameId\"), frameId}}, &seq);\n  return seq;\n}\n\nint DapClient::variables(int variablesReference) {\n  int seq = 0;\n  previewRequest(QStringLiteral(\"variables\"),\n                 QJsonObject{{QStringLiteral(\"variablesReference\"), variablesReference}}, &seq);\n  return seq;\n}\n\nint DapClient::continueThread(int threadId) {\n  int seq = 0;\n  previewRequest(QStringLiteral(\"continue\"), threadArgs(threadId), &seq);\n  return seq;\n}\n\nint DapClient::next(int threadId) {\n  int seq = 0;\n  previewRequest(QStringLiteral(\"next\"), threadArgs(threadId), &seq);\n  return seq;\n}\n\nint DapClient::stepIn(int threadId) {\n  int seq = 0;\n  previewRequest(QStringLiteral(\"stepIn\"), threadArgs(threadId), &seq);\n  return seq;\n}\n\nint DapClient::stepOut(int threadId) {\n  int seq = 0;\n  previewRequest(QStringLiteral(\"stepOut\"), threadArgs(threadId), &seq);\n  return seq;\n}\n\nint DapClient::pause(int threadId) {\n  int seq = 0;\n  previewRequest(QStringLiteral(\"pause\"), threadArgs(threadId), &seq);\n  return seq;\n}\n\nint DapClient::disconnect(bool terminateDebuggee) {\n  int seq = 0;\n  previewRequest(QStringLiteral(\"disconnect\"),\n                 QJsonObject{{QStringLiteral(\"terminateDebuggee\"), terminateDebuggee}}, &seq);\n  return seq;\n}\n\nvoid DapClient::onResponse(int requestSeq, const QString& command, bool success, const QJsonObject& body,\n                           const QString& message) {\n  emit responseReceived(requestSeq, command, success, body, message);\n}\n\nvoid DapClient::onEvent(const QString& event, const QJsonObject& body) {\n  emit eventReceived(event, body);\n}\n\nvoid DapClient::onReadyRead() {\n  buffer_.append(process_->readAllStandardOutput());\n  while (true) {\n    QByteArray payload;\n    QString error;\n    const FrameStatus status = FrameCodec::takeFrame(&buffer_, &payload, &error);\n    if (status == FrameStatus::NeedMore) {\n      return;\n    }\n    if (status == FrameStatus::Corrupt) {\n      emit logLine(error.isEmpty() ? QStringLiteral(\"dap frame corrupt\") : error);\n      continue;\n    }\n    QJsonParseError parseError;\n    const QJsonDocument doc = QJsonDocument::fromJson(payload, &parseError);\n    if (parseError.error != QJsonParseError::NoError || !doc.isObject()) {\n      emit logLine(QStringLiteral(\"dap payload is not an object\"));\n      continue;\n    }\n    dispatch(doc.object());\n  }\n}\n\nvoid DapClient::onFinished(int code) {\n  buffer_.clear();\n  pending_.clear();\n  if (!stopRequested_) {\n    emit logLine(QStringLiteral(\"dap exited \") + QString::number(code));\n  }\n  emit adapterExited(code);\n}\n\nvoid DapClient::onStartError() {\n  emit logLine(QStringLiteral(\"dap failed to start \") + program_);\n  program_.clear();\n}\n\nvoid DapClient::dispatch(const QJsonObject& message) {\n  const QString type = message.value(QStringLiteral(\"type\")).toString();\n  if (type == QStringLiteral(\"event\")) {\n    const QString event = message.value(QStringLiteral(\"event\")).toString();\n    onEvent(event, message.value(QStringLiteral(\"body\")).toObject());\n    return;\n  }\n  if (type == QStringLiteral(\"request\")) {\n    const QString command = message.value(QStringLiteral(\"command\")).toString();\n    emit logLine(QStringLiteral(\"dap reverse request \") + command);\n    sendResponse(message.value(QStringLiteral(\"seq\")).toInt(), command, false, {},\n                 QStringLiteral(\"reverse requests are not implemented\"));\n    return;\n  }\n  if (type != QStringLiteral(\"response\")) {\n    emit logLine(QStringLiteral(\"dap ignored message\"));\n    return;\n  }\n  const int requestSeq = message.value(QStringLiteral(\"request_seq\")).toInt();\n  const QString command = pending_.take(requestSeq);\n  const QString named = command.isEmpty() ? message.value(QStringLiteral(\"command\")).toString() : command;\n  const bool success = message.value(QStringLiteral(\"success\")).toBool();\n  onResponse(requestSeq, named, success, message.value(QStringLiteral(\"body\")).toObject(),\n             message.value(QStringLiteral(\"message\")).toString());\n}\n\nvoid DapClient::writeObject(const QJsonObject& object) {\n  const QByteArray bytes = QJsonDocument(object).toJson(QJsonDocument::Compact);\n  const QByteArray framed = FrameCodec::encode(bytes);\n  if (isRunning()) {\n    process_->write(framed);\n  }\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/window/MainWindow.h",
		body: "#pragma once\n\n#include \"brain/Cabla.h\"\n#include \"brain/CassBrain.h\"\n#include \"brain/SettingsStore.h\"\n#include \"sign/ArtifactSigner.h\"\n\n#include <QJsonObject>\n#include <QMainWindow>\n#include <QString>\n#include <QStringList>\n\nclass QDockWidget;\nclass QLabel;\nclass QPushButton;\nclass QSplitter;\nclass QWidget;\n\nnamespace symphony {\n\nclass CommandPalette;\nclass ConsoleDock;\nclass DesignDock;\nclass PatchReview;\nclass BrainDock;\nclass DapClient;\nclass EditorTabs;\nclass HandlerDock;\nclass LspClient;\nclass ProjectTree;\nclass BuildRunner;\nclass SelfUpdater;\nclass SimDock;\n\nclass MainWindow final : public QMainWindow {\n  Q_OBJECT\n\n public:\n  MainWindow(const QJsonObject& modes, const QJsonObject& selectors, const QStringList& errors,\n             const QString& projectRoot, QWidget* parent = nullptr);\n\n  [[nodiscard]] EditorTabs* editors() const;\n  [[nodiscard]] EditorTabs* splitEditors() const;\n  [[nodiscard]] ConsoleDock* consoleDock() const;\n  [[nodiscard]] ProjectTree* projectTree() const;\n  [[nodiscard]] HandlerDock* handler() const;\n  [[nodiscard]] LspClient* lsp() const;\n  [[nodiscard]] DapClient* dap() const;\n  [[nodiscard]] BuildRunner* buildRunner() const;\n  [[nodiscard]] bool setActiveMode(const QString& modeId);\n  [[nodiscard]] QString activeMode() const;\n\n protected:\n  void paintEvent(QPaintEvent* event) override;\n\n private:\n  void buildChrome();\n  void buildDocks();\n  void registerIdeCommands();\n  void refreshStatus();\n  void openProjectFile(const QString& path);\n  void openLocation(const QString& path, int line, int column);\n  void setSplit(bool on);\n  [[nodiscard]] QString runLsp(const QStringList& args);\n  [[nodiscard]] QString runDap(const QStringList& args);\n  [[nodiscard]] QString runBuild(const QStringList& args);\n  [[nodiscard]] QString runSign(const QStringList& args);\n  [[nodiscard]] QString runSelf(const QStringList& args);\n  [[nodiscard]] QString runSim(const QStringList& args);\n  [[nodiscard]] QString runJournal(const QStringList& args);\n  [[nodiscard]] QString runBrain(const QStringList& args);\n  void openSettings();\n  void openPalette();\n  void fillPalette();\n  [[nodiscard]] CablaView cablaView() const;\n  [[nodiscard]] QString editorLabel() const;\n  [[nodiscard]] QString describeFrame(const QString& label, const QByteArray& framed) const;\n  [[nodiscard]] QString editorUri() const;\n  [[nodiscard]] QJsonObject modeObject(const QString& modeId) const;\n\n  QJsonObject modes_;\n  QJsonObject selectors_;\n  QStringList errors_;\n  QString activeId_;\n  bool lspEnabled_ = false;\n  bool dapEnabled_ = false;\n  bool inspect_ = false;\n  bool splitAllowed_ = false;\n  bool buildEnabled_ = true;\n  bool signingEnabled_ = false;\n  bool selfEnabled_ = false;\n  bool designAllowed_ = false;\n  bool pulseAllowed_ = false;\n  bool landAsDiff_ = false;\n\n  CassBrain brain_;\n  SettingsStore settings_;\n\n  EditorTabs* editors_ = nullptr;\n  EditorTabs* splitEditors_ = nullptr;\n  QSplitter* splitter_ = nullptr;\n  ProjectTree* project_ = nullptr;\n  ConsoleDock* console_ = nullptr;\n  HandlerDock* handler_ = nullptr;\n  SimDock* sim_ = nullptr;\n  BrainDock* brainDock_ = nullptr;\n  DesignDock* designDock_ = nullptr;\n  CommandPalette* palette_ = nullptr;\n  PatchReview* patchReview_ = nullptr;\n  LspClient* lsp_ = nullptr;\n  DapClient* dap_ = nullptr;\n  BuildRunner* build_ = nullptr;\n  SelfUpdater* self_ = nullptr;\n  ArtifactSigner signer_;\n  QDockWidget* projectDock_ = nullptr;\n  QDockWidget* handlerDock_ = nullptr;\n  QDockWidget* consoleDockWidget_ = nullptr;\n  QDockWidget* simDockWidget_ = nullptr;\n  QDockWidget* brainDockWidget_ = nullptr;\n  QDockWidget* designDockWidget_ = nullptr;\n  QPushButton* splitButton_ = nullptr;\n  QPushButton* buildButton_ = nullptr;\n  QPushButton* signButton_ = nullptr;\n  QPushButton* selfButton_ = nullptr;\n  QLabel* statusLabel_ = nullptr;\n  QWidget* pillHost_ = nullptr;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/window/MainWindow.cpp",
		body: "#include \"brain/LocalEmbedder.h\"\n#include \"dock/BrainDock.h\"\n#include \"dock/CommandPalette.h\"\n#include \"dock/DesignDock.h\"\n#include \"dock/SettingsDialog.h\"\n#include \"editor/PatchReview.h\"\n#include \"window/MainWindow.h\"\n\n#include \"build/BuildRunner.h\"\n#include \"dap/DapClient.h\"\n#include \"dock/ConsoleDock.h\"\n#include \"dock/HandlerDock.h\"\n#include \"dock/ProjectTree.h\"\n#include \"dock/SimDock.h\"\n#include \"editor/CodeEditor.h\"\n#include \"editor/EditorTabs.h\"\n#include \"crypto/Sha256.h\"\n#include \"lsp/LspClient.h\"\n#include \"orchestrator/DebateJournal.h\"\n#include \"theme/ThemeEngine.h\"\n#include \"update/SelfUpdater.h\"\n\n#include <QCoreApplication>\n#include <QDir>\n#include <QDockWidget>\n#include <QFile>\n#include <QFileInfo>\n#include <QHBoxLayout>\n#include <QJsonArray>\n#include <QLabel>\n#include <QMouseEvent>\n#include <QPainter>\n#include <QPaintEvent>\n#include <QPen>\n#include <QPushButton>\n#include <QPair>\n#include <QShortcut>\n#include <QSizeGrip>\n#include <QSplitter>\n#include <QStatusBar>\n#include <QStyle>\n#include <QUrl>\n#include <QVBoxLayout>\n\nnamespace symphony {\nnamespace {\n\nint braceProblems(const QString& text) {\n  int depth = 0;\n  int problems = 0;\n  for (const QChar mark : text) {\n    if (mark == QLatin1Char('{')) {\n      ++depth;\n    } else if (mark == QLatin1Char('}')) {\n      if (depth == 0) {\n        ++problems;\n      } else {\n        --depth;\n      }\n    }\n  }\n  return problems + (depth > 0 ? depth : 0);\n}\n\nclass DragStrip final : public QWidget {\n public:\n  explicit DragStrip(QWidget* parent = nullptr) : QWidget(parent) {}\n\n protected:\n  void mousePressEvent(QMouseEvent* event) override {\n    if (event->button() == Qt::LeftButton && window() != nullptr) {\n      dragging_ = true;\n      offset_ = event->globalPosition().toPoint() - window()->frameGeometry().topLeft();\n    }\n  }\n\n  void mouseMoveEvent(QMouseEvent* event) override {\n    if (dragging_ && window() != nullptr && (event->buttons() & Qt::LeftButton) != 0 && !window()->isMaximized()) {\n      window()->move(event->globalPosition().toPoint() - offset_);\n    }\n  }\n\n  void mouseReleaseEvent(QMouseEvent*) override { dragging_ = false; }\n\n  void mouseDoubleClickEvent(QMouseEvent* event) override {\n    if (event->button() != Qt::LeftButton || window() == nullptr) {\n      return;\n    }\n    if (window()->isMaximized()) {\n      window()->showNormal();\n    } else {\n      window()->showMaximized();\n    }\n  }\n\n private:\n  bool dragging_ = false;\n  QPoint offset_;\n};\n\nvoid mark(QWidget* widget, const char* role) {\n  widget->setProperty(\"symphonyRole\", QLatin1String(role));\n  if (widget->style() != nullptr) {\n    widget->style()->unpolish(widget);\n    widget->style()->polish(widget);\n  }\n}\n\nQDockWidget* makeDock(const QString& title, QWidget* body, QWidget* parent) {\n  auto* dock = new QDockWidget(title, parent);\n  dock->setWidget(body);\n  dock->setFeatures(QDockWidget::DockWidgetMovable | QDockWidget::DockWidgetClosable | QDockWidget::DockWidgetFloatable);\n  dock->setAllowedAreas(Qt::LeftDockWidgetArea | Qt::RightDockWidgetArea | Qt::BottomDockWidgetArea | Qt::TopDockWidgetArea);\n  return dock;\n}\n\nQString fileUri(const QString& path) {\n  if (path.isEmpty()) {\n    return {};\n  }\n  return QUrl::fromLocalFile(QFileInfo(path).absoluteFilePath()).toString();\n}\n\nvoid fitToggle(QPushButton* button, const QString& tip, QStyle::StandardPixmap pixmap) {\n  button->setToolTip(tip);\n  button->setAccessibleName(tip);\n  button->setText(QString());\n  button->setIcon(button->style()->standardIcon(pixmap));\n  button->setIconSize(QSize(16, 16));\n  button->setFixedSize(32, 32);\n  button->setCursor(Qt::PointingHandCursor);\n}\n\n}  // namespace\n\nMainWindow::MainWindow(const QJsonObject& modes, const QJsonObject& selectors, const QStringList& errors,\n                       const QString& projectRoot, QWidget* parent)\n    : QMainWindow(parent), modes_(modes), selectors_(selectors), errors_(errors) {\n  setWindowFlags(Qt::Window | Qt::FramelessWindowHint);\n  setWindowTitle(QStringLiteral(\"/dev/null: Symphony\"));\n  setMinimumSize(960, 640);\n  resize(1280, 800);\n  setDockNestingEnabled(true);\n  setObjectName(QStringLiteral(\"mainWindow\"));\n\n  lsp_ = new LspClient(this);\n  dap_ = new DapClient(this);\n  build_ = new BuildRunner(this);\n  self_ = new SelfUpdater(this);\n  activeId_ = modes_.value(QStringLiteral(\"activeModeId\")).toString();\n  if (modeObject(activeId_).isEmpty()) {\n    activeId_ = QStringLiteral(\"beginner\");\n  }\n\n  buildChrome();\n  buildDocks();\n  registerIdeCommands();\n  auto* paletteShortcut = new QShortcut(QKeySequence(QStringLiteral(\"Ctrl+K\")), this);\n  connect(paletteShortcut, &QShortcut::activated, this, [this] { openPalette(); });\n  auto* settingsShortcut = new QShortcut(QKeySequence(QStringLiteral(\"Ctrl+,\")), this);\n  connect(settingsShortcut, &QShortcut::activated, this, [this] { openSettings(); });\n\n  editors_->openBuffer(QStringLiteral(\"scratch.cpp\"),\n                       QStringLiteral(\"// /dev/null: Symphony\\n\"\n                                      \"// The handler writes the final block into landed.cpp.\\n\"\n                                      \"\\n\"\n                                      \"int main() {\\n\"\n                                      \"  return 0;\\n\"\n                                      \"}\\n\"),\n                       QStringLiteral(\"cpp\"), {});\n\n  project_->setRoot(projectRoot);\n  build_->setProjectRoot(project_->root());\n  self_->setProjectRoot(project_->root());\n  self_->setInstallTarget(QCoreApplication::applicationFilePath());\n  console_->setWorkingDirectory(project_->root());\n  console_->setBanner(QStringLiteral(\"/dev/null: Symphony \") + QStringLiteral(SYMPHONY_VERSION));\n\n  connect(lsp_, &LspClient::logLine, this, [this](const QString& line) { console_->append(ConsoleLevel::Warn, line); });\n  connect(dap_, &DapClient::logLine, this, [this](const QString& line) { console_->append(ConsoleLevel::Warn, line); });\n  connect(lsp_, &LspClient::diagnosticsReceived, this, [this](const QString& uri, int count) {\n    console_->append(ConsoleLevel::Warn, QStringLiteral(\"diagnostics \") + QString::number(count) + QStringLiteral(\"  \") + uri);\n  });\n  connect(lsp_, &LspClient::responseReceived, this, [this](qint64 id, const QString& method, const QJsonValue&) {\n    console_->append(ConsoleLevel::Ok, QStringLiteral(\"lsp response #\") + QString::number(id) + QStringLiteral(\" \") + method);\n  });\n  connect(dap_, &DapClient::responseReceived, this,\n          [this](int seq, const QString& command, bool success, const QJsonObject&, const QString& message) {\n            console_->append(success ? ConsoleLevel::Ok : ConsoleLevel::Error,\n                             QStringLiteral(\"dap response #\") + QString::number(seq) + QStringLiteral(\" \") + command +\n                                 (message.isEmpty() ? QString() : QStringLiteral(\"  \") + message));\n          });\n  connect(dap_, &DapClient::eventReceived, this, [this](const QString& event, const QJsonObject&) {\n    console_->append(ConsoleLevel::Info, QStringLiteral(\"dap event \") + event);\n  });\n  connect(editors_, &EditorTabs::cursorMoved, this, [this](int, int) { refreshStatus(); });\n  connect(editors_, &EditorTabs::editorActivated, this, [this](CodeEditor*) { refreshStatus(); });\n  connect(build_, &BuildRunner::stateChanged, this, [this](int) {\n    if (buildButton_ != nullptr) {\n      const bool live = build_->isBusy();\n      buildButton_->setText(live ? QStringLiteral(\"Stop\") : QStringLiteral(\"Build\"));\n    }\n    refreshStatus();\n  });\n  connect(build_, &BuildRunner::outputLine, this, [this](int level, const QString& text) {\n    BuildDiagnostic diagnostic;\n    ConsoleLevel consoleLevel = ConsoleLevel::Info;\n    if (level == 1) {\n      consoleLevel = ConsoleLevel::Ok;\n    } else if (level == 2) {\n      consoleLevel = ConsoleLevel::Warn;\n    } else if (level == 3) {\n      consoleLevel = ConsoleLevel::Error;\n    }\n    if (BuildRunner::parseDiagnostic(text, &diagnostic)) {\n      console_->appendJump(consoleLevel, text, diagnostic.file, diagnostic.line, diagnostic.column);\n      return;\n    }\n    console_->append(consoleLevel, text);\n  });\n  connect(build_, &BuildRunner::finished, this, [this](bool success, const QString& summary) {\n    console_->append(success ? ConsoleLevel::Ok : ConsoleLevel::Error, summary);\n  });\n  connect(self_, &SelfUpdater::stateChanged, this, [this](int) {\n    if (selfButton_ != nullptr) {\n      if (self_->isBusy()) {\n        selfButton_->setText(QStringLiteral(\"Stop\"));\n      } else if (self_->state() == SelfState::Staged) {\n        selfButton_->setText(QStringLiteral(\"Apply\"));\n      } else {\n        selfButton_->setText(QStringLiteral(\"Self\"));\n      }\n    }\n    refreshStatus();\n  });\n  connect(self_, &SelfUpdater::outputLine, this, [this](int level, const QString& text) {\n    ConsoleLevel consoleLevel = ConsoleLevel::Info;\n    if (level == 1) {\n      consoleLevel = ConsoleLevel::Ok;\n    } else if (level == 3) {\n      consoleLevel = ConsoleLevel::Error;\n    }\n    console_->append(consoleLevel, text);\n  });\n  connect(self_, &SelfUpdater::finished, this, [this](bool success, const QString& summary) {\n    console_->append(success ? ConsoleLevel::Ok : ConsoleLevel::Error, summary);\n  });\n\n  setActiveMode(activeId_);\n  refreshStatus();\n}\n\nEditorTabs* MainWindow::editors() const { return editors_; }\nEditorTabs* MainWindow::splitEditors() const { return splitEditors_; }\nConsoleDock* MainWindow::consoleDock() const { return console_; }\nProjectTree* MainWindow::projectTree() const { return project_; }\nHandlerDock* MainWindow::handler() const { return handler_; }\nLspClient* MainWindow::lsp() const { return lsp_; }\nDapClient* MainWindow::dap() const { return dap_; }\nBuildRunner* MainWindow::buildRunner() const { return build_; }\nQString MainWindow::activeMode() const { return activeId_; }\n\nbool MainWindow::setActiveMode(const QString& modeId) {\n  const QJsonObject mode = modeObject(modeId);\n  if (mode.isEmpty()) {\n    return false;\n  }\n  activeId_ = modeId;\n  const QJsonObject ui = mode.value(QStringLiteral(\"ui\")).toObject();\n  const QString tree = ui.value(QStringLiteral(\"projectTree\")).toString();\n  if (tree == QStringLiteral(\"hidden\")) {\n    project_->setPresentation(ProjectPresentation::Hidden);\n    projectDock_->hide();\n  } else {\n    project_->setPresentation(tree == QStringLiteral(\"simplified\") ? ProjectPresentation::Simplified\n                                                                  : ProjectPresentation::Full);\n    projectDock_->show();\n  }\n  if (ui.value(QStringLiteral(\"console\")).toBool()) {\n    consoleDockWidget_->show();\n  } else {\n    consoleDockWidget_->hide();\n  }\n  lspEnabled_ = ui.value(QStringLiteral(\"lspDiagnostics\")).toBool();\n  dapEnabled_ = ui.value(QStringLiteral(\"dapDebugger\")).toBool();\n  inspect_ = ui.value(QStringLiteral(\"jsonRpcInspector\")).toBool();\n  splitAllowed_ = ui.value(QStringLiteral(\"splitEditors\")).toBool();\n  buildEnabled_ = ui.value(QStringLiteral(\"runBuild\")).toBool();\n  signingEnabled_ = ui.value(QStringLiteral(\"sha256Signing\")).toBool();\n  selfEnabled_ = ui.value(QStringLiteral(\"selfCompiler\")).toBool();\n  designAllowed_ = ui.value(QStringLiteral(\"designCanvas\")).toBool();\n  pulseAllowed_ = ui.value(QStringLiteral(\"neuralPulse\")).toBool();\n  if (build_ != nullptr) {\n    build_->setFlagsAllowed(ui.value(QStringLiteral(\"compilerFlags\")).toBool());\n  }\n  signer_.setAllowed(signingEnabled_);\n  if (self_ != nullptr) {\n    self_->setAllowed(selfEnabled_);\n    if (!selfEnabled_ && self_->isBusy()) {\n      self_->cancel();\n    }\n  }\n  if (buildButton_ != nullptr) {\n    buildButton_->setEnabled(buildEnabled_);\n  }\n  if (signButton_ != nullptr) {\n    signButton_->setEnabled(signingEnabled_);\n  }\n  if (selfButton_ != nullptr) {\n    selfButton_->setEnabled(selfEnabled_);\n  }\n  if (splitButton_ != nullptr) {\n    splitButton_->setEnabled(splitAllowed_);\n  }\n  if (!splitAllowed_) {\n    landAsDiff_ = false;\n    if (patchReview_ != nullptr) {\n      patchReview_->hide();\n    }\n  }\n  if (designDock_ != nullptr) {\n    designDock_->setAllowed(designAllowed_);\n  }\n  if (designDockWidget_ != nullptr && !designAllowed_) {\n    designDockWidget_->hide();\n  }\n  if (brainDock_ != nullptr) {\n    const CablaView view = cablaView();\n    brainDock_->setGate(cablaAllow(QStringLiteral(\"operator\"), view, QStringLiteral(\"brain-train\")).allowed,\n                        cablaAllow(QStringLiteral(\"operator\"), view, QStringLiteral(\"brain-reset\")).allowed);\n  }\n  if (!pulseAllowed_ && handler_ != nullptr) {\n    handler_->engine()->setPulse(QString());\n  }\n  if (!splitAllowed_) {\n    setSplit(false);\n  }\n  if (pillHost_ != nullptr) {\n    const auto buttons = pillHost_->findChildren<QPushButton*>();\n    for (QPushButton* button : buttons) {\n      if (button->property(\"modeId\").toString().isEmpty()) {\n        continue;\n      }\n      button->setChecked(button->property(\"modeId\").toString() == activeId_);\n    }\n  }\n  if (handler_ != nullptr && handler_->engine() != nullptr) {\n    const OrchestratorState state = handler_->engine()->state();\n    if (state == OrchestratorState::Idle || state == OrchestratorState::Complete ||\n        state == OrchestratorState::Failed || state == OrchestratorState::Cancelled) {\n      handler_->setModeId(activeId_);\n    }\n  }\n  refreshStatus();\n  return true;\n}\n\nvoid MainWindow::paintEvent(QPaintEvent* event) {\n  QMainWindow::paintEvent(event);\n  QPainter painter(this);\n  painter.setPen(QPen(ThemeEngine::instance().color(QStringLiteral(\"line\")), 1));\n  painter.setBrush(Qt::NoBrush);\n  painter.drawRect(rect().adjusted(0, 0, -1, -1));\n}\n\nvoid MainWindow::buildChrome() {\n  auto* chrome = new QWidget(this);\n  auto* column = new QVBoxLayout(chrome);\n  column->setContentsMargins(0, 0, 0, 0);\n  column->setSpacing(0);\n\n  auto* title = new DragStrip(chrome);\n  title->setObjectName(QStringLiteral(\"titleBar\"));\n  title->setFixedHeight(40);\n  auto* titleLayout = new QHBoxLayout(title);\n  titleLayout->setContentsMargins(12, 0, 8, 0);\n  titleLayout->setSpacing(8);\n  auto* word = new QLabel(QStringLiteral(\"/dev/null\"), title);\n  mark(word, \"muted\");\n  auto* name = new QLabel(QStringLiteral(\"Symphony\"), title);\n  mark(name, \"accent\");\n  titleLayout->addWidget(word);\n  titleLayout->addWidget(name);\n  titleLayout->addStretch(1);\n\n  auto addToggle = [title, titleLayout](const QString& label, const QString& tip, QStyle::StandardPixmap pixmap) {\n    auto* button = new QPushButton(title);\n    button->setCheckable(true);\n    button->setChecked(true);\n    fitToggle(button, tip, pixmap);\n    mark(button, \"ghost\");\n    titleLayout->addWidget(button);\n    Q_UNUSED(label);\n    return button;\n  };\n  auto* treeButton = addToggle(QStringLiteral(\"Tree\"), QStringLiteral(\"Show the project tree\"), QStyle::SP_DirOpenIcon);\n  auto* handlerButton = addToggle(QStringLiteral(\"Handler\"), QStringLiteral(\"Show the AI handler\"), QStyle::SP_FileDialogListView);\n  auto* consoleButton = addToggle(QStringLiteral(\"Console\"), QStringLiteral(\"Show the console\"), QStyle::SP_ComputerIcon);\n  splitButton_ = new QPushButton(title);\n  splitButton_->setCheckable(true);\n  fitToggle(splitButton_, QStringLiteral(\"Split the editor\"), QStyle::SP_TitleBarMaxButton);\n  mark(splitButton_, \"ghost\");\n  titleLayout->addWidget(splitButton_);\n  auto* simButton = new QPushButton(title);\n  simButton->setObjectName(QStringLiteral(\"toggleSim\"));\n  simButton->setCheckable(true);\n  fitToggle(simButton, QStringLiteral(\"Open the simulation window\"), QStyle::SP_DesktopIcon);\n  mark(simButton, \"ghost\");\n  titleLayout->addWidget(simButton);\n  buildButton_ = new QPushButton(QStringLiteral(\"Build\"), title);\n  buildButton_->setObjectName(QStringLiteral(\"buildButton\"));\n  mark(buildButton_, \"primary\");\n  titleLayout->addWidget(buildButton_);\n  signButton_ = new QPushButton(QStringLiteral(\"Sign\"), title);\n  signButton_->setObjectName(QStringLiteral(\"signButton\"));\n  mark(signButton_, \"ghost\");\n  titleLayout->addWidget(signButton_);\n  selfButton_ = new QPushButton(QStringLiteral(\"Self\"), title);\n  selfButton_->setObjectName(QStringLiteral(\"selfButton\"));\n  mark(selfButton_, \"ghost\");\n  titleLayout->addWidget(selfButton_);\n  auto* minButton = new QPushButton(QStringLiteral(\"Min\"), title);\n  auto* maxButton = new QPushButton(QStringLiteral(\"Max\"), title);\n  auto* closeButton = new QPushButton(QStringLiteral(\"Close\"), title);\n  mark(minButton, \"ghost\");\n  mark(maxButton, \"ghost\");\n  mark(closeButton, \"danger\");\n  titleLayout->addWidget(minButton);\n  titleLayout->addWidget(maxButton);\n  titleLayout->addWidget(closeButton);\n  connect(minButton, qOverload<bool>(&QPushButton::clicked), this, [this](bool) { showMinimized(); });\n  connect(maxButton, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {\n    if (isMaximized()) {\n      showNormal();\n    } else {\n      showMaximized();\n    }\n  });\n  connect(closeButton, qOverload<bool>(&QPushButton::clicked), this, [this](bool) { close(); });\n  connect(splitButton_, qOverload<bool>(&QPushButton::clicked), this, [this](bool on) { setSplit(on); });\n  connect(buildButton_, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {\n    if (!buildEnabled_) {\n      console_->append(ConsoleLevel::Warn, QStringLiteral(\"build is off in this mode\"));\n      return;\n    }\n    if (build_->isBusy()) {\n      build_->cancel();\n      return;\n    }\n    QString error;\n    if (!build_->start({}, &error)) {\n      console_->append(ConsoleLevel::Error, error);\n    }\n  });\n  connect(signButton_, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {\n    const QString result = runSign({});\n    if (result.isEmpty()) {\n      return;\n    }\n    ConsoleLevel level = ConsoleLevel::Ok;\n    if (result.contains(QStringLiteral(\"off\"))) {\n      level = ConsoleLevel::Warn;\n    } else if (result.contains(QStringLiteral(\"mismatch\")) || result.startsWith(QStringLiteral(\"usage\")) ||\n               result == QStringLiteral(\"no editor\")) {\n      level = ConsoleLevel::Error;\n    }\n    console_->append(level, result);\n  });\n  connect(selfButton_, qOverload<bool>(&QPushButton::clicked), this, [this](bool) {\n    if (!selfEnabled_) {\n      console_->append(ConsoleLevel::Warn, QStringLiteral(\"self compiler is off in this mode\"));\n      return;\n    }\n    if (self_->isBusy()) {\n      self_->cancel();\n      return;\n    }\n    QString error;\n    const bool ok = self_->state() == SelfState::Staged ? self_->apply(&error) : self_->start(&error);\n    if (!ok) {\n      console_->append(ConsoleLevel::Error, error);\n    }\n  });\n\n  pillHost_ = new QWidget(chrome);\n  pillHost_->setObjectName(QStringLiteral(\"pillBar\"));\n  pillHost_->setFixedHeight(48);\n  auto* pills = new QHBoxLayout(pillHost_);\n  pills->setContentsMargins(12, 8, 12, 8);\n  pills->setSpacing(6);\n  for (const QJsonValue& value : modes_.value(QStringLiteral(\"modes\")).toArray()) {\n    const QJsonObject mode = value.toObject();\n    const QString id = mode.value(QStringLiteral(\"id\")).toString();\n    auto* pill = new QPushButton(mode.value(QStringLiteral(\"name\")).toString(), pillHost_);\n    pill->setProperty(\"modeId\", id);\n    pill->setCheckable(true);\n    pill->setCursor(Qt::PointingHandCursor);\n    mark(pill, \"pill\");\n    connect(pill, qOverload<bool>(&QPushButton::clicked), this, [this, id](bool) { setActiveMode(id); });\n    pills->addWidget(pill);\n  }\n  pills->addStretch(1);\n\n  column->addWidget(title);\n  if (!errors_.isEmpty()) {\n    auto* banner = new QLabel(errors_.join(QStringLiteral(\"\\n\")), chrome);\n    banner->setWordWrap(true);\n    mark(banner, \"danger\");\n    column->addWidget(banner);\n  }\n  column->addWidget(pillHost_);\n  setMenuWidget(chrome);\n\n  auto* status = statusBar();\n  status->setSizeGripEnabled(false);\n  statusLabel_ = new QLabel(status);\n  mark(statusLabel_, \"muted\");\n  status->addWidget(statusLabel_, 1);\n  status->addPermanentWidget(new QSizeGrip(this));\n\n  editors_ = new EditorTabs(this);\n  splitEditors_ = new EditorTabs(this);\n  splitter_ = new QSplitter(Qt::Horizontal, this);\n  splitter_->setChildrenCollapsible(false);\n  splitter_->addWidget(editors_);\n  splitter_->addWidget(splitEditors_);\n  splitEditors_->hide();\n  setCentralWidget(splitter_);\n\n  treeButton->setObjectName(QStringLiteral(\"toggleTree\"));\n  handlerButton->setObjectName(QStringLiteral(\"toggleHandler\"));\n  consoleButton->setObjectName(QStringLiteral(\"toggleConsole\"));\n  connect(treeButton, qOverload<bool>(&QPushButton::clicked), this, [this](bool on) { projectDock_->setVisible(on); });\n  connect(handlerButton, qOverload<bool>(&QPushButton::clicked), this, [this](bool on) {\n    handlerDock_->setVisible(on);\n  });\n  connect(consoleButton, qOverload<bool>(&QPushButton::clicked), this, [this](bool on) {\n    consoleDockWidget_->setVisible(on);\n  });\n  connect(simButton, qOverload<bool>(&QPushButton::clicked), this, [this](bool on) {\n    simDockWidget_->setVisible(on);\n  });\n}\n\nvoid MainWindow::buildDocks() {\n  project_ = new ProjectTree(this);\n  handler_ = new HandlerDock(this);\n  console_ = new ConsoleDock(this);\n  sim_ = new SimDock(this);\n  QString dockError;\n  if (!handler_->applyDocuments(modes_, selectors_, &dockError) && !dockError.isEmpty()) {\n    console_->append(ConsoleLevel::Error, dockError);\n  }\n  projectDock_ = makeDock(QStringLiteral(\"Project\"), project_, this);\n  handlerDock_ = makeDock(QStringLiteral(\"Handler\"), handler_, this);\n  consoleDockWidget_ = makeDock(QStringLiteral(\"Console\"), console_, this);\n  simDockWidget_ = makeDock(QStringLiteral(\"Simulation\"), sim_, this);\n  projectDock_->setObjectName(QStringLiteral(\"projectDock\"));\n  handlerDock_->setObjectName(QStringLiteral(\"handlerDock\"));\n  consoleDockWidget_->setObjectName(QStringLiteral(\"consoleDock\"));\n  simDockWidget_->setObjectName(QStringLiteral(\"simDock\"));\n  addDockWidget(Qt::LeftDockWidgetArea, projectDock_);\n  addDockWidget(Qt::RightDockWidgetArea, handlerDock_);\n  addDockWidget(Qt::BottomDockWidgetArea, consoleDockWidget_);\n  addDockWidget(Qt::BottomDockWidgetArea, simDockWidget_);\n  resizeDocks({projectDock_, handlerDock_}, {240, 360}, Qt::Horizontal);\n  resizeDocks({consoleDockWidget_, simDockWidget_}, {180, 220}, Qt::Vertical);\n  simDockWidget_->hide();\n  brainDock_ = new BrainDock(&brain_, this);\n  designDock_ = new DesignDock(this);\n  brainDockWidget_ = makeDock(QStringLiteral(\"Cass Brain\"), brainDock_, this);\n  designDockWidget_ = makeDock(QStringLiteral(\"Design\"), designDock_, this);\n  addDockWidget(Qt::BottomDockWidgetArea, brainDockWidget_);\n  addDockWidget(Qt::BottomDockWidgetArea, designDockWidget_);\n  brainDockWidget_->hide();\n  designDockWidget_->hide();\n  patchReview_ = new PatchReview(this);\n  splitter_->addWidget(patchReview_);\n  patchReview_->hide();\n  palette_ = new CommandPalette(this);\n  connect(palette_, &CommandPalette::commandChosen, this, [this](const QString& id) {\n    if (id.startsWith(QStringLiteral(\"mode:\"))) {\n      setActiveMode(id.mid(5));\n      return;\n    }\n    if (id == QStringLiteral(\"settings\")) {\n      openSettings();\n      return;\n    }\n    if (id == QStringLiteral(\"brain\")) {\n      if (brainDockWidget_ != nullptr) {\n        brainDockWidget_->show();\n      }\n      return;\n    }\n    if (id == QStringLiteral(\"design\") && designDockWidget_ != nullptr) {\n      designDockWidget_->show();\n      return;\n    }\n    if (id == QStringLiteral(\"build\")) {\n      console_->execute(QStringLiteral(\"build\"));\n      return;\n    }\n    if (id == QStringLiteral(\"sign\")) {\n      console_->execute(QStringLiteral(\"sign\"));\n      return;\n    }\n    if (id == QStringLiteral(\"self\")) {\n      console_->execute(QStringLiteral(\"self build\"));\n      return;\n    }\n    if (id == QStringLiteral(\"land-on\") || id == QStringLiteral(\"land-off\")) {\n      if (!splitAllowed_) {\n        console_->append(ConsoleLevel::Warn, QStringLiteral(\"split editors are off in this mode\"));\n        return;\n      }\n      landAsDiff_ = id == QStringLiteral(\"land-on\");\n      console_->append(ConsoleLevel::Info, landAsDiff_ ? QStringLiteral(\"land as diff\") : QStringLiteral(\"land in a tab\"));\n    }\n  });\n  connect(patchReview_, &PatchReview::accepted, this, [this](const QString& code, const QString& language) {\n    editors_->landCode(code, language);\n    patchReview_->hide();\n    landAsDiff_ = false;\n    console_->append(ConsoleLevel::Ok, QStringLiteral(\"patch accepted\"));\n  });\n  connect(patchReview_, &PatchReview::discarded, this, [this] {\n    patchReview_->hide();\n    landAsDiff_ = false;\n    console_->append(ConsoleLevel::Warn, QStringLiteral(\"patch discarded\"));\n  });\n  connect(patchReview_, &PatchReview::trialRequested, this, [this](const QString& code) {\n    sim_->preview(QStringLiteral(\"trial\"), code);\n    simDockWidget_->show();\n    console_->append(ConsoleLevel::Info, QStringLiteral(\"trial does not write the editor\"));\n  });\n  connect(designDock_, &DesignDock::applyRequested, this, [this](const QString& title, const QString& body, const QString& language) {\n    const CablaDecision decision = cablaAllow(QStringLiteral(\"operator\"), cablaView(), QStringLiteral(\"design-apply\"));\n    if (!decision.allowed) {\n      console_->append(ConsoleLevel::Warn, decision.reason);\n      return;\n    }\n    editors_->openBuffer(title, body, language, {});\n    console_->append(ConsoleLevel::Ok, QStringLiteral(\"wrote \") + title);\n  });\n\n  connect(project_, &ProjectTree::fileActivated, this, &MainWindow::openProjectFile);\n  connect(console_, &ConsoleDock::openRequested, this, &MainWindow::openProjectFile);\n  connect(console_, &ConsoleDock::locationRequested, this, &MainWindow::openLocation);\n  connect(console_, &ConsoleDock::goToRequested, this, [this](int line, int column) {\n    if (!editors_->goToCurrent(line, column)) {\n      console_->append(ConsoleLevel::Error, QStringLiteral(\"no editor\"));\n    }\n  });\n  connect(handler_->engine(), &OrchestratorEngine::codeReady, this, [this](const QString& code, const QString& language) {\n    brain_.note(handler_->engine()->snapshot().converged ? QStringLiteral(\"converged\") : QStringLiteral(\"rejected\"));\n    if (landAsDiff_ && splitAllowed_ && patchReview_ != nullptr) {\n      const CodeEditor* editor = editors_->currentEditor();\n      patchReview_->setPatch(editor == nullptr ? QString() : editor->toPlainText(), code, editor == nullptr ? QStringLiteral(\"buffer\") : editor->title());\n      patchReview_->show();\n      console_->append(ConsoleLevel::Ok, QStringLiteral(\"patch ready in the split\"));\n      refreshStatus();\n      return;\n    }\n    editors_->landCode(code, language);\n    console_->append(ConsoleLevel::Ok, QStringLiteral(\"editor received \") + language);\n    refreshStatus();\n  });\n\n  if (QPushButton* treeButton = findChild<QPushButton*>(QStringLiteral(\"toggleTree\"))) {\n    connect(projectDock_, &QDockWidget::visibilityChanged, treeButton, &QPushButton::setChecked);\n  }\n  if (QPushButton* handlerButton = findChild<QPushButton*>(QStringLiteral(\"toggleHandler\"))) {\n    connect(handlerDock_, &QDockWidget::visibilityChanged, handlerButton, &QPushButton::setChecked);\n  }\n  if (QPushButton* consoleButton = findChild<QPushButton*>(QStringLiteral(\"toggleConsole\"))) {\n    connect(consoleDockWidget_, &QDockWidget::visibilityChanged, consoleButton, &QPushButton::setChecked);\n  }\n  if (QPushButton* simButton = findChild<QPushButton*>(QStringLiteral(\"toggleSim\"))) {\n    connect(simDockWidget_, &QDockWidget::visibilityChanged, simButton, &QPushButton::setChecked);\n  }\n  connect(editors_, &EditorTabs::bufferChanged, this, [this] {\n    const CodeEditor* editor = editors_->currentEditor();\n    sim_->setProgram(editor == nullptr ? QStringLiteral(\"buffer\") : editor->title(), editors_->currentText());\n  });\n  connect(editors_, &EditorTabs::editorActivated, this, [this](CodeEditor* editor) {\n    if (editor == nullptr) {\n      return;\n    }\n    sim_->setProgram(editor->title(), editor->toPlainText());\n  });\n}\n\nvoid MainWindow::registerIdeCommands() {\n  console_->registerCommand(QStringLiteral(\"mode\"), QStringLiteral(\"Show or set the workspace mode\"),\n                            [this](const QStringList& args) {\n                              if (args.isEmpty()) {\n                                return activeId_;\n                              }\n                              if (!setActiveMode(args.first())) {\n                                return QStringLiteral(\"unknown mode: \") + args.first();\n                              }\n                              return activeId_;\n                            });\n  console_->registerCommand(QStringLiteral(\"tabs\"), QStringLiteral(\"Count open editor tabs\"), [this](const QStringList&) {\n    return QString::number(editors_->count()) + QStringLiteral(\" tab(s)\");\n  });\n  console_->registerCommand(QStringLiteral(\"split\"), QStringLiteral(\"Toggle the split editor\"), [this](const QStringList& args) {\n    if (!splitAllowed_) {\n      return QStringLiteral(\"split editors are off in this mode\");\n    }\n    const bool on = args.isEmpty() ? !splitEditors_->isVisible() : args.first() != QStringLiteral(\"off\");\n    setSplit(on);\n    return on ? QStringLiteral(\"split on\") : QStringLiteral(\"split off\");\n  });\n  console_->registerCommand(QStringLiteral(\"lsp\"), QStringLiteral(\"Language server commands\"),\n                            [this](const QStringList& args) { return runLsp(args); });\n  console_->registerCommand(QStringLiteral(\"dap\"), QStringLiteral(\"Debug adapter commands\"),\n                            [this](const QStringList& args) { return runDap(args); });\n  console_->registerCommand(QStringLiteral(\"build\"), QStringLiteral(\"Configure and build the project\"),\n                            [this](const QStringList& args) { return runBuild(args); });\n  console_->registerCommand(QStringLiteral(\"sign\"), QStringLiteral(\"SHA-256 sign the editor or a text payload\"),\n                            [this](const QStringList& args) { return runSign(args); });\n  console_->registerCommand(QStringLiteral(\"self\"), QStringLiteral(\"Rebuild, sign, and apply this IDE\"),\n                            [this](const QStringList& args) { return runSelf(args); });\n  console_->registerCommand(QStringLiteral(\"journal\"), QStringLiteral(\"Export the debate transcript\"),\n                            [this](const QStringList& args) { return runJournal(args); });\n  console_->registerCommand(QStringLiteral(\"sim\"), QStringLiteral(\"Run the editor or a debate patch in the guest\"),\n                            [this](const QStringList& args) { return runSim(args); });\n  console_->registerCommand(QStringLiteral(\"brain\"), QStringLiteral(\"Cass Brain memory\"),\n                            [this](const QStringList& args) { return runBrain(args); });\n  console_->registerCommand(QStringLiteral(\"settings\"), QStringLiteral(\"Open the settings hub\"), [this](const QStringList&) {\n    openSettings();\n    return QStringLiteral(\"settings\");\n  });\n}\n\nvoid MainWindow::refreshStatus() {\n  if (statusLabel_ == nullptr) {\n    return;\n  }\n  QString language = QStringLiteral(\"text\");\n  QString position = QStringLiteral(\"1:1\");\n  if (const CodeEditor* editor = editors_->currentEditor()) {\n    language = editor->language();\n    position = QString::number(editor->currentLine()) + QLatin1Char(':') + QString::number(editor->currentColumn());\n  }\n  statusLabel_->setText(activeId_ + QStringLiteral(\"    \") + language + QStringLiteral(\"    \") + position +\n                        QStringLiteral(\"    lsp \") + (lsp_->isRunning() ? QStringLiteral(\"up\") : QStringLiteral(\"idle\")) +\n                        QStringLiteral(\"    dap \") + (dap_->isRunning() ? QStringLiteral(\"up\") : QStringLiteral(\"idle\")) +\n                        QStringLiteral(\"    build \") + build_->stateName() + QStringLiteral(\"    sign \") +\n                        (signingEnabled_ ? signer_.statusLine() : QStringLiteral(\"off\")) + QStringLiteral(\"    self \") +\n                        (selfEnabled_ && self_ != nullptr ? self_->stateName() : QStringLiteral(\"off\")) +\n                        QStringLiteral(\"    \") + QString::number(editors_->count()) + QStringLiteral(\" tabs\"));\n}\n\nvoid MainWindow::openProjectFile(const QString& path) {\n  QString error;\n  EditorTabs* target = splitEditors_->isVisible() && splitEditors_->hasFocus() ? splitEditors_ : editors_;\n  if (target->openPath(path, &error) == nullptr) {\n    console_->append(ConsoleLevel::Error, error.isEmpty() ? QStringLiteral(\"could not open \") + path : error);\n    return;\n  }\n  console_->append(ConsoleLevel::Ok, QStringLiteral(\"opened \") + path);\n}\n\nvoid MainWindow::openLocation(const QString& path, int line, int column) {\n  const QString full = QFileInfo(path).isAbsolute() || project_->root().isEmpty()\n                           ? path\n                           : QDir(project_->root()).absoluteFilePath(path);\n  openProjectFile(full);\n  if (!editors_->goToCurrent(line, column)) {\n    console_->append(ConsoleLevel::Error, QStringLiteral(\"no editor\"));\n  }\n}\n\nvoid MainWindow::setSplit(bool on) {\n  if (on && !splitAllowed_) {\n    on = false;\n  }\n  splitEditors_->setVisible(on);\n  if (splitButton_ != nullptr) {\n    splitButton_->setChecked(on);\n  }\n  if (on && splitEditors_->count() == 0) {\n    splitEditors_->openBuffer(QStringLiteral(\"split.cpp\"),\n                              QStringLiteral(\"// Split editor.\\n\"), QStringLiteral(\"cpp\"), {});\n  }\n}\n\nQString MainWindow::runBuild(const QStringList& args) {\n  if (args.size() == 1 && args.first() == QStringLiteral(\"status\")) {\n    return QStringLiteral(\"build \") + build_->stateName();\n  }\n  if (!buildEnabled_) {\n    return QStringLiteral(\"build is off in this mode\");\n  }\n  if (args.size() == 1 && args.first() == QStringLiteral(\"stop\")) {\n    build_->cancel();\n    return QStringLiteral(\"build stopped\");\n  }\n  if (args.size() == 1 && args.first() == QStringLiteral(\"break\")) {\n    build_->replay({QStringLiteral(\"-- Configuring /dev/null: Symphony\"),\n                    QStringLiteral(\"-- Build files have been written to: build\"),\n                    QStringLiteral(\"[1/2] Building CXX object CMakeFiles/devnull-symphony.dir/src/window/MainWindow.cpp.o\"),\n                    QStringLiteral(\"src/window/MainWindow.cpp:48:12: error: 'BuildRunner' was not declared in this scope\"),\n                    QStringLiteral(\"ninja: build stopped: subcommand failed.\")});\n    return build_->stateName();\n  }\n  if (!args.isEmpty() && args.first() == QStringLiteral(\"clean\")) {\n    if (args.size() > 1) {\n      return QStringLiteral(\"usage: build clean\");\n    }\n    QString error;\n    if (!build_->clean(&error)) {\n      return error;\n    }\n    return QStringLiteral(\"clean started\");\n  }\n  QString error;\n  if (!build_->start(args, &error)) {\n    return error;\n  }\n  return QStringLiteral(\"build started\");\n}\n\nQString MainWindow::editorLabel() const {\n  const CodeEditor* editor = editors_ == nullptr ? nullptr : editors_->currentEditor();\n  if (editor == nullptr) {\n    return {};\n  }\n  if (!editor->filePath().isEmpty()) {\n    return editor->filePath();\n  }\n  if (!editor->title().isEmpty()) {\n    return editor->title();\n  }\n  return QStringLiteral(\"editor\");\n}\n\nQString MainWindow::runSign(const QStringList& args) {\n  if (!args.isEmpty() && args.first() == QStringLiteral(\"status\")) {\n    return signingEnabled_ ? QStringLiteral(\"sign \") + signer_.statusLine() : QStringLiteral(\"sign off\");\n  }\n  if (!signingEnabled_) {\n    return QStringLiteral(\"signing is off in this mode\");\n  }\n  if (args.isEmpty()) {\n    CodeEditor* editor = editors_->currentEditor();\n    if (editor == nullptr) {\n      return QStringLiteral(\"no editor\");\n    }\n    QString error;\n    if (!signer_.sign(editorLabel(), editor->toPlainText().toUtf8(), QStringLiteral(\"editor\"), &error)) {\n      return error;\n    }\n    refreshStatus();\n    return signer_.format();\n  }\n  const QString sub = args.first();\n  if (sub == QStringLiteral(\"verify\")) {\n    if (signer_.hex().isEmpty()) {\n      return QStringLiteral(\"nothing signed\");\n    }\n    if (signer_.source() == QStringLiteral(\"text\")) {\n      return signer_.verify(signer_.payload());\n    }\n    CodeEditor* editor = editors_->currentEditor();\n    if (editor == nullptr || editorLabel() != signer_.label()) {\n      return QStringLiteral(\"signature mismatch\");\n    }\n    return signer_.verify(editor->toPlainText().toUtf8());\n  }\n  if (sub == QStringLiteral(\"text\")) {\n    if (args.size() < 2) {\n      return QStringLiteral(\"usage: sign text <payload>\");\n    }\n    QString error;\n    const QString text = args.mid(1).join(QLatin1Char(' '));\n    if (!signer_.sign(QStringLiteral(\"text\"), text.toUtf8(), QStringLiteral(\"text\"), &error)) {\n      return error;\n    }\n    refreshStatus();\n    return signer_.format();\n  }\n  return QStringLiteral(\"usage: sign [text <payload>|verify|status]\");\n}\n\nQString MainWindow::runSelf(const QStringList& args) {\n  const QString sub = args.isEmpty() ? QStringLiteral(\"build\") : args.first();\n  if (sub == QStringLiteral(\"status\")) {\n    if (!selfEnabled_) {\n      return QStringLiteral(\"self compiler is off in this mode\");\n    }\n    return QStringLiteral(\"self \") + self_->stateName();\n  }\n  if (!selfEnabled_) {\n    return QStringLiteral(\"self compiler is off in this mode\");\n  }\n  if (args.size() > 1) {\n    return QStringLiteral(\"usage: self status|plan|build|apply|stop|rollback\");\n  }\n  if (sub == QStringLiteral(\"plan\")) {\n    return self_->planText();\n  }\n  if (sub == QStringLiteral(\"stop\")) {\n    if (!self_->isBusy()) {\n      return QStringLiteral(\"self compiler is idle\");\n    }\n    self_->cancel();\n    return {};\n  }\n  const auto gateEditor = editors_->currentEditor();\n  const int problems = gateEditor == nullptr ? 0 : braceProblems(gateEditor->toPlainText());\n  const bool jsonOk = modes_.value(QStringLiteral(\"modes\")).isArray() &&\n                      !modes_.value(QStringLiteral(\"modes\")).toArray().isEmpty() &&\n                      selectors_.value(QStringLiteral(\"providers\")).isArray() &&\n                      !selectors_.value(QStringLiteral(\"providers\")).toArray().isEmpty();\n  self_->setApplyGate(problems, jsonOk);\n  if (sub == QStringLiteral(\"apply\")) {\n    QString error;\n    if (!self_->apply(&error)) {\n      return error;\n    }\n    return {};\n  }\n  if (sub == QStringLiteral(\"rollback\")) {\n    QByteArray restored;\n    QString error;\n    if (!self_->rollback(&restored, &error)) {\n      return error;\n    }\n    if (CodeEditor* editor = editors_->currentEditor()) {\n      editor->setPlainText(QString::fromUtf8(restored));\n    }\n    return QStringLiteral(\"rolled back \") + self_->lkgLabel() + QStringLiteral(\"  \") + self_->lkgDigest().left(12);\n  }\n  if (sub == QStringLiteral(\"build\")) {\n    if (CodeEditor* editor = editors_->currentEditor()) {\n      const QByteArray bytes = editor->toPlainText().toUtf8();\n      self_->snapshotLkg(editor->title(), bytes);\n      const QString hex = Sha256::hex(Sha256::hash(bytes));\n      console_->append(ConsoleLevel::Info, QStringLiteral(\"lkg snapshot \") + hex.left(12) + QStringLiteral(\"  \") + editor->title());\n    }\n    QString error;\n    if (!self_->start(&error)) {\n      return error;\n    }\n    return QStringLiteral(\"self compiler started\");\n  }\n  return QStringLiteral(\"usage: self status|plan|build|apply|stop|rollback\");\n}\n\nQString MainWindow::runSim(const QStringList& args) {\n  if (sim_ == nullptr) {\n    return QStringLiteral(\"no guest\");\n  }\n  const QString sub = args.isEmpty() ? QStringLiteral(\"status\") : args.first();\n  if (sub == QStringLiteral(\"status\")) {\n    return QStringLiteral(\"sim \") + sim_->verdict() + (sim_->previewing() ? QStringLiteral(\" trial\") : QString());\n  }\n  if (args.size() > 1) {\n    return QStringLiteral(\"usage: sim status|run|trial\");\n  }\n  if (sub == QStringLiteral(\"run\")) {\n    sim_->clearPreview();\n    if (simDockWidget_ != nullptr) {\n      simDockWidget_->show();\n    }\n    CodeEditor* editor = editors_->currentEditor();\n    if (editor == nullptr) {\n      sim_->setProgram(QStringLiteral(\"buffer\"), QString());\n    } else {\n      sim_->setProgram(editor->title(), editor->toPlainText());\n    }\n    return QStringLiteral(\"sim \") + sim_->verdict();\n  }\n  if (sub == QStringLiteral(\"trial\")) {\n    const QString code = handler_ == nullptr || handler_->engine() == nullptr ? QString() : handler_->engine()->snapshot().finalCode;\n    if (code.trimmed().isEmpty()) {\n      return QStringLiteral(\"no patch\");\n    }\n    if (simDockWidget_ != nullptr) {\n      simDockWidget_->show();\n    }\n    const QString title = editors_->currentEditor() == nullptr ? QStringLiteral(\"buffer\") : editors_->currentEditor()->title();\n    sim_->preview(title, code);\n    return QStringLiteral(\"sim \") + sim_->verdict() + QStringLiteral(\" trial\");\n  }\n  return QStringLiteral(\"usage: sim status|run|trial\");\n}\n\nQString MainWindow::runJournal(const QStringList& args) {\n  if (handler_ == nullptr || handler_->engine() == nullptr) {\n    return QStringLiteral(\"no debate\");\n  }\n  const OrchestratorSnapshot snap = handler_->engine()->snapshot();\n  QString finalCode = snap.finalCode;\n  QByteArray bytes = finalCode.toUtf8();\n  if (CodeEditor* editor = editors_->currentEditor()) {\n    bytes = editor->toPlainText().toUtf8();\n    if (finalCode.isEmpty()) {\n      finalCode = editor->toPlainText();\n    }\n  }\n  const QString hash = Sha256::hex(Sha256::hash(bytes));\n  const bool asJson = !args.isEmpty() && args.first() == QStringLiteral(\"json\");\n  const JournalText doc = renderJournal(activeId_, snap.task, snap.turns, finalCode, hash);\n  const QString body = asJson ? doc.json : doc.markdown;\n  const QString root = project_ == nullptr ? QString() : project_->root();\n  if (!root.isEmpty()) {\n    QFile file(QDir(root).filePath(asJson ? QStringLiteral(\"symphony-journal.json\") : QStringLiteral(\"symphony-journal.md\")));\n    if (file.open(QIODevice::WriteOnly | QIODevice::Truncate)) {\n      file.write(body.toUtf8());\n    }\n  }\n  return QStringLiteral(\"wrote symphony-journal.\") + (asJson ? QStringLiteral(\"json\\n\") : QStringLiteral(\"md\\n\")) + body.left(1200);\n}\n\nQString MainWindow::runLsp(const QStringList& args) {\n  if (args.isEmpty()) {\n    return QStringLiteral(\"usage: lsp status|initialize|initialized|open|change|hover|complete|definition|shutdown|exit|start|stop|cancel\");\n  }\n  const QString command = args.first();\n  if (command == QStringLiteral(\"status\")) {\n    if (!lsp_->isRunning()) {\n      return QStringLiteral(\"lsp idle  pending \") + QString::number(lsp_->pendingCount());\n    }\n    return QStringLiteral(\"lsp running \") + lsp_->program() + QStringLiteral(\"  pending \") +\n           QString::number(lsp_->pendingCount());\n  }\n  if (!lspEnabled_) {\n    return QStringLiteral(\"lsp is off in this mode\");\n  }\n  if (command == QStringLiteral(\"start\")) {\n    if (args.size() < 2) {\n      return QStringLiteral(\"usage: lsp start <program> [args]\");\n    }\n    QString error;\n    if (!lsp_->start(args.at(1), args.mid(2), &error)) {\n      return error;\n    }\n    return QStringLiteral(\"lsp start \") + args.at(1);\n  }\n  if (command == QStringLiteral(\"stop\")) {\n    lsp_->stop();\n    return QStringLiteral(\"lsp stopped\");\n  }\n  if (command == QStringLiteral(\"initialize\")) {\n    const QString root = project_->root().isEmpty() ? QStringLiteral(\"file:///\") : fileUri(project_->root());\n    const qint64 id = lsp_->initialize(root);\n    return QStringLiteral(\"lsp initialize #\") + QString::number(id);\n  }\n  if (command == QStringLiteral(\"initialized\")) {\n    lsp_->initialized();\n    return QStringLiteral(\"lsp initialized\");\n  }\n  if (command == QStringLiteral(\"open\") || command == QStringLiteral(\"change\")) {\n    CodeEditor* editor = editors_->currentEditor();\n    if (editor == nullptr) {\n      return QStringLiteral(\"no editor\");\n    }\n    const QString uri = editorUri();\n    if (command == QStringLiteral(\"open\")) {\n      lsp_->didOpen(uri, editor->language(), 1, editor->toPlainText());\n      return QStringLiteral(\"lsp didOpen \") + uri;\n    }\n    lsp_->didChange(uri, 2, editor->toPlainText());\n    return QStringLiteral(\"lsp didChange \") + uri;\n  }\n  if (command == QStringLiteral(\"hover\") || command == QStringLiteral(\"complete\") ||\n      command == QStringLiteral(\"definition\")) {\n    CodeEditor* editor = editors_->currentEditor();\n    if (editor == nullptr) {\n      return QStringLiteral(\"no editor\");\n    }\n    int line = editor->currentLine() - 1;\n    int character = qMax(0, editor->currentColumn() - 1);\n    if (args.size() >= 3) {\n      bool lineOk = false;\n      bool columnOk = false;\n      line = args.at(1).toInt(&lineOk) - 1;\n      character = args.at(2).toInt(&columnOk) - 1;\n      if (!lineOk || !columnOk) {\n        return QStringLiteral(\"usage: lsp \") + command + QStringLiteral(\" [line column]\");\n      }\n    }\n    const QString method = command == QStringLiteral(\"hover\")\n                               ? QStringLiteral(\"textDocument/hover\")\n                               : command == QStringLiteral(\"complete\") ? QStringLiteral(\"textDocument/completion\")\n                                                                      : QStringLiteral(\"textDocument/definition\");\n    QJsonObject params{{QStringLiteral(\"textDocument\"), QJsonObject{{QStringLiteral(\"uri\"), editorUri()}}},\n                       {QStringLiteral(\"position\"),\n                        QJsonObject{{QStringLiteral(\"line\"), line}, {QStringLiteral(\"character\"), character}}}};\n    qint64 id = 0;\n    const QByteArray framed = lsp_->previewRequest(method, params, &id);\n    return describeFrame(QStringLiteral(\"lsp \") + method + QStringLiteral(\" #\") + QString::number(id), framed);\n  }\n  if (command == QStringLiteral(\"shutdown\")) {\n    const qint64 id = lsp_->shutdown();\n    return QStringLiteral(\"lsp shutdown #\") + QString::number(id);\n  }\n  if (command == QStringLiteral(\"exit\")) {\n    lsp_->exitNotify();\n    return QStringLiteral(\"lsp exit\");\n  }\n  if (command == QStringLiteral(\"cancel\")) {\n    if (args.size() < 2) {\n      return QStringLiteral(\"usage: lsp cancel <id>\");\n    }\n    lsp_->cancel(args.at(1).toLongLong());\n    return QStringLiteral(\"lsp cancel \") + args.at(1);\n  }\n  return QStringLiteral(\"unknown lsp command: \") + command;\n}\n\nQString MainWindow::runDap(const QStringList& args) {\n  if (args.isEmpty()) {\n    return QStringLiteral(\n        \"usage: dap status|initialize|launch|attach|break|configured|threads|stack|scopes|vars|continue|next|in|out|pause|disconnect|start|stop\");\n  }\n  const QString command = args.first();\n  if (command == QStringLiteral(\"status\")) {\n    if (!dap_->isRunning()) {\n      return QStringLiteral(\"dap idle  pending \") + QString::number(dap_->pendingCount());\n    }\n    return QStringLiteral(\"dap running \") + dap_->program();\n  }\n  if (!dapEnabled_) {\n    return QStringLiteral(\"dap is off in this mode\");\n  }\n  if (command == QStringLiteral(\"start\")) {\n    if (args.size() < 2) {\n      return QStringLiteral(\"usage: dap start <program> [args]\");\n    }\n    QString error;\n    if (!dap_->start(args.at(1), args.mid(2), &error)) {\n      return error;\n    }\n    return QStringLiteral(\"dap start \") + args.at(1);\n  }\n  if (command == QStringLiteral(\"stop\")) {\n    dap_->stop();\n    return QStringLiteral(\"dap stopped\");\n  }\n  if (command == QStringLiteral(\"initialize\")) {\n    const int seq = dap_->initialize(QStringLiteral(\"symphony\"));\n    return QStringLiteral(\"dap initialize #\") + QString::number(seq);\n  }\n  if (command == QStringLiteral(\"launch\") || command == QStringLiteral(\"attach\")) {\n    QJsonObject arguments{{QStringLiteral(\"noDebug\"), false}};\n    if (args.size() > 1) {\n      arguments.insert(QStringLiteral(\"program\"), args.mid(1).join(QLatin1Char(' ')));\n    }\n    const int seq = command == QStringLiteral(\"launch\") ? dap_->launch(arguments) : dap_->attach(arguments);\n    return QStringLiteral(\"dap \") + command + QStringLiteral(\" #\") + QString::number(seq);\n  }\n  if (command == QStringLiteral(\"break\")) {\n    CodeEditor* editor = editors_->currentEditor();\n    if (editor == nullptr) {\n      return QStringLiteral(\"no editor\");\n    }\n    bool ok = false;\n    const int line = args.size() > 1 ? args.at(1).toInt(&ok) : editor->currentLine();\n    if (args.size() > 1 && !ok) {\n      return QStringLiteral(\"usage: dap break <line>\");\n    }\n    const QString path = editor->filePath().isEmpty() ? editor->title() : editor->filePath();\n    const int seq = dap_->setBreakpoints(path, {line});\n    return QStringLiteral(\"dap setBreakpoints #\") + QString::number(seq) + QStringLiteral(\" \") + path +\n           QStringLiteral(\":\") + QString::number(line);\n  }\n  if (command == QStringLiteral(\"configured\")) {\n    return QStringLiteral(\"dap configurationDone #\") + QString::number(dap_->configurationDone());\n  }\n  if (command == QStringLiteral(\"threads\")) {\n    return QStringLiteral(\"dap threads #\") + QString::number(dap_->threads());\n  }\n  if (command == QStringLiteral(\"stack\")) {\n    const int threadId = args.size() > 1 ? args.at(1).toInt() : 1;\n    return QStringLiteral(\"dap stackTrace #\") + QString::number(dap_->stackTrace(threadId));\n  }\n  if (command == QStringLiteral(\"scopes\")) {\n    const int frameId = args.size() > 1 ? args.at(1).toInt() : 0;\n    return QStringLiteral(\"dap scopes #\") + QString::number(dap_->scopes(frameId));\n  }\n  if (command == QStringLiteral(\"vars\")) {\n    const int ref = args.size() > 1 ? args.at(1).toInt() : 1;\n    return QStringLiteral(\"dap variables #\") + QString::number(dap_->variables(ref));\n  }\n  if (command == QStringLiteral(\"continue\")) {\n    const int threadId = args.size() > 1 ? args.at(1).toInt() : 1;\n    return QStringLiteral(\"dap continue #\") + QString::number(dap_->continueThread(threadId));\n  }\n  if (command == QStringLiteral(\"next\") || command == QStringLiteral(\"in\") || command == QStringLiteral(\"out\") ||\n      command == QStringLiteral(\"pause\")) {\n    const int threadId = args.size() > 1 ? args.at(1).toInt() : 1;\n    int seq = 0;\n    if (command == QStringLiteral(\"next\")) {\n      seq = dap_->next(threadId);\n    } else if (command == QStringLiteral(\"in\")) {\n      seq = dap_->stepIn(threadId);\n    } else if (command == QStringLiteral(\"out\")) {\n      seq = dap_->stepOut(threadId);\n    } else {\n      seq = dap_->pause(threadId);\n    }\n    return QStringLiteral(\"dap \") + command + QStringLiteral(\" #\") + QString::number(seq);\n  }\n  if (command == QStringLiteral(\"disconnect\")) {\n    return QStringLiteral(\"dap disconnect #\") + QString::number(dap_->disconnect(true));\n  }\n  return QStringLiteral(\"unknown dap command: \") + command;\n}\n\nQString MainWindow::describeFrame(const QString& label, const QByteArray& framed) const {\n  const int splitAt = framed.indexOf(\"\\r\\n\\r\\n\");\n  const int size = splitAt < 0 ? framed.size() : framed.size() - (splitAt + 4);\n  QString text = label + QStringLiteral(\"  \") + QString::number(size) + QStringLiteral(\" bytes\");\n  if (inspect_) {\n    text += QLatin1Char('\\n');\n    text += QString::fromUtf8(framed);\n  }\n  return text;\n}\n\nQString MainWindow::editorUri() const {\n  const CodeEditor* editor = editors_->currentEditor();\n  if (editor == nullptr) {\n    return QStringLiteral(\"untitled:scratch.cpp\");\n  }\n  if (!editor->filePath().isEmpty()) {\n    return fileUri(editor->filePath());\n  }\n  return QStringLiteral(\"untitled:\") + editor->title();\n}\n\nQJsonObject MainWindow::modeObject(const QString& modeId) const {\n  for (const QJsonValue& value : modes_.value(QStringLiteral(\"modes\")).toArray()) {\n    const QJsonObject mode = value.toObject();\n    if (mode.value(QStringLiteral(\"id\")).toString() == modeId) {\n      return mode;\n    }\n  }\n  return {};\n}\n\nCablaView MainWindow::cablaView() const {\n  const QJsonObject ui = modeObject(activeId_).value(QStringLiteral(\"ui\")).toObject();\n  CablaView view;\n  view.modeId = activeId_;\n  view.signing = ui.value(QStringLiteral(\"sha256Signing\")).toBool();\n  view.selfCompiler = ui.value(QStringLiteral(\"selfCompiler\")).toBool();\n  view.inject = ui.value(QStringLiteral(\"domInjector\")).toBool();\n  view.design = ui.value(QStringLiteral(\"designCanvas\")).toBool();\n  view.pulse = ui.value(QStringLiteral(\"neuralPulse\")).toBool();\n  return view;\n}\n\nvoid MainWindow::openSettings() {\n  SettingsDialog dialog(&settings_, activeId_ == QStringLiteral(\"developer\"), this);\n  dialog.exec();\n}\n\nvoid MainWindow::fillPalette() {\n  QVector<PaletteCommand> commands;\n  const auto add = [&](const QString& id, const QString& group, const QString& label) {\n    commands.push_back(PaletteCommand{id, group, label});\n  };\n  for (const QJsonValue& value : modes_.value(QStringLiteral(\"modes\")).toArray()) {\n    const QJsonObject mode = value.toObject();\n    add(QStringLiteral(\"mode:\") + mode.value(QStringLiteral(\"id\")).toString(), QStringLiteral(\"Mode\"),\n        mode.value(QStringLiteral(\"name\")).toString());\n  }\n  add(QStringLiteral(\"settings\"), QStringLiteral(\"View\"), QStringLiteral(\"Settings\"));\n  add(QStringLiteral(\"brain\"), QStringLiteral(\"View\"), QStringLiteral(\"Cass Brain\"));\n  if (designAllowed_) {\n    add(QStringLiteral(\"design\"), QStringLiteral(\"View\"), QStringLiteral(\"Design canvas\"));\n  }\n  add(QStringLiteral(\"build\"), QStringLiteral(\"Run\"), QStringLiteral(\"Build\"));\n  add(QStringLiteral(\"sign\"), QStringLiteral(\"Run\"), QStringLiteral(\"Sign buffer\"));\n  add(QStringLiteral(\"self\"), QStringLiteral(\"Run\"), QStringLiteral(\"Self rebuild\"));\n  add(landAsDiff_ ? QStringLiteral(\"land-off\") : QStringLiteral(\"land-on\"), QStringLiteral(\"Run\"),\n      landAsDiff_ ? QStringLiteral(\"Land in a tab\") : QStringLiteral(\"Land as diff\"));\n  if (palette_ != nullptr) {\n    palette_->setCommands(commands);\n  }\n}\n\nvoid MainWindow::openPalette() {\n  fillPalette();\n  if (palette_ != nullptr) {\n    palette_->openPalette();\n  }\n}\n\nQString MainWindow::runBrain(const QStringList& args) {\n  const QString sub = args.isEmpty() ? QStringLiteral(\"status\") : args.first();\n  if (sub == QStringLiteral(\"status\")) {\n    return brain_.status();\n  }\n  if (sub == QStringLiteral(\"train\")) {\n    const CablaDecision decision = cablaAllow(QStringLiteral(\"operator\"), cablaView(), QStringLiteral(\"brain-train\"));\n    if (!decision.allowed) {\n      return decision.reason;\n    }\n    const CodeEditor* editor = editors_->currentEditor();\n    QVector<QPair<QString, QString>> pieces;\n    if (editor != nullptr) {\n      pieces.push_back({editor->title(), editor->toPlainText()});\n    }\n    if (pieces.isEmpty()) {\n      return QStringLiteral(\"nothing to train\");\n    }\n    const QString trained = brain_.train(pieces);\n    if (brainDock_ != nullptr && editor != nullptr) {\n      brainDock_->setBuffer(editor->toPlainText(), QString(), editor->currentLine());\n    }\n    return trained;\n  }\n  if (sub == QStringLiteral(\"recall\")) {\n    const QString query = args.mid(1).join(QLatin1Char(' '));\n    const QString needle = query.isEmpty() && editors_->currentEditor() != nullptr ? editors_->currentText().left(80) : query;\n    const QVector<RecallHit> hits = brain_.recall(needle, 3);\n    if (hits.isEmpty()) {\n      return QStringLiteral(\"recall empty\");\n    }\n    QStringList lines;\n    for (const RecallHit& hit : hits) {\n      lines.push_back(hit.source + QLatin1Char(' ') + QString::number(hit.score, 'f', 2) + QLatin1Char(' ') + hit.text);\n    }\n    return lines.join(QLatin1Char('\\n'));\n  }\n  if (sub == QStringLiteral(\"reset\")) {\n    const CablaDecision decision = cablaAllow(QStringLiteral(\"operator\"), cablaView(), QStringLiteral(\"brain-reset\"));\n    if (!decision.allowed) {\n      return decision.reason;\n    }\n    return brain_.reset();\n  }\n  if (sub == QStringLiteral(\"dock\")) {\n    if (brainDockWidget_ != nullptr) {\n      brainDockWidget_->show();\n    }\n    return QStringLiteral(\"brain dock\");\n  }\n  if (sub == QStringLiteral(\"pulse\")) {\n    const CablaDecision decision = cablaAllow(QStringLiteral(\"operator\"), cablaView(), QStringLiteral(\"neural-pulse\"));\n    if (!decision.allowed) {\n      return decision.reason;\n    }\n    const QString note = pulseLine(handler_->engine()->task());\n    handler_->engine()->setPulse(note);\n    return note;\n  }\n  return QStringLiteral(\"usage: brain status|train|recall <query>|reset|dock|pulse\");\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/build/BuildRunner.h",
		body: "#pragma once\n\n#include <QObject>\n#include <QString>\n#include <QStringList>\n#include <QVector>\n\nclass QProcess;\n\nnamespace symphony {\n\nenum class BuildState {\n  Idle,\n  Configuring,\n  Building,\n  Succeeded,\n  Failed,\n  Cancelled,\n};\n\nenum class DiagnosticSeverity {\n  Error,\n  Warning,\n  Note,\n};\n\nstruct BuildDiagnostic {\n  QString file;\n  int line = 0;\n  int column = 1;\n  DiagnosticSeverity severity = DiagnosticSeverity::Error;\n  QString message;\n  QString raw;\n};\n\nstruct BuildPlan {\n  QString buildDir;\n  QString configureProgram;\n  QStringList configureArgs;\n  QString buildProgram;\n  QStringList buildArgs;\n  QStringList cleanArgs;\n  QString target;\n};\n\n// Non-blocking CMake configure + build. Compiler lines are parsed into\n// diagnostics the editor can open. replay() feeds a log without a process.\nclass BuildRunner : public QObject {\n  Q_OBJECT\n\n public:\n  explicit BuildRunner(QObject* parent = nullptr);\n  ~BuildRunner() override;\n\n  void setProjectRoot(const QString& root);\n  [[nodiscard]] QString projectRoot() const;\n  void setBuildType(const QString& type);\n  void setFlagsAllowed(bool allowed);\n  [[nodiscard]] bool flagsAllowed() const;\n\n  [[nodiscard]] BuildPlan plan(const QStringList& userArgs) const;\n  [[nodiscard]] bool start(const QStringList& userArgs, QString* error);\n  [[nodiscard]] bool clean(QString* error);\n  void cancel();\n  void replay(const QStringList& lines);\n\n  [[nodiscard]] BuildState state() const;\n  [[nodiscard]] QString stateName() const;\n  [[nodiscard]] bool isBusy() const;\n  [[nodiscard]] QVector<BuildDiagnostic> diagnostics() const;\n\n  [[nodiscard]] static bool parseDiagnostic(const QString& line, BuildDiagnostic* out);\n  [[nodiscard]] static QString severityName(DiagnosticSeverity severity);\n\n signals:\n  void stateChanged(int state);\n  void outputLine(int level, const QString& text);\n  void diagnosticFound(const QString& file, int line, int column, const QString& message);\n  void finished(bool success, const QString& summary);\n\n private:\n  [[nodiscard]] QStringList acceptFlags(const QStringList& userArgs, QString* error) const;\n  void launch(const QString& program, const QStringList& arguments);\n  void noteLine(const QString& line);\n  void setState(BuildState state);\n  void onReadyRead();\n  void onFinished(int code);\n  void onStartError();\n\n  QProcess* process_ = nullptr;\n  QByteArray buffer_;\n  QString root_;\n  QString buildType_ = QStringLiteral(\"Release\");\n  bool flagsAllowed_ = false;\n  bool stopRequested_ = false;\n  bool cleanOnly_ = false;\n  bool configuring_ = true;\n  BuildState state_ = BuildState::Idle;\n  BuildPlan plan_;\n  QVector<BuildDiagnostic> diagnostics_;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/build/BuildRunner.cpp",
		body: "#include \"build/BuildRunner.h\"\n\n#include <QDir>\n#include <QProcess>\n#include <QRegularExpression>\n\nnamespace symphony {\nnamespace {\n\nint levelFor(DiagnosticSeverity severity) {\n  if (severity == DiagnosticSeverity::Error) {\n    return 3;\n  }\n  if (severity == DiagnosticSeverity::Warning) {\n    return 2;\n  }\n  return 0;\n}\n\n}  // namespace\n\nBuildRunner::BuildRunner(QObject* parent) : QObject(parent) {\n  process_ = new QProcess(this);\n  process_->setProcessChannelMode(QProcess::SeparateChannels);\n  connect(process_, &QProcess::readyReadStandardOutput, this, &BuildRunner::onReadyRead);\n  connect(process_, &QProcess::readyReadStandardError, this, &BuildRunner::onReadyRead);\n  connect(process_, &QProcess::finished, this, [this](int code, QProcess::ExitStatus) { onFinished(code); });\n  connect(process_, &QProcess::errorOccurred, this, [this](QProcess::ProcessError error) {\n    if (error == QProcess::FailedToStart) {\n      onStartError();\n    }\n  });\n}\n\nBuildRunner::~BuildRunner() {\n  stopRequested_ = true;\n  if (process_->state() != QProcess::NotRunning) {\n    process_->kill();\n    process_->waitForFinished(200);\n  }\n}\n\nvoid BuildRunner::setProjectRoot(const QString& root) {\n  root_ = root.isEmpty() ? QString() : QDir(root).absolutePath();\n}\n\nQString BuildRunner::projectRoot() const {\n  return root_;\n}\n\nvoid BuildRunner::setBuildType(const QString& type) {\n  buildType_ = type.trimmed().isEmpty() ? QStringLiteral(\"Release\") : type.trimmed();\n}\n\nvoid BuildRunner::setFlagsAllowed(bool allowed) {\n  flagsAllowed_ = allowed;\n}\n\nbool BuildRunner::flagsAllowed() const {\n  return flagsAllowed_;\n}\n\nQStringList BuildRunner::acceptFlags(const QStringList& userArgs, QString* error) const {\n  QStringList flags;\n  for (const QString& arg : userArgs) {\n    if (!arg.startsWith(QStringLiteral(\"-D\")) && !arg.startsWith(QStringLiteral(\"-W\"))) {\n      if (error != nullptr) {\n        *error = QStringLiteral(\"unknown build argument: \") + arg;\n      }\n      return {};\n    }\n    if (!flagsAllowed_) {\n      if (error != nullptr) {\n        *error = QStringLiteral(\"compiler flags are off in this mode\");\n      }\n      return {};\n    }\n    flags.push_back(arg);\n  }\n  return flags;\n}\n\nBuildPlan BuildRunner::plan(const QStringList& userArgs) const {\n  QString ignored;\n  const QStringList flags = acceptFlags(userArgs, &ignored);\n  BuildPlan plan;\n  const QString root = root_.isEmpty() ? QStringLiteral(\".\") : root_;\n  plan.buildDir = QDir(root).filePath(QStringLiteral(\"build\"));\n  plan.target = QStringLiteral(\"devnull-symphony\");\n  plan.configureProgram = QStringLiteral(\"cmake\");\n  plan.configureArgs = {QStringLiteral(\"-S\"),\n                        root,\n                        QStringLiteral(\"-B\"),\n                        plan.buildDir,\n                        QStringLiteral(\"-G\"),\n                        QStringLiteral(\"Ninja\"),\n                        QStringLiteral(\"-DCMAKE_BUILD_TYPE=\") + buildType_,\n                        QStringLiteral(\"-DCMAKE_EXPORT_COMPILE_COMMANDS=ON\")};\n  plan.configureArgs += flags;\n  plan.buildProgram = QStringLiteral(\"cmake\");\n  plan.buildArgs = {QStringLiteral(\"--build\"), plan.buildDir, QStringLiteral(\"--parallel\")};\n  plan.cleanArgs = {QStringLiteral(\"--build\"), plan.buildDir, QStringLiteral(\"--target\"), QStringLiteral(\"clean\")};\n  return plan;\n}\n\nbool BuildRunner::start(const QStringList& userArgs, QString* error) {\n  QString flagError;\n  acceptFlags(userArgs, &flagError);\n  if (!flagError.isEmpty()) {\n    if (error != nullptr) {\n      *error = flagError;\n    }\n    return false;\n  }\n  if (isBusy()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"build already running\");\n    }\n    return false;\n  }\n  if (root_.isEmpty()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"no project root\");\n    }\n    return false;\n  }\n  plan_ = plan(userArgs);\n  diagnostics_.clear();\n  buffer_.clear();\n  stopRequested_ = false;\n  cleanOnly_ = false;\n  configuring_ = true;\n  setState(BuildState::Configuring);\n  launch(plan_.configureProgram, plan_.configureArgs);\n  return true;\n}\n\nbool BuildRunner::clean(QString* error) {\n  if (isBusy()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"build already running\");\n    }\n    return false;\n  }\n  if (root_.isEmpty()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"no project root\");\n    }\n    return false;\n  }\n  plan_ = plan({});\n  diagnostics_.clear();\n  buffer_.clear();\n  stopRequested_ = false;\n  cleanOnly_ = true;\n  configuring_ = false;\n  setState(BuildState::Building);\n  launch(plan_.buildProgram, plan_.cleanArgs);\n  return true;\n}\n\nvoid BuildRunner::cancel() {\n  if (!isBusy() && process_->state() == QProcess::NotRunning) {\n    return;\n  }\n  stopRequested_ = true;\n  if (process_->state() != QProcess::NotRunning) {\n    process_->kill();\n    process_->waitForFinished(200);\n  }\n  if (state_ != BuildState::Cancelled) {\n    setState(BuildState::Cancelled);\n    emit finished(false, QStringLiteral(\"build cancelled\"));\n  }\n}\n\nvoid BuildRunner::replay(const QStringList& lines) {\n  if (isBusy()) {\n    cancel();\n  }\n  diagnostics_.clear();\n  stopRequested_ = false;\n  bool building = false;\n  bool failed = false;\n  setState(BuildState::Configuring);\n  for (const QString& line : lines) {\n    noteLine(line);\n    if (!building && (line.contains(QStringLiteral(\"Build files have been written\")) || line.startsWith(QLatin1Char('[')))) {\n      building = true;\n      setState(BuildState::Building);\n    }\n    BuildDiagnostic diagnostic;\n    if (parseDiagnostic(line, &diagnostic) && diagnostic.severity == DiagnosticSeverity::Error) {\n      failed = true;\n    }\n    if (line.contains(QStringLiteral(\"FAILED\")) || line.contains(QStringLiteral(\"build stopped\"))) {\n      failed = true;\n    }\n  }\n  if (failed) {\n    setState(BuildState::Failed);\n    emit finished(false, QStringLiteral(\"build failed\"));\n    return;\n  }\n  setState(BuildState::Succeeded);\n  emit finished(true, QStringLiteral(\"build succeeded\"));\n}\n\nBuildState BuildRunner::state() const {\n  return state_;\n}\n\nQString BuildRunner::stateName() const {\n  switch (state_) {\n    case BuildState::Configuring:\n      return QStringLiteral(\"configuring\");\n    case BuildState::Building:\n      return QStringLiteral(\"building\");\n    case BuildState::Succeeded:\n      return QStringLiteral(\"succeeded\");\n    case BuildState::Failed:\n      return QStringLiteral(\"failed\");\n    case BuildState::Cancelled:\n      return QStringLiteral(\"cancelled\");\n    case BuildState::Idle:\n      break;\n  }\n  return QStringLiteral(\"idle\");\n}\n\nbool BuildRunner::isBusy() const {\n  return state_ == BuildState::Configuring || state_ == BuildState::Building;\n}\n\nQVector<BuildDiagnostic> BuildRunner::diagnostics() const {\n  return diagnostics_;\n}\n\nQString BuildRunner::severityName(DiagnosticSeverity severity) {\n  if (severity == DiagnosticSeverity::Warning) {\n    return QStringLiteral(\"warning\");\n  }\n  if (severity == DiagnosticSeverity::Note) {\n    return QStringLiteral(\"note\");\n  }\n  return QStringLiteral(\"error\");\n}\n\nbool BuildRunner::parseDiagnostic(const QString& line, BuildDiagnostic* out) {\n  if (out == nullptr) {\n    return false;\n  }\n  const QString text = line.trimmed();\n  const QRegularExpression gcc(\n      QStringLiteral(R\"(^(.+?):(\\d+):(\\d+):\\s+(fatal error|error|warning|note):\\s+(.+)$)\"));\n  const QRegularExpression gccNoColumn(QStringLiteral(R\"(^(.+?):(\\d+):\\s+(fatal error|error|warning|note):\\s+(.+)$)\"));\n  const QRegularExpression msvc(\n      QStringLiteral(R\"(^(.+)\\((\\d+),(\\d+)\\):\\s+(error|warning|note)\\b.*?:\\s+(.+)$)\"));\n  const QRegularExpression msvcNoColumn(QStringLiteral(R\"(^(.+)\\((\\d+)\\):\\s+(error|warning|note)\\b.*?:\\s+(.+)$)\"));\n\n  auto severityOf = [](const QString& word) {\n    if (word.startsWith(QStringLiteral(\"warn\"))) {\n      return DiagnosticSeverity::Warning;\n    }\n    if (word == QStringLiteral(\"note\")) {\n      return DiagnosticSeverity::Note;\n    }\n    return DiagnosticSeverity::Error;\n  };\n\n  const QRegularExpressionMatch gnu = gcc.match(text);\n  if (gnu.hasMatch()) {\n    out->file = gnu.captured(1);\n    out->line = gnu.captured(2).toInt();\n    out->column = gnu.captured(3).toInt();\n    out->severity = severityOf(gnu.captured(4));\n    out->message = gnu.captured(5);\n    out->raw = text;\n    return out->line > 0;\n  }\n  const QRegularExpressionMatch gnuShort = gccNoColumn.match(text);\n  if (gnuShort.hasMatch()) {\n    out->file = gnuShort.captured(1);\n    out->line = gnuShort.captured(2).toInt();\n    out->column = 1;\n    out->severity = severityOf(gnuShort.captured(3));\n    out->message = gnuShort.captured(4);\n    out->raw = text;\n    return out->line > 0;\n  }\n  const QRegularExpressionMatch ms = msvc.match(text);\n  if (ms.hasMatch()) {\n    out->file = ms.captured(1);\n    out->line = ms.captured(2).toInt();\n    out->column = ms.captured(3).toInt();\n    out->severity = severityOf(ms.captured(4));\n    out->message = ms.captured(5);\n    out->raw = text;\n    return out->line > 0;\n  }\n  const QRegularExpressionMatch msShort = msvcNoColumn.match(text);\n  if (msShort.hasMatch()) {\n    out->file = msShort.captured(1);\n    out->line = msShort.captured(2).toInt();\n    out->column = 1;\n    out->severity = severityOf(msShort.captured(3));\n    out->message = msShort.captured(4);\n    out->raw = text;\n    return out->line > 0;\n  }\n  return false;\n}\n\nvoid BuildRunner::launch(const QString& program, const QStringList& arguments) {\n  process_->setWorkingDirectory(root_);\n  process_->start(program, arguments);\n  emit outputLine(0, program + QLatin1Char(' ') + arguments.join(QLatin1Char(' ')));\n}\n\nvoid BuildRunner::noteLine(const QString& line) {\n  if (line.isEmpty()) {\n    return;\n  }\n  BuildDiagnostic diagnostic;\n  if (!parseDiagnostic(line, &diagnostic)) {\n    const int level = line.startsWith(QStringLiteral(\"built \")) || line.contains(QStringLiteral(\"Linking\"))\n                          ? 1\n                          : 0;\n    emit outputLine(level, line);\n    return;\n  }\n  diagnostics_.push_back(diagnostic);\n  emit outputLine(levelFor(diagnostic.severity), line);\n  emit diagnosticFound(diagnostic.file, diagnostic.line, diagnostic.column, diagnostic.message);\n}\n\nvoid BuildRunner::setState(BuildState state) {\n  if (state_ == state) {\n    return;\n  }\n  state_ = state;\n  emit stateChanged(static_cast<int>(state));\n}\n\nvoid BuildRunner::onReadyRead() {\n  buffer_.append(process_->readAllStandardOutput());\n  buffer_.append(process_->readAllStandardError());\n  while (true) {\n    const int split = buffer_.indexOf('\\n');\n    if (split < 0) {\n      return;\n    }\n    QByteArray raw = buffer_.left(split);\n    buffer_.remove(0, split + 1);\n    if (raw.endsWith('\\r')) {\n      raw.chop(1);\n    }\n    noteLine(QString::fromUtf8(raw));\n  }\n}\n\nvoid BuildRunner::onFinished(int code) {\n  if (!buffer_.isEmpty()) {\n    noteLine(QString::fromUtf8(buffer_));\n    buffer_.clear();\n  }\n  if (stopRequested_) {\n    stopRequested_ = false;\n    if (state_ != BuildState::Cancelled) {\n      setState(BuildState::Cancelled);\n      emit finished(false, QStringLiteral(\"build cancelled\"));\n    }\n    return;\n  }\n  if (code != 0) {\n    setState(BuildState::Failed);\n    emit finished(false, QStringLiteral(\"build failed\"));\n    return;\n  }\n  if (configuring_ && !cleanOnly_) {\n    configuring_ = false;\n    setState(BuildState::Building);\n    launch(plan_.buildProgram, plan_.buildArgs);\n    return;\n  }\n  setState(BuildState::Succeeded);\n  emit finished(true, cleanOnly_ ? QStringLiteral(\"clean succeeded\") : QStringLiteral(\"build succeeded\"));\n}\n\nvoid BuildRunner::onStartError() {\n  stopRequested_ = false;\n  setState(BuildState::Failed);\n  emit outputLine(3, QStringLiteral(\"cmake failed to start\"));\n  emit finished(false, QStringLiteral(\"build failed\"));\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/crypto/Sha256.h",
		body: "#pragma once\n\n#include <QByteArray>\n#include <QString>\n\n#include <cstdint>\n\nnamespace symphony {\n\n// FIPS 180-4 SHA-256. digest() can be called more than once.\nclass Sha256 {\n public:\n  Sha256();\n\n  void reset();\n  void update(const char* data, qsizetype size);\n  void update(const QByteArray& data);\n  [[nodiscard]] QByteArray digest() const;\n\n  [[nodiscard]] static QByteArray hash(const QByteArray& data);\n  [[nodiscard]] static QString hex(const QByteArray& digest);\n  [[nodiscard]] static bool equalHex(const QString& left, const QString& right);\n\n private:\n  void transform(const uint8_t block[64]);\n  [[nodiscard]] QByteArray finish();\n\n  uint32_t state_[8] = {};\n  uint64_t bits_ = 0;\n  uint8_t block_[64] = {};\n  qsizetype blockLen_ = 0;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/crypto/Sha256.cpp",
		body: "#include \"crypto/Sha256.h\"\n\n#include <cstring>\n\nnamespace symphony {\nnamespace {\n\nconstexpr uint32_t rotr(uint32_t value, uint32_t bits) {\n  return (value >> bits) | (value << (32 - bits));\n}\n\nconstexpr uint32_t kRound[64] = {\n    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01,\n    0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc,\n    0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,\n    0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,\n    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08,\n    0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,\n    0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2};\n\n}  // namespace\n\nSha256::Sha256() {\n  reset();\n}\n\nvoid Sha256::reset() {\n  state_[0] = 0x6a09e667;\n  state_[1] = 0xbb67ae85;\n  state_[2] = 0x3c6ef372;\n  state_[3] = 0xa54ff53a;\n  state_[4] = 0x510e527f;\n  state_[5] = 0x9b05688c;\n  state_[6] = 0x1f83d9ab;\n  state_[7] = 0x5be0cd19;\n  bits_ = 0;\n  blockLen_ = 0;\n  std::memset(block_, 0, sizeof(block_));\n}\n\nvoid Sha256::update(const char* data, qsizetype size) {\n  if (data == nullptr || size <= 0) {\n    return;\n  }\n  const auto* bytes = reinterpret_cast<const uint8_t*>(data);\n  bits_ += static_cast<uint64_t>(size) * 8ull;\n  while (size > 0) {\n    const qsizetype space = 64 - blockLen_;\n    const qsizetype take = size < space ? size : space;\n    std::memcpy(block_ + blockLen_, bytes, static_cast<size_t>(take));\n    blockLen_ += take;\n    bytes += take;\n    size -= take;\n    if (blockLen_ == 64) {\n      transform(block_);\n      blockLen_ = 0;\n    }\n  }\n}\n\nvoid Sha256::update(const QByteArray& data) {\n  update(data.constData(), data.size());\n}\n\nQByteArray Sha256::digest() const {\n  Sha256 copy(*this);\n  return copy.finish();\n}\n\nQByteArray Sha256::hash(const QByteArray& data) {\n  Sha256 hasher;\n  hasher.update(data);\n  return hasher.digest();\n}\n\nQString Sha256::hex(const QByteArray& digest) {\n  static const char* digits = \"0123456789abcdef\";\n  QString out(digest.size() * 2, QLatin1Char('0'));\n  for (qsizetype i = 0; i < digest.size(); ++i) {\n    const auto byte = static_cast<uint8_t>(digest.at(i));\n    out[i * 2] = QLatin1Char(digits[byte >> 4]);\n    out[i * 2 + 1] = QLatin1Char(digits[byte & 0x0f]);\n  }\n  return out;\n}\n\nbool Sha256::equalHex(const QString& left, const QString& right) {\n  const QString a = left.trimmed().toLower();\n  const QString b = right.trimmed().toLower();\n  return a.size() == 64 && a == b;\n}\n\nvoid Sha256::transform(const uint8_t block[64]) {\n  uint32_t words[64];\n  for (int i = 0; i < 16; ++i) {\n    words[i] = (static_cast<uint32_t>(block[i * 4]) << 24) | (static_cast<uint32_t>(block[i * 4 + 1]) << 16) |\n               (static_cast<uint32_t>(block[i * 4 + 2]) << 8) | static_cast<uint32_t>(block[i * 4 + 3]);\n  }\n  for (int i = 16; i < 64; ++i) {\n    const uint32_t s0 = rotr(words[i - 15], 7) ^ rotr(words[i - 15], 18) ^ (words[i - 15] >> 3);\n    const uint32_t s1 = rotr(words[i - 2], 17) ^ rotr(words[i - 2], 19) ^ (words[i - 2] >> 10);\n    words[i] = words[i - 16] + s0 + words[i - 7] + s1;\n  }\n\n  uint32_t a = state_[0];\n  uint32_t b = state_[1];\n  uint32_t c = state_[2];\n  uint32_t d = state_[3];\n  uint32_t e = state_[4];\n  uint32_t f = state_[5];\n  uint32_t g = state_[6];\n  uint32_t h = state_[7];\n  for (int i = 0; i < 64; ++i) {\n    const uint32_t s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);\n    const uint32_t ch = (e & f) ^ (~e & g);\n    const uint32_t temp1 = h + s1 + ch + kRound[i] + words[i];\n    const uint32_t s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);\n    const uint32_t maj = (a & b) ^ (a & c) ^ (b & c);\n    const uint32_t temp2 = s0 + maj;\n    h = g;\n    g = f;\n    f = e;\n    e = d + temp1;\n    d = c;\n    c = b;\n    b = a;\n    a = temp1 + temp2;\n  }\n  state_[0] += a;\n  state_[1] += b;\n  state_[2] += c;\n  state_[3] += d;\n  state_[4] += e;\n  state_[5] += f;\n  state_[6] += g;\n  state_[7] += h;\n}\n\nQByteArray Sha256::finish() {\n  const uint64_t totalBits = bits_;\n  block_[blockLen_++] = 0x80;\n  if (blockLen_ > 56) {\n    while (blockLen_ < 64) {\n      block_[blockLen_++] = 0;\n    }\n    transform(block_);\n    blockLen_ = 0;\n  }\n  while (blockLen_ < 56) {\n    block_[blockLen_++] = 0;\n  }\n  for (int shift = 56; shift >= 0; shift -= 8) {\n    block_[blockLen_++] = static_cast<uint8_t>((totalBits >> shift) & 0xffu);\n  }\n  transform(block_);\n\n  QByteArray out(32, 0);\n  for (int i = 0; i < 8; ++i) {\n    out[i * 4] = static_cast<char>((state_[i] >> 24) & 0xffu);\n    out[i * 4 + 1] = static_cast<char>((state_[i] >> 16) & 0xffu);\n    out[i * 4 + 2] = static_cast<char>((state_[i] >> 8) & 0xffu);\n    out[i * 4 + 3] = static_cast<char>(state_[i] & 0xffu);\n  }\n  return out;\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/sign/ArtifactSigner.h",
		body: "#pragma once\n\n#include <QByteArray>\n#include <QString>\n\nnamespace symphony {\n\n// SHA-256 seal for an editor buffer or any other byte string.\nclass ArtifactSigner {\n public:\n  void setAllowed(bool allowed);\n  [[nodiscard]] bool allowed() const;\n\n  [[nodiscard]] bool sign(const QString& label, const QByteArray& bytes, const QString& source, QString* error);\n  [[nodiscard]] QString verify(const QByteArray& bytes) const;\n  [[nodiscard]] QString format() const;\n  [[nodiscard]] QString statusLine() const;\n\n  [[nodiscard]] QString hex() const;\n  [[nodiscard]] QString label() const;\n  [[nodiscard]] QString source() const;\n  [[nodiscard]] QByteArray payload() const;\n\n private:\n  bool allowed_ = false;\n  QString label_;\n  QString source_;\n  QString hex_;\n  QByteArray payload_;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/sign/ArtifactSigner.cpp",
		body: "#include \"sign/ArtifactSigner.h\"\n\n#include \"crypto/Sha256.h\"\n\nnamespace symphony {\n\nvoid ArtifactSigner::setAllowed(bool allowed) {\n  allowed_ = allowed;\n}\n\nbool ArtifactSigner::allowed() const {\n  return allowed_;\n}\n\nbool ArtifactSigner::sign(const QString& label, const QByteArray& bytes, const QString& source, QString* error) {\n  if (!allowed_) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"signing is off in this mode\");\n    }\n    return false;\n  }\n  label_ = label.isEmpty() ? QStringLiteral(\"artifact\") : label;\n  source_ = source.isEmpty() ? QStringLiteral(\"bytes\") : source;\n  payload_ = bytes;\n  hex_ = Sha256::hex(Sha256::hash(bytes));\n  return true;\n}\n\nQString ArtifactSigner::verify(const QByteArray& bytes) const {\n  if (hex_.isEmpty()) {\n    return QStringLiteral(\"nothing signed\");\n  }\n  const QString now = Sha256::hex(Sha256::hash(bytes));\n  if (now == hex_) {\n    return QStringLiteral(\"signature matches  \") + hex_;\n  }\n  return QStringLiteral(\"signature mismatch\");\n}\n\nQString ArtifactSigner::format() const {\n  if (hex_.isEmpty()) {\n    return QStringLiteral(\"nothing signed\");\n  }\n  return QStringLiteral(\"sha256 \") + hex_ + QStringLiteral(\"  \") + QString::number(payload_.size()) +\n         QStringLiteral(\" bytes  \") + label_;\n}\n\nQString ArtifactSigner::statusLine() const {\n  if (hex_.isEmpty()) {\n    return QStringLiteral(\"none\");\n  }\n  return hex_.left(12);\n}\n\nQString ArtifactSigner::hex() const {\n  return hex_;\n}\n\nQString ArtifactSigner::label() const {\n  return label_;\n}\n\nQString ArtifactSigner::source() const {\n  return source_;\n}\n\nQByteArray ArtifactSigner::payload() const {\n  return payload_;\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/update/SelfUpdater.h",
		body: "#pragma once\n\n#include <QObject>\n#include <QString>\n#include <QStringList>\n\nclass QProcess;\n\nnamespace symphony {\n\nenum class SelfState {\n  Idle,\n  Configuring,\n  Compiling,\n  Staged,\n  Applied,\n  Failed,\n  Cancelled,\n};\n\nstruct SelfPlan {\n  QString stageDir;\n  QString configureProgram;\n  QStringList configureArgs;\n  QString buildProgram;\n  QStringList buildArgs;\n  QString stagedBinary;\n  QString manifestPath;\n};\n\n// Developer-only rebuild into build/self, sealed with SHA-256, then swapped\n// onto the install target. stagePayload() seals bytes without invoking CMake.\nclass SelfUpdater : public QObject {\n  Q_OBJECT\n\n public:\n  explicit SelfUpdater(QObject* parent = nullptr);\n  ~SelfUpdater() override;\n\n  void setProjectRoot(const QString& root);\n  [[nodiscard]] QString projectRoot() const;\n  void setInstallTarget(const QString& path);\n  void setAllowed(bool allowed);\n  [[nodiscard]] bool allowed() const;\n\n  [[nodiscard]] SelfPlan plan() const;\n  [[nodiscard]] QString planText() const;\n  [[nodiscard]] static QString canonicalManifest();\n\n  [[nodiscard]] bool start(QString* error);\n  void cancel();\n  [[nodiscard]] bool stagePayload(const QByteArray& bytes, QString* error);\n  [[nodiscard]] bool apply(QString* error);\n  void snapshotLkg(const QString& label, const QByteArray& bytes);\n  void setApplyGate(int problems, bool jsonOk);\n  [[nodiscard]] bool rollback(QByteArray* restored, QString* error);\n  [[nodiscard]] bool hasLkg() const;\n  [[nodiscard]] QString lkgDigest() const;\n  [[nodiscard]] QString lkgLabel() const;\n\n  [[nodiscard]] SelfState state() const;\n  [[nodiscard]] QString stateName() const;\n  [[nodiscard]] bool isBusy() const;\n  [[nodiscard]] QString digest() const;\n  [[nodiscard]] QString stagedBinaryPath() const;\n\n signals:\n  void stateChanged(int state);\n  void outputLine(int level, const QString& text);\n  void finished(bool success, const QString& summary);\n\n private:\n  [[nodiscard]] QString stageDir() const;\n  [[nodiscard]] bool seal(const QByteArray& bytes, bool writeBinary, QString* error);\n  void launch(const QString& program, const QStringList& arguments);\n  void setState(SelfState state);\n  void onReadyRead();\n  void onFinished(int code);\n  void onStartError();\n\n  QProcess* process_ = nullptr;\n  QByteArray buffer_;\n  QString root_;\n  QString installTarget_;\n  QString digest_;\n  qint64 byteCount_ = 0;\n  bool allowed_ = false;\n  bool stopRequested_ = false;\n  bool configuring_ = true;\n  SelfState state_ = SelfState::Idle;\n  SelfPlan plan_;\n  QString lkgLabel_;\n  QByteArray lkgBytes_;\n  QString lkgDigest_;\n  int gateProblems_ = 0;\n  bool gateJsonOk_ = true;\n};\n\n}  // namespace symphony\n",
		language: "cpp"
	},
	{
		path: "src/update/SelfUpdater.cpp",
		body: "#include \"update/SelfUpdater.h\"\n\n#include \"crypto/Sha256.h\"\n\n#include <QCoreApplication>\n#include <QDir>\n#include <QFile>\n#include <QFileInfo>\n#include <QProcess>\n\nnamespace symphony {\nnamespace {\n\nQString binaryName() {\n#ifdef Q_OS_WIN\n  return QStringLiteral(\"devnull-symphony.exe\");\n#else\n  return QStringLiteral(\"devnull-symphony\");\n#endif\n}\n\n}  // namespace\n\nSelfUpdater::SelfUpdater(QObject* parent) : QObject(parent) {\n  process_ = new QProcess(this);\n  process_->setProcessChannelMode(QProcess::SeparateChannels);\n  connect(process_, &QProcess::readyReadStandardOutput, this, &SelfUpdater::onReadyRead);\n  connect(process_, &QProcess::readyReadStandardError, this, &SelfUpdater::onReadyRead);\n  connect(process_, &QProcess::finished, this, [this](int code, QProcess::ExitStatus) { onFinished(code); });\n  connect(process_, &QProcess::errorOccurred, this, [this](QProcess::ProcessError error) {\n    if (error == QProcess::FailedToStart) {\n      onStartError();\n    }\n  });\n}\n\nSelfUpdater::~SelfUpdater() {\n  stopRequested_ = true;\n  if (process_->state() != QProcess::NotRunning) {\n    process_->kill();\n    process_->waitForFinished(200);\n  }\n}\n\nvoid SelfUpdater::setProjectRoot(const QString& root) {\n  root_ = root.isEmpty() ? QString() : QDir(root).absolutePath();\n}\n\nQString SelfUpdater::projectRoot() const {\n  return root_;\n}\n\nvoid SelfUpdater::setInstallTarget(const QString& path) {\n  installTarget_ = path;\n}\n\nvoid SelfUpdater::setAllowed(bool allowed) {\n  allowed_ = allowed;\n}\n\nbool SelfUpdater::allowed() const {\n  return allowed_;\n}\n\nQString SelfUpdater::canonicalManifest() {\n  return QStringLiteral(\"symphony-self v1\\n\"\n                         \"target: devnull-symphony\\n\"\n                         \"configuration: Release\\n\"\n                         \"define: SYMPHONY_SELF_BUILD=ON\\n\");\n}\n\nQString SelfUpdater::stageDir() const {\n  const QString root = root_.isEmpty() ? QStringLiteral(\".\") : root_;\n  return QDir(root).filePath(QStringLiteral(\"build/self\"));\n}\n\nQString SelfUpdater::stagedBinaryPath() const {\n  return QDir(stageDir()).filePath(binaryName());\n}\n\nSelfPlan SelfUpdater::plan() const {\n  SelfPlan planned;\n  const QString root = root_.isEmpty() ? QStringLiteral(\".\") : root_;\n  planned.stageDir = QDir(root).filePath(QStringLiteral(\"build/self\"));\n  planned.configureProgram = QStringLiteral(\"cmake\");\n  planned.configureArgs = {QStringLiteral(\"-S\"),\n                           root,\n                           QStringLiteral(\"-B\"),\n                           planned.stageDir,\n                           QStringLiteral(\"-G\"),\n                           QStringLiteral(\"Ninja\"),\n                           QStringLiteral(\"-DCMAKE_BUILD_TYPE=Release\"),\n                           QStringLiteral(\"-DCMAKE_EXPORT_COMPILE_COMMANDS=ON\"),\n                           QStringLiteral(\"-DSYMPHONY_SELF_BUILD=ON\")};\n  planned.buildProgram = QStringLiteral(\"cmake\");\n  planned.buildArgs = {QStringLiteral(\"--build\"), planned.stageDir, QStringLiteral(\"--target\"),\n                       QStringLiteral(\"devnull-symphony\"), QStringLiteral(\"--parallel\")};\n  planned.stagedBinary = QDir(planned.stageDir).filePath(binaryName());\n  planned.manifestPath = QDir(planned.stageDir).filePath(QStringLiteral(\"symphony.self.txt\"));\n  return planned;\n}\n\nQString SelfUpdater::planText() const {\n  const SelfPlan planned = plan();\n  return planned.configureProgram + QLatin1Char(' ') + planned.configureArgs.join(QLatin1Char(' ')) + QLatin1Char('\\n') +\n         planned.buildProgram + QLatin1Char(' ') + planned.buildArgs.join(QLatin1Char(' '));\n}\n\nbool SelfUpdater::start(QString* error) {\n  if (!allowed_) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"self compiler is off in this mode\");\n    }\n    return false;\n  }\n  if (isBusy()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"self compiler already running\");\n    }\n    return false;\n  }\n  plan_ = plan();\n  digest_.clear();\n  byteCount_ = 0;\n  buffer_.clear();\n  stopRequested_ = false;\n  configuring_ = true;\n  setState(SelfState::Configuring);\n  emit outputLine(0, plan_.configureProgram + QLatin1Char(' ') + plan_.configureArgs.join(QLatin1Char(' ')));\n  launch(plan_.configureProgram, plan_.configureArgs);\n  return true;\n}\n\nvoid SelfUpdater::cancel() {\n  if (!isBusy() && process_->state() == QProcess::NotRunning) {\n    return;\n  }\n  stopRequested_ = true;\n  if (process_->state() != QProcess::NotRunning) {\n    process_->kill();\n    process_->waitForFinished(200);\n  }\n  if (state_ != SelfState::Cancelled) {\n    setState(SelfState::Cancelled);\n    emit finished(false, QStringLiteral(\"self compiler cancelled\"));\n  }\n}\n\nbool SelfUpdater::seal(const QByteArray& bytes, bool writeBinary, QString* error) {\n  if (!QDir().mkpath(stageDir())) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"could not create the stage directory\");\n    }\n    return false;\n  }\n  if (writeBinary) {\n    QFile binary(stagedBinaryPath());\n    if (!binary.open(QIODevice::WriteOnly | QIODevice::Truncate)) {\n      if (error != nullptr) {\n        *error = QStringLiteral(\"could not write the staged binary\");\n      }\n      return false;\n    }\n    if (binary.write(bytes) != bytes.size()) {\n      if (error != nullptr) {\n        *error = QStringLiteral(\"could not write the staged binary\");\n      }\n      return false;\n    }\n    binary.close();\n  }\n  const QString hex = Sha256::hex(Sha256::hash(bytes));\n  const QString manifest = canonicalManifest() + QStringLiteral(\"bytes: \") + QString::number(bytes.size()) +\n                           QLatin1Char('\\n') + QStringLiteral(\"sha256: \") + hex + QLatin1Char('\\n');\n  const SelfPlan planned = plan();\n  QFile note(planned.manifestPath);\n  if (!note.open(QIODevice::WriteOnly | QIODevice::Truncate)) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"could not write the signature\");\n    }\n    return false;\n  }\n  const QByteArray body = manifest.toUtf8();\n  if (note.write(body) != body.size()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"could not write the signature\");\n    }\n    return false;\n  }\n  note.close();\n  digest_ = hex;\n  byteCount_ = bytes.size();\n  setState(SelfState::Staged);\n  emit outputLine(1, QStringLiteral(\"sha256 \") + hex + QStringLiteral(\"  \") + QString::number(bytes.size()) +\n                         QStringLiteral(\" bytes  \") + planned.manifestPath);\n  emit finished(true, QStringLiteral(\"staged  \") + hex);\n  return true;\n}\n\nbool SelfUpdater::stagePayload(const QByteArray& bytes, QString* error) {\n  if (!allowed_) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"self compiler is off in this mode\");\n    }\n    return false;\n  }\n  if (isBusy()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"self compiler already running\");\n    }\n    return false;\n  }\n  return seal(bytes, true, error);\n}\n\nbool SelfUpdater::apply(QString* error) {\n  if (!allowed_) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"self compiler is off in this mode\");\n    }\n    return false;\n  }\n  if (state_ != SelfState::Staged || digest_.isEmpty()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"nothing staged\");\n    }\n    return false;\n  }\n  QFile staged(stagedBinaryPath());\n  if (!staged.open(QIODevice::ReadOnly)) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"staged binary is missing\");\n    }\n    return false;\n  }\n  const QByteArray bytes = staged.readAll();\n  staged.close();\n  const QString hex = Sha256::hex(Sha256::hash(bytes));\n  if (!Sha256::equalHex(hex, digest_)) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"signature mismatch\");\n    }\n    return false;\n  }\n  if (gateProblems_ > 0) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"problems block apply (%1)\").arg(gateProblems_);\n    }\n    return false;\n  }\n  if (!gateJsonOk_) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"json invalid\");\n    }\n    return false;\n  }\n  QString target = installTarget_;\n  if (target.isEmpty()) {\n    target = QCoreApplication::applicationFilePath();\n  }\n  if (target.isEmpty()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"install target is empty\");\n    }\n    return false;\n  }\n  const QFileInfo info(target);\n  if (!QDir().mkpath(info.absolutePath())) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"could not create the install directory\");\n    }\n    return false;\n  }\n  const QString previous = target + QStringLiteral(\".prev\");\n  QFile::remove(previous);\n  if (QFile::exists(target) && !QFile::rename(target, previous)) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"could not move the running binary aside\");\n    }\n    return false;\n  }\n  if (!QFile::copy(stagedBinaryPath(), target)) {\n    if (QFile::exists(previous)) {\n      QFile::rename(previous, target);\n    }\n    if (error != nullptr) {\n      *error = QStringLiteral(\"could not install the staged binary\");\n    }\n    return false;\n  }\n  QFile::setPermissions(target, QFile::permissions(stagedBinaryPath()));\n  setState(SelfState::Applied);\n  emit finished(true, QStringLiteral(\"applied  \") + hex);\n  return true;\n}\n\nvoid SelfUpdater::snapshotLkg(const QString& label, const QByteArray& bytes) {\n  lkgLabel_ = label;\n  lkgBytes_ = bytes;\n  lkgDigest_ = Sha256::hex(Sha256::hash(bytes));\n}\n\nvoid SelfUpdater::setApplyGate(int problems, bool jsonOk) {\n  gateProblems_ = problems < 0 ? 0 : problems;\n  gateJsonOk_ = jsonOk;\n}\n\nbool SelfUpdater::rollback(QByteArray* restored, QString* error) {\n  if (lkgDigest_.isEmpty()) {\n    if (error != nullptr) {\n      *error = QStringLiteral(\"no lkg snapshot\");\n    }\n    return false;\n  }\n  if (restored != nullptr) {\n    *restored = lkgBytes_;\n  }\n  setState(SelfState::Idle);\n  return true;\n}\n\nbool SelfUpdater::hasLkg() const { return !lkgDigest_.isEmpty(); }\n\nQString SelfUpdater::lkgDigest() const { return lkgDigest_; }\n\nQString SelfUpdater::lkgLabel() const { return lkgLabel_; }\n\nSelfState SelfUpdater::state() const {\n  return state_;\n}\n\nQString SelfUpdater::stateName() const {\n  switch (state_) {\n    case SelfState::Idle:\n      return QStringLiteral(\"idle\");\n    case SelfState::Configuring:\n      return QStringLiteral(\"configuring\");\n    case SelfState::Compiling:\n      return QStringLiteral(\"compiling\");\n    case SelfState::Staged:\n      return QStringLiteral(\"staged\");\n    case SelfState::Applied:\n      return QStringLiteral(\"applied\");\n    case SelfState::Failed:\n      return QStringLiteral(\"failed\");\n    case SelfState::Cancelled:\n      return QStringLiteral(\"cancelled\");\n  }\n  return QStringLiteral(\"idle\");\n}\n\nbool SelfUpdater::isBusy() const {\n  return state_ == SelfState::Configuring || state_ == SelfState::Compiling;\n}\n\nQString SelfUpdater::digest() const {\n  return digest_;\n}\n\nvoid SelfUpdater::launch(const QString& program, const QStringList& arguments) {\n  process_->setWorkingDirectory(root_.isEmpty() ? QDir::currentPath() : root_);\n  process_->start(program, arguments);\n}\n\nvoid SelfUpdater::setState(SelfState state) {\n  state_ = state;\n  emit stateChanged(static_cast<int>(state));\n}\n\nvoid SelfUpdater::onReadyRead() {\n  buffer_ += process_->readAllStandardOutput();\n  buffer_ += process_->readAllStandardError();\n  while (true) {\n    const int split = buffer_.indexOf('\\n');\n    if (split < 0) {\n      break;\n    }\n    const QString line = QString::fromUtf8(buffer_.left(split)).trimmed();\n    buffer_.remove(0, split + 1);\n    if (!line.isEmpty()) {\n      emit outputLine(0, line);\n    }\n  }\n}\n\nvoid SelfUpdater::onFinished(int code) {\n  if (!buffer_.isEmpty()) {\n    const QString tail = QString::fromUtf8(buffer_).trimmed();\n    buffer_.clear();\n    if (!tail.isEmpty()) {\n      emit outputLine(0, tail);\n    }\n  }\n  if (state_ == SelfState::Failed || state_ == SelfState::Cancelled || state_ == SelfState::Staged ||\n      state_ == SelfState::Applied) {\n    return;\n  }\n  if (stopRequested_) {\n    if (state_ != SelfState::Cancelled) {\n      setState(SelfState::Cancelled);\n      emit finished(false, QStringLiteral(\"self compiler cancelled\"));\n    }\n    return;\n  }\n  if (configuring_) {\n    if (code != 0) {\n      setState(SelfState::Failed);\n      emit finished(false, QStringLiteral(\"self configure failed\"));\n      return;\n    }\n    configuring_ = false;\n    setState(SelfState::Compiling);\n    emit outputLine(0, plan_.buildProgram + QLatin1Char(' ') + plan_.buildArgs.join(QLatin1Char(' ')));\n    launch(plan_.buildProgram, plan_.buildArgs);\n    return;\n  }\n  if (code != 0) {\n    setState(SelfState::Failed);\n    emit finished(false, QStringLiteral(\"self build failed\"));\n    return;\n  }\n  QFile binary(plan_.stagedBinary.isEmpty() ? stagedBinaryPath() : plan_.stagedBinary);\n  if (!binary.open(QIODevice::ReadOnly)) {\n    setState(SelfState::Failed);\n    emit outputLine(3, QStringLiteral(\"staged binary is missing\"));\n    emit finished(false, QStringLiteral(\"staged binary is missing\"));\n    return;\n  }\n  const QByteArray bytes = binary.readAll();\n  binary.close();\n  QString error;\n  if (!seal(bytes, false, &error)) {\n    setState(SelfState::Failed);\n    emit outputLine(3, error);\n    emit finished(false, error);\n  }\n}\n\nvoid SelfUpdater::onStartError() {\n  if (stopRequested_) {\n    return;\n  }\n  setState(SelfState::Failed);\n  emit outputLine(3, QStringLiteral(\"cmake failed to start\"));\n  emit finished(false, QStringLiteral(\"cmake failed to start\"));\n}\n\n}  // namespace symphony\n",
		language: "cpp"
	}
];
function fileByPath(path) {
	return CORE_FILES.find((file) => file.path === path);
}
function listDirectory(path) {
	const prefix = path === "" ? "" : path.endsWith("/") ? path : `${path}/`;
	const names = /* @__PURE__ */ new Set();
	for (const file of CORE_FILES) {
		if (prefix && !file.path.startsWith(prefix)) continue;
		const rest = prefix ? file.path.slice(prefix.length) : file.path;
		const slash = rest.indexOf("/");
		names.add(slash < 0 ? rest : `${rest.slice(0, slash)}/`);
	}
	return [...names].sort((a, b) => a.localeCompare(b));
}
function projectTree(presentation) {
	if (presentation === "hidden") return [];
	const root = [];
	const ensure = (nodes, name, path, directory) => {
		let found = nodes.find((node) => node.name === name && node.directory === directory);
		if (!found) {
			found = {
				name,
				path,
				directory,
				children: []
			};
			nodes.push(found);
		}
		return found;
	};
	for (const file of CORE_FILES) {
		const parts = file.path.split("/");
		if (presentation === "simplified") {
			if (parts.length === 1) ensure(root, parts[0], file.path, false);
			else ensure(ensure(root, parts[0], parts[0], true).children, parts.slice(1).join("/"), file.path, false);
			continue;
		}
		let nodes = root;
		let walked = "";
		parts.forEach((part, index) => {
			walked = walked ? `${walked}/${part}` : part;
			const directory = index < parts.length - 1;
			nodes = ensure(nodes, part, walked, directory).children;
		});
	}
	const sortNodes = (nodes) => {
		nodes.sort((a, b) => Number(b.directory) - Number(a.directory) || a.name.localeCompare(b.name));
		nodes.forEach((node) => sortNodes(node.children));
	};
	sortNodes(root);
	return root;
}
var TOKEN_CLASS = {
	plain: "text-fg",
	keyword: "text-violet",
	type: "text-cyan",
	string: "text-ok",
	comment: "text-subtle",
	number: "text-warn",
	preproc: "text-violet"
};
var CPP_KEYWORDS = new Set(`alignas alignof and and_eq asm auto bitand bitor break case catch class compl concept const consteval constexpr
  constinit const_cast continue co_await co_return co_yield decltype default delete do dynamic_cast else enum explicit
  export extern false for friend goto if inline mutable namespace new noexcept not not_eq nullptr operator or or_eq
  private protected public register reinterpret_cast requires return sizeof static static_assert static_cast struct
  switch template this thread_local throw true try typedef typeid typename union using virtual volatile while xor
  xor_eq override final`.split(/\s+/));
var CPP_TYPES = new Set("bool char char8_t char16_t char32_t double float int long short signed unsigned void wchar_t size_t int32_t int64_t uint32_t uint64_t QString QWidget".split(" "));
var CMAKE_KEYWORDS = new Set(`cmake_minimum_required project set if else elseif endif foreach endforeach while endwhile function endfunction
  macro endmacro option find_package add_compile_options add_compile_definitions target_link_libraries
  target_include_directories target_compile_definitions add_custom_command install include message return
  qt_add_executable qt_standard_project_setup check_ipo_supported`.split(/\s+/));
var JS_KEYWORDS = new Set(`break case catch class const continue debugger default delete do else export extends false finally for function if
  import in instanceof let new null return static super switch this throw true try typeof undefined var void while
  yield of async await`.split(/\s+/));
var JSON_KEYWORDS = /* @__PURE__ */ new Set([
	"true",
	"false",
	"null"
]);
function wordsFor(language) {
	if (language === "cpp") return {
		keywords: CPP_KEYWORDS,
		types: CPP_TYPES
	};
	if (language === "cmake") return {
		keywords: CMAKE_KEYWORDS,
		types: /* @__PURE__ */ new Set()
	};
	if (language === "javascript") return {
		keywords: JS_KEYWORDS,
		types: /* @__PURE__ */ new Set()
	};
	if (language === "json") return {
		keywords: JSON_KEYWORDS,
		types: /* @__PURE__ */ new Set()
	};
	return {
		keywords: /* @__PURE__ */ new Set(),
		types: /* @__PURE__ */ new Set()
	};
}
function scanString(line, start) {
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
function highlightLine(line, language, inComment) {
	if (language === "text" || language === "") return {
		tokens: [{
			text: line || " ",
			kind: "plain"
		}],
		inComment: false
	};
	const { keywords, types } = wordsFor(language);
	const block = language === "cpp" || language === "javascript";
	const tokens = [];
	let index = 0;
	let comment = inComment && block;
	const push = (text, kind) => {
		if (!text) return;
		const last = tokens[tokens.length - 1];
		if (last && last.kind === kind) last.text += text;
		else tokens.push({
			text,
			kind
		});
	};
	if (comment) {
		const end = line.indexOf("*/");
		if (end < 0) {
			push(line.length ? line : " ", "comment");
			return {
				tokens,
				inComment: true
			};
		}
		push(line.slice(0, end + 2), "comment");
		index = end + 2;
		comment = false;
	}
	while (index < line.length) {
		const ch = line[index];
		const two = line.slice(index, index + 2);
		if (language === "cmake" && ch === "#" || (language === "cpp" || language === "javascript") && two === "//") {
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
		if (ch === "\"" || ch === "'" && language !== "json" && language !== "cmake") {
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
	if (tokens.length === 0) tokens.push({
		text: " ",
		kind: "plain"
	});
	return {
		tokens,
		inComment: comment
	};
}
var encoder = new TextEncoder();
function encodeFrame(payload) {
	return `Content-Length: ${encoder.encode(payload).length}\r\n\r\n${payload}`;
}
function takeFrame(buffer) {
	const headerEnd = buffer.indexOf("\r\n\r\n");
	if (headerEnd < 0) {
		if (buffer.length > 65536) return {
			status: "corrupt",
			error: "frame header exceeded 64KiB",
			rest: ""
		};
		return { status: "need-more" };
	}
	const header = buffer.slice(0, headerEnd);
	let length = -1;
	for (const raw of header.split("\n")) {
		const line = raw.replace(/\r$/, "");
		const colon = line.indexOf(":");
		if (colon <= 0) continue;
		if (line.slice(0, colon).trim().toLowerCase() === "content-length") {
			const parsed = Number(line.slice(colon + 1).trim());
			length = Number.isInteger(parsed) ? parsed : -1;
		}
	}
	if (length < 0 || length > 33554432) return {
		status: "corrupt",
		error: "frame is missing a valid Content-Length",
		rest: buffer.slice(headerEnd + 4)
	};
	const total = headerEnd + 4 + length;
	if (encoder.encode(buffer).length < headerEnd + 4 + length && buffer.length < total) return { status: "need-more" };
	return {
		status: "ok",
		payload: buffer.slice(headerEnd + 4, total),
		rest: buffer.slice(total)
	};
}
var LspSession = class {
	next = 1;
	pending = /* @__PURE__ */ new Map();
	request(method, params) {
		const id = this.next++;
		this.pending.set(id, method);
		const message = {
			jsonrpc: "2.0",
			id,
			method
		};
		if (params !== void 0) message.params = params;
		const json = JSON.stringify(message);
		return {
			id,
			json,
			frame: encodeFrame(json)
		};
	}
	notify(method, params) {
		const message = {
			jsonrpc: "2.0",
			method
		};
		if (params !== void 0) message.params = params;
		const json = JSON.stringify(message);
		return {
			json,
			frame: encodeFrame(json)
		};
	}
	initialize(rootUri) {
		return this.request("initialize", {
			processId: null,
			rootUri,
			capabilities: {
				textDocument: {
					synchronization: {
						didSave: true,
						dynamicRegistration: false
					},
					completion: { completionItem: { snippetSupport: false } },
					hover: { contentFormat: ["plaintext"] },
					definition: { linkSupport: false },
					publishDiagnostics: { relatedInformation: false }
				},
				workspace: { applyEdit: false }
			},
			clientInfo: {
				name: "devnull-symphony",
				version: "0.1.0"
			}
		});
	}
	cancel(id) {
		if (!this.pending.has(id)) return null;
		this.pending.delete(id);
		return this.notify("$/cancelRequest", { id });
	}
};
var DapSession = class {
	next = 1;
	pending = /* @__PURE__ */ new Map();
	request(command, args) {
		const id = this.next++;
		this.pending.set(id, command);
		const message = {
			seq: id,
			type: "request",
			command
		};
		if (args && Object.keys(args).length > 0) message.arguments = args;
		const json = JSON.stringify(message);
		return {
			id,
			json,
			frame: encodeFrame(json)
		};
	}
};
var SELF_MANIFEST = "symphony-self v1\ntarget: devnull-symphony\nconfiguration: Release\ndefine: SYMPHONY_SELF_BUILD=ON\n";
function selfManifestDigest() {
	return sha256Hex(SELF_MANIFEST);
}
function selfPlanText() {
	return ["cmake -S symphony -B build/self -G Ninja -DCMAKE_BUILD_TYPE=Release -DSYMPHONY_SELF_BUILD=ON -DCMAKE_EXPORT_COMPILE_COMMANDS=ON", "cmake --build build/self --target devnull-symphony --parallel"].join("\n");
}
function selfScript() {
	return [
		{
			level: "info",
			state: "configuring",
			text: "cmake -S symphony -B build/self -G Ninja -DCMAKE_BUILD_TYPE=Release -DSYMPHONY_SELF_BUILD=ON -DCMAKE_EXPORT_COMPILE_COMMANDS=ON"
		},
		{
			level: "info",
			text: "-- The CXX compiler identification is GNU 14.2.0"
		},
		{
			level: "info",
			text: "-- Configuring Symphony 0.1.0"
		},
		{
			level: "ok",
			state: "compiling",
			text: "-- Build files have been written to: build/self"
		},
		{
			level: "info",
			text: "[1/4] Building CXX object CMakeFiles/devnull-symphony.dir/src/crypto/Sha256.cpp.o"
		},
		{
			level: "info",
			text: "[2/4] Building CXX object CMakeFiles/devnull-symphony.dir/src/sign/ArtifactSigner.cpp.o"
		},
		{
			level: "info",
			text: "[3/4] Building CXX object CMakeFiles/devnull-symphony.dir/src/update/SelfUpdater.cpp.o"
		},
		{
			level: "info",
			text: "[4/4] Linking CXX executable devnull-symphony"
		},
		{
			level: "ok",
			state: "staged",
			text: "staged build/self/devnull-symphony"
		},
		{
			level: "ok",
			text: `sha256 ${selfManifestDigest()}  ${new TextEncoder().encode(SELF_MANIFEST).length} bytes  build/self/symphony.self.txt`
		}
	];
}
function renderJournal(input) {
	const lines = [
		"# Symphony debate journal",
		"",
		`- Mode: ${input.mode}`,
		`- Task: ${input.task || "(empty)"}`,
		`- SHA-256: ${input.hash || "(none)"}`,
		"",
		"## Transcript",
		""
	];
	if (!input.turns.length) lines.push("_No turns._", "");
	for (const turn of input.turns) {
		if (turn.fromOperator) {
			lines.push(`### Override`, "", turn.reply, "");
			continue;
		}
		lines.push(`### Round ${turn.round} · ${turn.role} · ${turn.providerId}`, "", turn.reply.trim() || "(empty)", "");
		if (turn.code.trim()) lines.push("```" + (turn.language || "cpp"), turn.code.trim(), "```", "");
	}
	if (input.finalCode.trim()) lines.push("## Final buffer", "", "```cpp", input.finalCode.trim(), "```", "");
	const markdown = lines.join("\n");
	return {
		markdown,
		json: JSON.stringify({
			mode: input.mode,
			task: input.task,
			hash: input.hash,
			turns: input.turns.map((turn) => ({
				round: turn.round,
				seat: turn.seat,
				providerId: turn.providerId,
				role: turn.role,
				reply: turn.reply,
				code: turn.code,
				fromOperator: turn.fromOperator
			})),
			finalCode: input.finalCode,
			markdown
		}, null, 2)
	};
}
var LEVEL_CLASS = {
	info: "text-fg",
	ok: "text-ok",
	warn: "text-warn",
	error: "text-danger"
};
function fileTitle(path) {
	const slash = path.lastIndexOf("/");
	return slash < 0 ? path : path.slice(slash + 1);
}
function landedTitle(language) {
	if (language === "json") return "landed.json";
	if (language === "javascript") return "landed.js";
	if (language === "cmake") return "landed.cmake";
	if (language === "text") return "landed.txt";
	return "landed.cpp";
}
function langLabel(language) {
	if (language === "cpp") return "C++";
	if (language === "javascript") return "JS";
	if (language === "cmake") return "CMake";
	if (language === "json") return "JSON";
	return language.toUpperCase();
}
function cursorAt(body, offset) {
	const parts = body.slice(0, offset).split("\n");
	return {
		line: parts.length,
		column: parts[parts.length - 1].length + 1
	};
}
var tabSeed = 1;
function IdeShell() {
	const first = CORE_FILES[0];
	const [modeId, setModeId] = (0, import_react.useState)(workspace_modes_default$1.activeModeId);
	const [pane, setPane] = (0, import_react.useState)("editor");
	const [showTree, setShowTree] = (0, import_react.useState)(true);
	const [showHandler, setShowHandler] = (0, import_react.useState)(true);
	const [showConsole, setShowConsole] = (0, import_react.useState)(true);
	const [showSim, setShowSim] = (0, import_react.useState)(false);
	const [simTrial, setSimTrial] = (0, import_react.useState)(false);
	const [simVerdict, setSimVerdict] = (0, import_react.useState)("no-entry");
	const [simNonce, setSimNonce] = (0, import_react.useState)(0);
	const [split, setSplit] = (0, import_react.useState)(false);
	const [patch, setPatch] = (0, import_react.useState)(null);
	const [paletteOpen, setPaletteOpen] = (0, import_react.useState)(false);
	const [settingsOpen, setSettingsOpen] = (0, import_react.useState)(false);
	const [brainOpen, setBrainOpen] = (0, import_react.useState)(false);
	const [paletteQuery, setPaletteQuery] = (0, import_react.useState)("");
	const [paletteIndex, setPaletteIndex] = (0, import_react.useState)(0);
	const [filter, setFilter] = (0, import_react.useState)("");
	const [tabs, setTabs] = (0, import_react.useState)([{
		id: "t0",
		path: first.path,
		title: fileTitle(first.path),
		body: first.body,
		language: first.language,
		dirty: false,
		landed: false
	}]);
	const [activeId, setActiveId] = (0, import_react.useState)("t0");
	const [cursor, setCursor] = (0, import_react.useState)({
		line: 1,
		column: 1
	});
	const [buildState, setBuildState] = (0, import_react.useState)("idle");
	const [selfState, setSelfState] = (0, import_react.useState)("idle");
	const [signHex, setSignHex] = (0, import_react.useState)("");
	const [log, setLog] = (0, import_react.useState)([{
		level: "info",
		text: "Symphony console. Type help."
	}]);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [history, setHistory] = (0, import_react.useState)([]);
	const [historyIndex, setHistoryIndex] = (0, import_react.useState)(0);
	const [flagList, setFlagList] = (0, import_react.useState)([]);
	const [buildProblems, setBuildProblems] = (0, import_react.useState)([]);
	const [frames, setFrames] = (0, import_react.useState)([]);
	const [lastDap, setLastDap] = (0, import_react.useState)("");
	const [wrapper, setWrapper] = (0, import_react.useState)(workspace_modes_default$1.promptWrapper);
	const [preamble, setPreamble] = (0, import_react.useState)(workspace_modes_default$1.modes[0].ai.systemPreamble);
	const [heads, setHeads] = (0, import_react.useState)({});
	const [commits, setCommits] = (0, import_react.useState)([]);
	const [sideTab, setSideTab] = (0, import_react.useState)("tree");
	const [bottomTab, setBottomTab] = (0, import_react.useState)("console");
	const logRef = (0, import_react.useRef)(null);
	const paletteRef = (0, import_react.useRef)(null);
	const lspRef = (0, import_react.useRef)(new LspSession());
	const dapRef = (0, import_react.useRef)(new DapSession());
	const buildGen = (0, import_react.useRef)(0);
	const buildTimer = (0, import_react.useRef)(0);
	const selfGen = (0, import_react.useRef)(0);
	const selfTimer = (0, import_react.useRef)(0);
	const selfDigest = (0, import_react.useRef)("");
	const sealRef = (0, import_react.useRef)(null);
	const debateRef = (0, import_react.useRef)(null);
	const lkgRef = (0, import_react.useRef)(null);
	const jumpRef = (0, import_react.useRef)(null);
	const mode = workspace_modes_default$1.modes.find((item) => item.id === modeId) ?? workspace_modes_default$1.modes[0];
	const treeMode = mode.ui.projectTree;
	const treeKind = treeMode === "hidden" || treeMode === "simplified" || treeMode === "full" ? treeMode : "full";
	const lspOn = mode.ui.lspDiagnostics;
	const dapOn = mode.ui.dapDebugger;
	const inspect = mode.ui.jsonRpcInspector;
	const splitOn = mode.ui.splitEditors && split;
	const signingOn = mode.ui.sha256Signing;
	const selfOn = mode.ui.selfCompiler;
	const building = buildState === "configuring" || buildState === "building";
	const selfBusy = selfState === "configuring" || selfState === "compiling";
	const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];
	const nodes = (0, import_react.useMemo)(() => projectTree(treeKind), [treeKind]);
	const projectTools = (0, import_react.useMemo)(() => sideTabs(mode.ui), [mode]);
	const liveProblems = (0, import_react.useMemo)(() => active ? scanBuffer(active.path || active.title, active.body) : [], [active]);
	const problems = (0, import_react.useMemo)(() => [...liveProblems, ...buildProblems], [liveProblems, buildProblems]);
	const changes = (0, import_react.useMemo)(() => tabs.flatMap((tab) => {
		const key = tab.path || tab.id;
		const head = heads[key] ?? (tab.path ? fileByPath(tab.path)?.body ?? "" : "");
		if (tab.body === head) return [];
		return [{
			key,
			label: tab.path || tab.title,
			kind: tab.path ? "M" : "A"
		}];
	}), [tabs, heads]);
	const painted = (0, import_react.useMemo)(() => {
		if (!active) return [];
		const rows = [];
		let comment = false;
		for (const line of active.body.split("\n")) {
			const next = highlightLine(line, active.language, comment);
			rows.push(next);
			comment = next.inComment;
		}
		return rows;
	}, [active]);
	(0, import_react.useEffect)(() => {
		setPreamble(mode.ai.systemPreamble);
		if (!mode.ui.splitEditors) {
			setPatch(null);
			setSimTrial(false);
		}
		if (!projectTools.some((item) => item.id === sideTab)) setSideTab("tree");
		if (bottomTab !== "console") {
			if (!(bottomTab === "problems" && mode.ui.lspDiagnostics || bottomTab === "flags" && mode.ui.compilerFlags || bottomTab === "debug" && mode.ui.dapDebugger || bottomTab === "prompt" && mode.ui.promptTemplateEditor || bottomTab === "rpc" && mode.ui.jsonRpcInspector || bottomTab === "inject" && mode.ui.domInjector || bottomTab === "selectors" && mode.ui.selectorHotReload || bottomTab === "memory" && mode.ui.memoryProfiler || bottomTab === "theme" && mode.ui.qssTweaker || bottomTab === "json" && mode.ui.rawJsonConfigs || bottomTab === "design" && mode.ui.designCanvas)) setBottomTab("console");
		}
	}, [modeId]);
	(0, import_react.useEffect)(() => {
		const node = logRef.current;
		if (!node) return;
		node.scrollTop = node.scrollHeight;
	}, [log]);
	(0, import_react.useEffect)(() => {
		const jump = jumpRef.current;
		if (!jump || active?.path !== jump.path) return;
		jumpRef.current = null;
		const area = document.querySelector("[data-ide-input]");
		if (!area || !active) return;
		const lines = active.body.split("\n");
		const clampedLine = Math.min(jump.line, Math.max(1, lines.length));
		const column = Math.max(1, jump.column);
		const offset = lines.slice(0, clampedLine - 1).join("\n").length + (clampedLine > 1 ? 1 : 0) + (column - 1);
		const bounded = Math.min(offset, area.value.length);
		area.focus();
		area.setSelectionRange(bounded, bounded);
		const scroller = document.querySelector("[data-ide-editor]");
		if (scroller) scroller.scrollTop = Math.max(0, (clampedLine - 1) * 20 - 48);
		setCursor({
			line: clampedLine,
			column
		});
	}, [active, activeId]);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
				event.preventDefault();
				setPaletteOpen((open) => !open);
				setPaletteQuery("");
				setPaletteIndex(0);
				return;
			}
			if ((event.ctrlKey || event.metaKey) && event.key === ",") {
				event.preventDefault();
				setSettingsOpen(true);
				return;
			}
			if (event.key === "Escape") {
				setPaletteOpen(false);
				setSettingsOpen(false);
				setBrainOpen(false);
			}
		};
		window.addEventListener("keydown", onKey, true);
		return () => window.removeEventListener("keydown", onKey, true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!paletteOpen) return;
		paletteRef.current?.focus();
	}, [paletteOpen]);
	const buildSeen = (0, import_react.useRef)("idle");
	(0, import_react.useEffect)(() => {
		if (buildSeen.current === buildState) return;
		buildSeen.current = buildState;
		if (buildState === "succeeded") brainNote("build-ok");
		if (buildState === "failed") brainNote("build-fail");
	}, [buildState]);
	const verdictSeen = (0, import_react.useRef)("");
	(0, import_react.useEffect)(() => {
		if (simVerdict !== "passed" && simVerdict !== "failed") return;
		const key = `${simNonce}:${simVerdict}`;
		if (verdictSeen.current === key) return;
		verdictSeen.current = key;
		brainNote(simVerdict === "passed" ? "trial-pass" : "trial-fail");
	}, [simVerdict, simNonce]);
	function push(level, text, link) {
		const parts = text.split("\n");
		setLog((current) => [...current, ...parts.map((line, index) => ({
			level,
			text: line,
			...link && index === parts.length - 1 ? link : {}
		}))]);
	}
	function jumpTo(path, line, column) {
		jumpRef.current = {
			path,
			line,
			column
		};
		openPath(path);
		setCursor({
			line,
			column
		});
		setPane("editor");
	}
	function openPath(path) {
		const file = fileByPath(path);
		if (!file) {
			push("error", `not a file: ${path}`);
			return;
		}
		const existing = tabs.find((tab) => tab.path === path);
		if (existing) setActiveId(existing.id);
		else {
			const id = `t${tabSeed++}`;
			setTabs((current) => [...current, {
				id,
				path: file.path,
				title: fileTitle(file.path),
				body: file.body,
				language: file.language,
				dirty: false,
				landed: false
			}]);
			setActiveId(id);
		}
		setPane("editor");
		push("ok", `opened ${path}`);
	}
	function revealConsole() {
		setShowConsole(true);
		setBottomTab("console");
		if (window.matchMedia("(max-width: 1023px)").matches) setPane("console");
	}
	function editorLabel(tab) {
		return tab.path || tab.title || "editor";
	}
	function land(code, language, asDiff = false) {
		const lang = language || "cpp";
		if (asDiff && mode.ui.splitEditors && active) {
			setPatch({
				base: active.body,
				next: code,
				language: lang
			});
			setSplit(true);
			setPane("editor");
			push("ok", "patch ready in the split");
			return;
		}
		const title = landedTitle(lang);
		const existing = tabs.find((tab) => tab.landed);
		if (existing) {
			setTabs((current) => current.map((tab) => tab.id === existing.id ? {
				...tab,
				title,
				body: code,
				language: lang,
				dirty: false
			} : tab));
			setActiveId(existing.id);
		} else {
			const id = `t${tabSeed++}`;
			setTabs((current) => [...current, {
				id,
				path: "",
				title,
				body: code,
				language: lang,
				dirty: false,
				landed: true
			}]);
			setActiveId(id);
		}
		setPane("editor");
		push("ok", `editor received ${lang}`);
	}
	function acceptPatch() {
		if (!patch || !active) return;
		const next = patch.next;
		const lang = patch.language;
		setTabs((current) => current.map((tab) => tab.id === active.id ? {
			...tab,
			body: next,
			language: lang || tab.language,
			dirty: true
		} : tab));
		setPatch(null);
		setSimTrial(false);
		push("ok", "patch accepted");
	}
	function discardPatch() {
		setPatch(null);
		setSimTrial(false);
		push("info", "patch discarded");
	}
	function revealSim() {
		setShowSim(true);
		if (window.matchMedia("(max-width: 1023px)").matches) setPane("sim");
	}
	function runBuffer() {
		setSimTrial(false);
		setSimNonce((value) => value + 1);
		revealSim();
		push("info", "guest running the editor");
	}
	function runPatch() {
		if (!patch) {
			push("warn", "no patch");
			return;
		}
		setSimTrial(true);
		setSimNonce((value) => value + 1);
		revealSim();
		push("info", "trial running in the guest");
	}
	function runSim(args) {
		const sub = args[0] ?? "status";
		if (sub === "status") return {
			level: "info",
			text: `sim ${simVerdict}${simTrial ? " trial" : ""}`
		};
		if (args.length > 1) return {
			level: "error",
			text: "usage: sim status|run|trial"
		};
		if (sub === "run") {
			runBuffer();
			return {
				level: "info",
				text: "sim run"
			};
		}
		if (sub === "trial") {
			if (!patch) return {
				level: "warn",
				text: "no patch"
			};
			runPatch();
			return {
				level: "info",
				text: "sim trial"
			};
		}
		return {
			level: "error",
			text: "usage: sim status|run|trial"
		};
	}
	function describe(label, frame) {
		const taken = takeFrame(frame);
		const text = taken.status !== "ok" ? `${label} frame ${taken.status}` : inspect ? `${label}  ${taken.payload.length} bytes\n${frame}` : `${label}  ${taken.payload.length} bytes`;
		setFrames((current) => [...current, {
			label,
			text
		}].slice(-24));
		if (label.startsWith("dap")) setLastDap(frame);
		return text;
	}
	function run(line) {
		const trimmed = line.trim();
		if (!trimmed) return;
		setHistory((current) => [...current, trimmed]);
		setHistoryIndex(history.length + 1);
		push("info", `> ${trimmed}`);
		const tokens = trimmed.match(/"([^"]*)"|(\S+)/g)?.map((token) => token.replace(/^"|"$/g, "")) ?? [];
		const reply = command(tokens[0] ?? "", tokens.slice(1));
		if (reply) push(reply.level, reply.text);
	}
	function command(name, args) {
		if (name === "help") return {
			level: "info",
			text: "clear  echo  pwd  ls  open  goto  version  history  mode  tabs  split  lsp  dap  build  sign  self  journal  sim  brain  settings"
		};
		if (name === "clear") {
			setLog([]);
			return null;
		}
		if (name === "echo") return {
			level: "info",
			text: args.join(" ")
		};
		if (name === "pwd") return {
			level: "info",
			text: "symphony"
		};
		if (name === "ls") {
			const path = args[0] ?? "";
			const entries = listDirectory(path);
			if (path && entries.length === 0 && !fileByPath(path)) return {
				level: "error",
				text: `not a directory: ${path}`
			};
			return {
				level: "info",
				text: entries.length ? entries.join("\n") : "(empty)"
			};
		}
		if (name === "open") {
			if (!args[0]) return {
				level: "error",
				text: "usage: open <path>"
			};
			openPath(args[0]);
			return null;
		}
		if (name === "goto") {
			const line = Number(args[0]);
			const column = args[1] ? Number(args[1]) : 1;
			if (!Number.isInteger(line) || line < 1 || !Number.isInteger(column) || column < 1) return {
				level: "error",
				text: "usage: goto <line> [column]"
			};
			if (!active) return {
				level: "error",
				text: "no editor"
			};
			const lines = active.body.split("\n");
			const clamped = Math.min(line, Math.max(1, lines.length));
			const offset = lines.slice(0, clamped - 1).join("\n").length + (clamped > 1 ? 1 : 0) + (column - 1);
			setCursor({
				line: clamped,
				column
			});
			const area = document.querySelector("[data-ide-input]");
			if (area) {
				area.focus();
				area.setSelectionRange(offset, offset);
			}
			return {
				level: "info",
				text: `${clamped}:${column}`
			};
		}
		if (name === "version") return {
			level: "info",
			text: `/dev/null: Symphony 0.1.0  ${mode.id}`
		};
		if (name === "history") return {
			level: "info",
			text: history.length ? history.join("\n") : "(empty)"
		};
		if (name === "mode") {
			if (!args[0]) return {
				level: "info",
				text: mode.id
			};
			if (!workspace_modes_default$1.modes.some((item) => item.id === args[0])) return {
				level: "error",
				text: `unknown mode: ${args[0]}`
			};
			setModeId(args[0]);
			return {
				level: "info",
				text: args[0]
			};
		}
		if (name === "tabs") return {
			level: "info",
			text: `${tabs.length} tab(s)`
		};
		if (name === "split") {
			if (!mode.ui.splitEditors) return {
				level: "warn",
				text: "split editors are off in this mode"
			};
			const on = args[0] ? args[0] !== "off" : !split;
			setSplit(on);
			return {
				level: "info",
				text: on ? "split on" : "split off"
			};
		}
		if (name === "lsp") return runLsp(args);
		if (name === "dap") return runDap(args);
		if (name === "build") return runBuild(args);
		if (name === "sign") return runSign(args);
		if (name === "self") return runSelf(args);
		if (name === "journal") return runJournal(args[0] === "json" ? "json" : "markdown");
		if (name === "sim") return runSim(args);
		if (name === "brain") return runBrain(args);
		if (name === "settings") {
			setSettingsOpen(true);
			return {
				level: "info",
				text: "settings"
			};
		}
		return {
			level: "error",
			text: `unknown command: ${name}`
		};
	}
	function cablaView() {
		return {
			modeId: mode.id,
			signing: mode.ui.sha256Signing,
			selfCompiler: mode.ui.selfCompiler,
			inject: mode.ui.domInjector,
			design: mode.ui.designCanvas,
			pulse: mode.ui.neuralPulse
		};
	}
	function runBrain(args) {
		const sub = args[0] || "status";
		if (sub === "status") return {
			level: "info",
			text: brainStatus()
		};
		if (sub === "train") {
			const decision = cablaAllow("operator", cablaView(), "brain-train");
			if (!decision.allowed) return {
				level: "warn",
				text: decision.reason
			};
			const pieces = active ? [{
				source: active.title || "editor",
				text: active.body
			}] : [];
			const journal = debateRef.current?.turns.map((turn) => turn.reply).join("\n") ?? "";
			if (journal.trim()) pieces.push({
				source: "journal",
				text: journal
			});
			if (!pieces.length) return {
				level: "warn",
				text: "nothing to train"
			};
			return {
				level: "ok",
				text: brainTrain(pieces)
			};
		}
		if (sub === "recall") {
			const hits = brainRecall(args.slice(1).join(" ") || active?.body.slice(0, 80) || "", 3);
			if (!hits.length) return {
				level: "info",
				text: "recall empty"
			};
			return {
				level: "ok",
				text: hits.map((hit) => `${hit.source} ${hit.score.toFixed(2)} ${hit.text}`).join("\n")
			};
		}
		if (sub === "reset") {
			const decision = cablaAllow("operator", cablaView(), "brain-reset");
			if (!decision.allowed) return {
				level: "warn",
				text: decision.reason
			};
			return {
				level: "ok",
				text: brainReset()
			};
		}
		if (sub === "dock") {
			setBrainOpen(true);
			return {
				level: "info",
				text: "brain dock"
			};
		}
		return {
			level: "error",
			text: "usage: brain status|train|recall <query>|reset|dock"
		};
	}
	function applyDesign(title, body, language) {
		const decision = cablaAllow("operator", cablaView(), "design-apply");
		if (!decision.allowed) {
			push("warn", decision.reason);
			return;
		}
		const id = `t${tabSeed++}`;
		setTabs((current) => [...current, {
			id,
			path: "",
			title,
			body,
			language,
			dirty: true,
			landed: false
		}]);
		setActiveId(id);
		setPane("editor");
		push("ok", `wrote ${title}`);
	}
	function runJournal(kind) {
		const snap = debateRef.current;
		const hash = active ? sha256HexBytes(new TextEncoder().encode(active.body)) : snap?.finalCode ? sha256HexBytes(new TextEncoder().encode(snap.finalCode)) : "";
		const doc = renderJournal({
			mode: mode.id,
			task: snap?.task ?? "",
			turns: snap?.turns ?? [],
			finalCode: snap?.finalCode || active?.body || "",
			hash
		});
		try {
			localStorage.setItem("symphony.journal.md", doc.markdown);
			localStorage.setItem("symphony.journal.json", doc.json);
		} catch {}
		const body = kind === "json" ? doc.json : doc.markdown;
		return {
			level: "ok",
			text: `wrote symphony-journal.${kind === "json" ? "json" : "md"}\n${body.slice(0, 1200)}`
		};
	}
	function workspaceJsonError() {
		try {
			const modes = JSON.parse(JSON.stringify(workspace_modes_default$1));
			const selectors = JSON.parse(JSON.stringify(ai_selectors_default$1));
			if (!Array.isArray(modes.modes) || modes.modes.length < 1) return "modes json invalid";
			if (!Array.isArray(selectors.providers) || selectors.providers.length < 1) return "selectors json invalid";
			return null;
		} catch {
			return "json invalid";
		}
	}
	function runBuild(args) {
		const sub = args[0];
		if (sub === "status") return {
			level: "info",
			text: `build ${buildState}`
		};
		if (!mode.ui.runBuild) return {
			level: "warn",
			text: "build is off in this mode"
		};
		if (sub === "stop") {
			window.clearTimeout(buildTimer.current);
			buildGen.current += 1;
			setBuildState("cancelled");
			push("warn", "build cancelled");
			return {
				level: "info",
				text: "build stopped"
			};
		}
		const unknown = args.filter((arg) => arg !== "clean" && arg !== "break" && arg !== "status" && arg !== "stop" && !arg.startsWith("-D") && !arg.startsWith("-W"));
		if (unknown.length) return {
			level: "error",
			text: `unknown build argument: ${unknown[0]}`
		};
		const typed = args.filter((arg) => arg.startsWith("-D") || arg.startsWith("-W"));
		if (typed.length && !mode.ui.compilerFlags) return {
			level: "warn",
			text: "compiler flags are off in this mode"
		};
		if (building) return {
			level: "warn",
			text: "build already running"
		};
		const kind = sub === "clean" ? "clean" : sub === "break" ? "break" : "build";
		const merged = mode.ui.compilerFlags ? Array.from(/* @__PURE__ */ new Set([...flagList, ...typed])) : [];
		const script = buildScript(kind, kind === "clean" ? [] : merged);
		window.clearTimeout(buildTimer.current);
		const gen = ++buildGen.current;
		revealConsole();
		let index = 0;
		const step = () => {
			if (gen !== buildGen.current) return;
			const line = script.lines[index];
			if (!line) return;
			if (line.state) setBuildState(line.state);
			const diagnostic = parseDiagnostic(line.text);
			if (index === 0) setBuildProblems([]);
			if (diagnostic) setBuildProblems((current) => [...current, {
				file: diagnostic.file,
				line: diagnostic.line,
				column: diagnostic.column,
				severity: diagnostic.severity,
				message: diagnostic.message,
				source: "build"
			}]);
			push(line.level, line.text, diagnostic ? {
				file: diagnostic.file,
				line: diagnostic.line,
				column: diagnostic.column
			} : void 0);
			index += 1;
			if (index < script.lines.length) buildTimer.current = window.setTimeout(step, 50);
		};
		step();
		return null;
	}
	function runSign(args) {
		if (args[0] === "status") {
			if (!mode.ui.sha256Signing) return {
				level: "warn",
				text: "sign off"
			};
			return {
				level: "info",
				text: signHex ? `sign ${signHex.slice(0, 12)}` : "sign none"
			};
		}
		if (!mode.ui.sha256Signing) return {
			level: "warn",
			text: "signing is off in this mode"
		};
		if (args.length === 0) {
			if (!active) return {
				level: "error",
				text: "no editor"
			};
			const bytes = new TextEncoder().encode(active.body);
			const hex = sha256HexBytes(bytes);
			sealRef.current = {
				label: editorLabel(active),
				source: "editor",
				hex,
				bytes: bytes.length
			};
			setSignHex(hex);
			revealConsole();
			return {
				level: "ok",
				text: `sha256 ${hex}  ${bytes.length} bytes  ${editorLabel(active)}`
			};
		}
		if (args[0] === "verify") {
			const seal = sealRef.current;
			if (!seal) return {
				level: "warn",
				text: "nothing signed"
			};
			const current = seal.source === "text" ? new TextEncoder().encode(seal.text ?? "") : active && editorLabel(active) === seal.label ? new TextEncoder().encode(active.body) : null;
			if (!current) return {
				level: "error",
				text: "signature mismatch"
			};
			const hex = sha256HexBytes(current);
			if (hex === seal.hex) return {
				level: "ok",
				text: `signature matches  ${hex}`
			};
			return {
				level: "error",
				text: "signature mismatch"
			};
		}
		if (args[0] === "text") {
			if (args.length < 2) return {
				level: "error",
				text: "usage: sign text <payload>"
			};
			const text = args.slice(1).join(" ");
			const bytes = new TextEncoder().encode(text);
			const hex = sha256HexBytes(bytes);
			sealRef.current = {
				label: "text",
				source: "text",
				hex,
				bytes: bytes.length,
				text
			};
			setSignHex(hex);
			revealConsole();
			return {
				level: "ok",
				text: `sha256 ${hex}  ${bytes.length} bytes  text`
			};
		}
		return {
			level: "error",
			text: "usage: sign [text <payload>|verify|status]"
		};
	}
	function runSelf(args) {
		const sub = args[0] ?? "build";
		if (sub === "status") {
			if (!mode.ui.selfCompiler) return {
				level: "warn",
				text: "self compiler is off in this mode"
			};
			return {
				level: "info",
				text: `self ${selfState}`
			};
		}
		if (!mode.ui.selfCompiler) return {
			level: "warn",
			text: "self compiler is off in this mode"
		};
		if (args.length > 1) return {
			level: "error",
			text: "usage: self status|plan|build|apply|stop|rollback"
		};
		if (sub === "plan") return {
			level: "info",
			text: selfPlanText()
		};
		if (sub === "stop") {
			if (!selfBusy) return {
				level: "info",
				text: "self compiler is idle"
			};
			window.clearTimeout(selfTimer.current);
			selfGen.current += 1;
			setSelfState("cancelled");
			push("warn", "self compiler cancelled");
			return null;
		}
		if (sub === "apply") {
			if (selfState !== "staged") return {
				level: "warn",
				text: "nothing staged"
			};
			if (problems.length > 0) return {
				level: "error",
				text: `problems block apply (${problems.length})`
			};
			const jsonError = workspaceJsonError();
			if (jsonError) return {
				level: "error",
				text: jsonError
			};
			const digest = selfManifestDigest();
			if (digest !== selfDigest.current) return {
				level: "error",
				text: "signature mismatch"
			};
			setSelfState("applied");
			revealConsole();
			return {
				level: "ok",
				text: `signature matches  ${digest}\napplied  ${digest}`
			};
		}
		if (sub === "rollback") {
			const snap = lkgRef.current;
			if (!snap) return {
				level: "warn",
				text: "no lkg snapshot"
			};
			setTabs((current) => current.map((tab) => tab.id === snap.id ? {
				...tab,
				body: snap.body,
				dirty: true
			} : tab));
			setSelfState("idle");
			return {
				level: "ok",
				text: `rolled back ${snap.title}  ${snap.digest.slice(0, 12)}`
			};
		}
		if (sub === "build") {
			if (selfBusy) return {
				level: "warn",
				text: "self compiler already running"
			};
			if (active) {
				const digest = sha256HexBytes(new TextEncoder().encode(active.body));
				lkgRef.current = {
					id: active.id,
					title: active.title,
					body: active.body,
					digest
				};
				push("info", `lkg snapshot ${digest.slice(0, 12)}  ${active.title}`);
			}
			selfDigest.current = selfManifestDigest();
			const script = selfScript();
			window.clearTimeout(selfTimer.current);
			const gen = ++selfGen.current;
			revealConsole();
			let index = 0;
			const step = () => {
				if (gen !== selfGen.current) return;
				const line = script[index];
				if (!line) return;
				if (line.state) setSelfState(line.state);
				const parts = line.text.split(" ");
				if (parts[0] === "sha256" && parts[1]) selfDigest.current = parts[1];
				push(line.level, line.text);
				index += 1;
				if (index < script.length) selfTimer.current = window.setTimeout(step, 40);
			};
			step();
			return {
				level: "info",
				text: "self compiler started"
			};
		}
		return {
			level: "error",
			text: "usage: self status|plan|build|apply|stop|rollback"
		};
	}
	function runLsp(args) {
		const commandName = args[0];
		if (!commandName) return {
			level: "info",
			text: "usage: lsp status|initialize|initialized|open|hover|complete|definition|shutdown|exit"
		};
		if (commandName === "status") return {
			level: "info",
			text: `lsp idle  pending ${lspRef.current.pending.size}`
		};
		if (!lspOn) return {
			level: "warn",
			text: "lsp is off in this mode"
		};
		if (commandName === "initialize") {
			const framed = lspRef.current.initialize("file:///symphony");
			return {
				level: "info",
				text: describe(`lsp initialize #${framed.id}`, framed.frame)
			};
		}
		if (commandName === "initialized") {
			lspRef.current.notify("initialized", {});
			return {
				level: "info",
				text: "lsp initialized"
			};
		}
		if (commandName === "open" || commandName === "change") {
			if (!active) return {
				level: "error",
				text: "no editor"
			};
			const uri = active.path ? `file:///symphony/${active.path}` : `untitled:${active.title}`;
			const method = commandName === "open" ? "textDocument/didOpen" : "textDocument/didChange";
			const note = commandName === "open" ? lspRef.current.notify(method, { textDocument: {
				uri,
				languageId: active.language,
				version: 1,
				text: active.body
			} }) : lspRef.current.notify(method, {
				textDocument: {
					uri,
					version: 2
				},
				contentChanges: [{ text: active.body }]
			});
			return {
				level: "info",
				text: describe(`lsp ${method}`, note.frame)
			};
		}
		if (commandName === "hover" || commandName === "complete" || commandName === "definition") {
			if (!active) return {
				level: "error",
				text: "no editor"
			};
			const line = args[1] ? Number(args[1]) - 1 : cursor.line - 1;
			const character = args[2] ? Number(args[2]) - 1 : cursor.column - 1;
			const method = commandName === "hover" ? "textDocument/hover" : commandName === "complete" ? "textDocument/completion" : "textDocument/definition";
			const uri = active.path ? `file:///symphony/${active.path}` : `untitled:${active.title}`;
			const framed = lspRef.current.request(method, {
				textDocument: { uri },
				position: {
					line,
					character
				}
			});
			return {
				level: "info",
				text: describe(`lsp ${method} #${framed.id}`, framed.frame)
			};
		}
		if (commandName === "shutdown") return {
			level: "info",
			text: `lsp shutdown #${lspRef.current.request("shutdown").id}`
		};
		if (commandName === "exit") {
			lspRef.current.notify("exit");
			return {
				level: "info",
				text: "lsp exit"
			};
		}
		return {
			level: "error",
			text: `unknown lsp command: ${commandName}`
		};
	}
	function runDap(args) {
		const commandName = args[0];
		if (!commandName) return {
			level: "info",
			text: "usage: dap status|initialize|launch|break|threads|continue|disconnect"
		};
		if (commandName === "status") return {
			level: "info",
			text: `dap idle  pending ${dapRef.current.pending.size}`
		};
		if (!dapOn) return {
			level: "warn",
			text: "dap is off in this mode"
		};
		const session = dapRef.current;
		if (commandName === "initialize") {
			const framed = session.request("initialize", {
				clientID: "devnull-symphony",
				clientName: "/dev/null: Symphony",
				adapterID: "symphony",
				linesStartAt1: true,
				columnsStartAt1: true,
				pathFormat: "path"
			});
			return {
				level: "info",
				text: describe(`dap initialize #${framed.id}`, framed.frame)
			};
		}
		if (commandName === "launch" || commandName === "attach") {
			const framed = session.request(commandName, {
				noDebug: false,
				...args[1] ? { program: args.slice(1).join(" ") } : {}
			});
			return {
				level: "info",
				text: describe(`dap ${commandName} #${framed.id}`, framed.frame)
			};
		}
		if (commandName === "break") {
			if (!active) return {
				level: "error",
				text: "no editor"
			};
			const line = args[1] ? Number(args[1]) : cursor.line;
			const path = active.path || active.title;
			const framed = session.request("setBreakpoints", {
				source: { path },
				breakpoints: [{ line }]
			});
			return {
				level: "info",
				text: describe(`dap setBreakpoints #${framed.id} ${path}:${line}`, framed.frame)
			};
		}
		if (commandName === "configured") return {
			level: "info",
			text: `dap configurationDone #${session.request("configurationDone").id}`
		};
		if (commandName === "threads") return {
			level: "info",
			text: `dap threads #${session.request("threads").id}`
		};
		if (commandName === "continue" || commandName === "next" || commandName === "pause") return {
			level: "info",
			text: `dap ${commandName} #${session.request(commandName === "continue" ? "continue" : commandName, { threadId: Number(args[1] ?? 1) }).id}`
		};
		if (commandName === "disconnect") return {
			level: "info",
			text: `dap disconnect #${session.request("disconnect", { terminateDebuggee: true }).id}`
		};
		return {
			level: "error",
			text: `unknown dap command: ${commandName}`
		};
	}
	function edit(body) {
		if (!active) return;
		setTabs((current) => current.map((tab) => tab.id === active.id ? {
			...tab,
			body,
			dirty: true
		} : tab));
	}
	function closeTab(id) {
		const remaining = tabs.filter((tab) => tab.id !== id);
		setTabs(remaining);
		if (activeId === id) setActiveId(remaining[0]?.id ?? "");
	}
	function focusLine(line, column = 1) {
		if (!active) return;
		if (active.path) {
			jumpTo(active.path, line, column);
			return;
		}
		const lines = active.body.split("\n");
		const clamped = Math.min(Math.max(1, line), Math.max(1, lines.length));
		setCursor({
			line: clamped,
			column
		});
		setPane("editor");
		window.setTimeout(() => {
			const area = document.querySelector("[data-ide-input]");
			if (!area) return;
			const offset = lines.slice(0, clamped - 1).join("\n").length + (clamped > 1 ? 1 : 0) + (column - 1);
			const bounded = Math.min(offset, area.value.length);
			area.focus();
			area.setSelectionRange(bounded, bounded);
		}, 0);
	}
	function openChange(key) {
		const tab = tabs.find((item) => (item.path || item.id) === key);
		if (!tab) return;
		if (tab.path) openPath(tab.path);
		else {
			setActiveId(tab.id);
			setPane("editor");
		}
	}
	function commitGit(message, keys) {
		setHeads((current) => {
			const next = { ...current };
			for (const tab of tabs) {
				const key = tab.path || tab.id;
				if (keys.includes(key)) next[key] = tab.body;
			}
			return next;
		});
		setTabs((current) => current.map((tab) => keys.includes(tab.path || tab.id) ? {
			...tab,
			dirty: false
		} : tab));
		setCommits((current) => [{
			message,
			files: keys
		}, ...current].slice(0, 12));
	}
	function openProblem(problem) {
		if (problem.file && fileByPath(problem.file)) jumpTo(problem.file, problem.line, problem.column);
		else focusLine(problem.line, problem.column);
	}
	const editorPane = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "min-h-0 min-w-0 flex-col bg-bg0 " + (pane === "editor" ? "flex min-h-0 flex-1 " : "max-lg:hidden ") + "lg:flex lg:min-h-0 lg:flex-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex shrink-0 overflow-auto border-b border-line bg-bg1",
			"data-ide-tabs": true,
			children: tabs.map((tab) => {
				const selected = tab.id === active?.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center border-r border-line " + (selected ? "bg-bg0" : "bg-bg1"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActiveId(tab.id),
						className: "inline-flex min-h-11 items-center gap-2 px-3 font-mono text-xs " + (selected ? "text-fg" : "text-muted"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode2, {
								className: "size-3.5 shrink-0 text-cyan",
								"aria-hidden": "true"
							}),
							tab.title,
							tab.dirty ? " *" : ""
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": `Close ${tab.title}`,
						onClick: () => closeTab(tab.id),
						className: "min-h-11 px-2 text-xs text-subtle",
						children: "x"
					})]
				}, tab.id);
			})
		}), active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-h-0 flex-1 grid-rows-1 " + (patch ? "max-lg:grid-rows-2 lg:grid-cols-2" : splitOn ? "lg:grid-cols-2" : "grid-cols-1"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorSurface, {
				body: active.body,
				rows: painted,
				cursorLine: cursor.line,
				problemLines: lspOn ? liveProblems.map((problem) => problem.line) : [],
				onChange: edit,
				onCursor: (line, column) => setCursor({
					line,
					column
				})
			}), splitOn || patch ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-patch-view": patch ? "diff" : "split",
				className: "flex min-h-0 flex-col border-line " + (patch ? "border-t lg:border-t-0 lg:border-l" : "hidden border-l lg:flex"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 flex-wrap items-center gap-2 border-b border-line px-2 py-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs text-subtle",
							children: patch ? "Proposed" : "Split"
						}), patch ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"data-patch-accept": "",
								onClick: acceptPatch,
								className: "ml-auto h-11 rounded-sm border border-ok px-2 text-xs text-ok lg:h-8",
								children: "Accept Patch"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"data-patch-run": "",
								onClick: runPatch,
								className: "h-11 rounded-sm border border-cyan px-2 text-xs text-cyan lg:h-8",
								children: "Run Patch"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"data-patch-discard": "",
								onClick: discardPatch,
								className: "h-11 rounded-sm border border-line px-2 text-xs text-muted lg:h-8",
								children: "Discard"
							})
						] }) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "shell-scroll m-0 min-h-0 flex-1 overflow-auto px-3 py-2 font-mono text-xs leading-5 whitespace-pre text-muted",
						children: patch ? patch.next : tabs.find((tab) => tab.id !== active.id)?.body ?? "Open another file to fill the split."
					}),
					patch ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						"data-patch-diff": "",
						className: "shell-scroll m-0 max-h-28 shrink-0 overflow-auto border-t border-line px-3 py-2 font-mono text-xs leading-5 whitespace-pre text-cyan",
						children: unifiedDiff(patch.base, patch.next, active.title || "buffer")
					}) : null
				]
			}) : null]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-4 py-6 text-sm text-subtle",
			children: "No editor"
		})]
	});
	const paletteCommands = [
		...workspace_modes_default$1.modes.map((item) => ({
			id: `mode-${item.id}`,
			group: "Mode",
			label: item.name,
			run: () => setModeId(item.id)
		})),
		{
			id: "tree",
			group: "View",
			label: showTree ? "Hide tree" : "Show tree",
			run: () => setShowTree((value) => !value)
		},
		{
			id: "handler",
			group: "View",
			label: showHandler ? "Hide handler" : "Show handler",
			run: () => setShowHandler((value) => !value)
		},
		{
			id: "console",
			group: "View",
			label: showConsole ? "Hide console" : "Show console",
			run: () => setShowConsole((value) => !value)
		},
		{
			id: "split",
			group: "View",
			label: split ? "Close split" : "Split editor",
			run: () => run("split")
		},
		{
			id: "sim",
			group: "View",
			label: showSim ? "Close simulation" : "Open simulation",
			run: () => {
				const next = !showSim;
				setShowSim(next);
				if (!next) setPane((current) => current === "sim" ? "editor" : current);
			}
		},
		{
			id: "build",
			group: "Run",
			label: building ? "Stop build" : "Build",
			run: () => run(building ? "build stop" : "build")
		},
		{
			id: "sign",
			group: "Run",
			label: "Sign buffer",
			run: () => run("sign")
		},
		{
			id: "settings",
			group: "View",
			label: "Settings",
			run: () => setSettingsOpen(true)
		},
		{
			id: "brain",
			group: "View",
			label: "Cass Brain",
			run: () => setBrainOpen(true)
		},
		...mode.ui.designCanvas ? [{
			id: "design",
			group: "View",
			label: "Design canvas",
			run: () => {
				setShowConsole(true);
				setBottomTab("design");
			}
		}] : [],
		{
			id: "self",
			group: "Run",
			label: selfBusy ? "Stop self" : selfState === "staged" ? "Apply self" : "Self rebuild",
			run: () => run(selfBusy ? "self stop" : selfState === "staged" ? "self apply" : "self build")
		},
		{
			id: "sim-run",
			group: "Run",
			label: "Run buffer in sim",
			run: () => runBuffer()
		},
		...patch ? [{
			id: "sim-trial",
			group: "Run",
			label: "Run proposed patch",
			run: () => runPatch()
		}] : [],
		...active ? outlineSymbols(active.body, active.language).slice(0, 40).map((hit) => ({
			id: `sym-${hit.line}-${hit.name}`,
			group: "Symbol",
			label: `${hit.name} · ${hit.line}`,
			run: () => focusLine(hit.line)
		})) : []
	];
	const paletteNeedle = paletteQuery.trim().toLowerCase();
	const paletteShown = paletteCommands.filter((command) => !paletteNeedle || `${command.group} ${command.label}`.toLowerCase().includes(paletteNeedle)).slice(0, 12);
	const palettePick = paletteShown.length === 0 ? 0 : Math.min(paletteIndex, paletteShown.length - 1);
	function chooseCommand(command) {
		command.run();
		setPaletteOpen(false);
		setPaletteQuery("");
		setPaletteIndex(0);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex h-dvh min-h-0 flex-col overflow-hidden bg-bg0 text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "shrink-0 border-b border-line bg-bg1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 px-2 py-1.5 lg:grid lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-2 lg:px-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-build-button": true,
									disabled: !mode.ui.runBuild,
									onClick: () => run(building ? "build stop" : "build"),
									className: "inline-flex h-11 items-center gap-1.5 rounded-sm border border-line bg-bg2 px-2.5 text-xs font-medium text-cyan disabled:cursor-not-allowed disabled:text-subtle lg:h-8",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hammer, {
										className: "size-3.5",
										"aria-hidden": "true"
									}), building ? "Stop" : "Build"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-sign-button": true,
									disabled: !signingOn,
									onClick: () => run("sign"),
									className: "inline-flex h-11 items-center gap-1.5 rounded-sm border border-line bg-bg2 px-2.5 text-xs font-medium text-fg disabled:cursor-not-allowed disabled:text-subtle lg:h-8",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePenLine, {
										className: "size-3.5",
										"aria-hidden": "true"
									}), "Sign"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-self-button": true,
									disabled: !selfOn,
									onClick: () => run(selfBusy ? "self stop" : selfState === "staged" ? "self apply" : "self build"),
									className: "inline-flex h-11 items-center gap-1.5 rounded-sm border bg-bg2 px-2.5 text-xs font-medium disabled:cursor-not-allowed disabled:text-subtle lg:h-8 " + (selfOn && selfState === "staged" ? "border-ok text-ok" : "border-line text-fg"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
										className: "size-3.5",
										"aria-hidden": "true"
									}), !selfOn ? "Self" : selfBusy ? "Stop" : selfState === "staged" ? "Apply" : "Self"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"data-command-button": "",
									onClick: () => {
										setPaletteOpen(true);
										setPaletteQuery("");
										setPaletteIndex(0);
									},
									title: "Command palette (Ctrl+K)",
									className: "inline-flex h-11 items-center rounded-sm border border-line bg-bg2 px-2.5 text-xs font-medium text-fg lg:hidden",
									children: "Cmd"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "order-3 flex w-full min-w-0 flex-col items-center gap-1 lg:order-none lg:w-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "truncate text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted",
										children: "/dev/null:"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium text-fg",
										children: "Symphony"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex w-full gap-1 rounded-md bg-bg0 p-1 lg:w-auto",
								role: "group",
								"aria-label": "Workspace mode",
								children: workspace_modes_default$1.modes.map((item) => {
									const selected = item.id === mode.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": selected,
										onClick: () => setModeId(item.id),
										className: "shell-fade h-11 min-w-0 flex-1 truncate rounded-sm px-1 text-xs font-medium lg:h-8 lg:min-w-max lg:flex-none lg:overflow-visible lg:px-2.5 " + (selected ? "bg-bg3 text-fg" : "text-muted"),
										children: item.name
									}, item.id);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center justify-end gap-1 lg:ml-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hidden shrink-0 gap-1 lg:flex",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconToggle, {
										on: showTree && treeKind !== "hidden",
										label: "Tree",
										description: "Show the project tree",
										disabled: treeKind === "hidden",
										onClick: () => setShowTree((value) => !value),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderTree, {
											className: "size-4",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconToggle, {
										on: showHandler,
										label: "Handler",
										description: "Show the AI handler",
										onClick: () => setShowHandler((value) => !value),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, {
											className: "size-4",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconToggle, {
										on: showConsole && mode.ui.console,
										label: "Console",
										description: "Show the console",
										disabled: !mode.ui.console,
										onClick: () => setShowConsole((value) => !value),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, {
											className: "size-4",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconToggle, {
										on: splitOn,
										label: "Split",
										description: "Split the editor",
										disabled: !mode.ui.splitEditors,
										onClick: () => setSplit((value) => !value),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Columns2, {
											className: "size-4",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconToggle, {
										on: showSim,
										label: "Sim",
										description: "Open the simulation window",
										onClick: () => {
											const next = !showSim;
											setShowSim(next);
											if (!next) setPane((current) => current === "sim" ? "editor" : current);
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, {
											className: "size-4",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"data-command-button": "",
										onClick: () => {
											setPaletteOpen(true);
											setPaletteQuery("");
											setPaletteIndex(0);
										},
										title: "Command palette (Ctrl+K)",
										className: "inline-flex h-8 items-center rounded-sm border border-line bg-bg2 px-2 text-xs font-medium text-fg",
										children: "Cmd"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								"aria-hidden": "true",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-danger" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-warn" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-ok" })
								]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-1 border-b border-line bg-bg1 p-1 lg:hidden",
				children: [
					[
						"editor",
						"Edit",
						"Editor",
						FileCode2
					],
					[
						"tree",
						"Tree",
						"Project tree",
						FolderTree
					],
					[
						"handler",
						"AI",
						"AI handler",
						Bot
					],
					[
						"console",
						"Term",
						"Console",
						Terminal
					],
					[
						"sim",
						"Sim",
						"Simulation window",
						Monitor
					]
				].map(([item, label, description, Icon]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-pressed": pane === item,
					"aria-label": description,
					title: description,
					"data-pane": item,
					onClick: () => {
						setPane(item);
						if (item === "sim") setShowSim(true);
					},
					className: "group relative inline-flex h-11 min-w-0 flex-1 items-center justify-center rounded-sm " + (pane === item ? "bg-bg3 text-cyan" : "text-muted"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							className: "size-4",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "pointer-events-none absolute bottom-full left-1/2 z-30 mb-1 hidden -translate-x-1/2 rounded-sm border border-line bg-bg3 px-2 py-1 text-xs whitespace-nowrap text-fg group-hover:block group-focus-visible:block",
							children: description
						})
					]
				}, item))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-0 flex-1 flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-h-0 flex-1 flex-col lg:flex-row " + (pane === "sim" ? "max-lg:hidden" : ""),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								"aria-label": "Project",
								"data-ide-tree": true,
								className: "min-h-0 w-full flex-col overflow-hidden border-line bg-bg1 lg:w-56 lg:border-r " + (pane === "tree" ? "flex " : "hidden ") + (showTree && treeKind !== "hidden" ? "lg:flex" : "lg:hidden"),
								children: [projectTools.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex shrink-0 gap-1 overflow-x-auto border-b border-line px-2 py-1",
									role: "tablist",
									"aria-label": "Project tools",
									children: projectTools.map((item) => {
										const selected = item.id === sideTab;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											role: "tab",
											"aria-selected": selected,
											"data-tool-tab": item.id,
											onClick: () => setSideTab(item.id),
											className: "shell-fade min-h-11 shrink-0 rounded-sm px-3 text-xs " + (selected ? "bg-bg3 text-cyan" : "text-muted"),
											children: item.label
										}, item.id);
									})
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center border-b border-line px-3 py-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted",
										children: [
											"Tree (",
											mode.name,
											" view)"
										]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "shell-scroll min-h-0 flex-1 overflow-auto",
									children: [
										sideTab === "git" && mode.ui.gitPanel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitPanel, {
											changes,
											commits,
											onOpen: openChange,
											onCommit: commitGit
										}) : null,
										sideTab === "symbols" && mode.ui.lspSymbolTree ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SymbolPanel, {
											body: active?.body ?? "",
											language: active?.language ?? "text",
											onJump: (line) => focusLine(line)
										}) : null,
										sideTab === "tree" || !projectTools.some((item) => item.id === sideTab) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block border-b border-line px-2 py-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "sr-only",
												children: "Filter files"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: filter,
												onChange: (event) => setFilter(event.target.value),
												placeholder: "Filter files",
												className: "h-11 w-full rounded-sm border border-line bg-bg0 px-3 font-mono text-xs text-fg outline-none focus:border-cyan"
											})]
										}), treeKind === "hidden" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "px-3 py-3 text-sm text-subtle",
											children: "Project tree is hidden in this mode."
										}) : filter.trim() ? CORE_FILES.filter((file) => file.path.toLowerCase().includes(filter.trim().toLowerCase())).map((file) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"data-project-file": file.path,
											onClick: () => openPath(file.path),
											className: "flex min-h-11 items-center gap-2 px-3 text-left font-mono text-xs " + (active?.path === file.path ? "bg-bg3 text-cyan" : "text-muted"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode2, {
												className: "size-3.5 shrink-0 text-subtle",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: file.path
											})]
										}, file.path)) : nodes.map((node) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeBranch, {
											node,
											depth: 0,
											active: active?.path,
											onOpen: openPath
										}, node.path))] }) : null
									]
								})]
							}),
							editorPane,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
								className: "min-h-0 w-full flex-col overflow-hidden border-line bg-bg1 lg:w-80 lg:border-l " + (pane === "handler" ? "flex " : "hidden ") + (showHandler ? "lg:flex" : "lg:hidden"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center border-b border-line px-3 py-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted",
										children: "Handler"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex min-h-0 flex-1 flex-col overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandlerDock, {
										mode,
										onLanded: land,
										onSnapshot: (snapshot) => {
											debateRef.current = snapshot;
										},
										promptWrapper: wrapper,
										preamble,
										tabs: tabs.map((tab) => ({
											id: tab.id,
											title: tab.title,
											body: tab.body
										})),
										problemCount: problems.length,
										problemText: problems.length ? problems.slice(0, 8).map((problem) => `${problem.file}:${problem.line} ${problem.message}`).join("\n") : "Problems: none",
										gitText: changes.length ? `Git ${changes.length} dirty` : "Git clean"
									})
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						"data-sim-window": true,
						className: "min-h-0 flex-col border-line bg-bg0 " + (pane === "sim" ? "flex flex-1 " : "hidden ") + (showSim ? "lg:flex lg:h-56 lg:flex-none lg:shrink-0 lg:border-t" : "lg:hidden"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimWindow, {
							source: simTrial && patch ? patch.next : active?.body ?? "",
							fileName: simTrial && patch ? `${active?.title || "buffer"} trial` : active?.title || "buffer",
							trial: simTrial && patch != null,
							runKey: simNonce,
							onVerdict: setSimVerdict
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "min-h-0 flex-col border-line bg-bg1 lg:shrink-0 lg:border-t " + (bottomTabs(mode.ui).length > 1 ? "lg:h-48 " : "lg:h-36 ") + (pane === "console" ? "flex flex-1 " : "hidden ") + (showConsole && mode.ui.console ? "lg:flex" : "lg:hidden"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolDeck, {
							mode,
							tab: bottomTab,
							onTab: setBottomTab,
							problems,
							onProblem: openProblem,
							flags: flagList,
							onFlags: setFlagList,
							caretPath: active?.path || active?.title || "",
							caretLine: cursor.line,
							onDebug: (line) => run(line),
							onJumpLine: (line) => focusLine(line),
							lastDap,
							frames,
							wrapper,
							preamble,
							onWrapper: setWrapper,
							onPreamble: setPreamble,
							buffers: tabs.map((tab) => ({
								title: tab.title,
								bytes: new TextEncoder().encode(tab.body).length
							})),
							onDesignApply: applyDesign,
							consoleView: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
								ref: logRef,
								"data-console-log": true,
								className: "shell-scroll m-0 min-h-0 flex-1 overflow-auto px-3 py-2 font-mono text-xs leading-5",
								children: log.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: LEVEL_CLASS[entry.level],
									children: entry.file ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"data-build-jump": `${entry.file}:${entry.line}`,
										onClick: () => jumpTo(entry.file, entry.line ?? 1, entry.column ?? 1),
										className: "text-left underline",
										children: entry.text || " "
									}) : entry.text || " "
								}, `${index}-${entry.text}`))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "flex items-center gap-2 border-t border-line px-3",
								onSubmit: (event) => {
									event.preventDefault();
									run(draft);
									setDraft("");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-xs text-ok",
									"aria-hidden": "true",
									children: "symphony$"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"data-console-input": true,
									value: draft,
									onChange: (event) => setDraft(event.target.value),
									onKeyDown: (event) => {
										if (event.key === "ArrowUp" && history.length) {
											event.preventDefault();
											const next = Math.max(0, historyIndex - 1);
											setHistoryIndex(next);
											setDraft(history[next] ?? "");
										} else if (event.key === "ArrowDown" && history.length) {
											event.preventDefault();
											const next = Math.min(history.length, historyIndex + 1);
											setHistoryIndex(next);
											setDraft(next >= history.length ? "" : history[next]);
										}
									},
									placeholder: "help, build, sign, self",
									className: "h-11 w-full bg-transparent font-mono text-xs text-fg outline-none"
								})]
							})] })
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "flex h-7 shrink-0 items-center gap-4 overflow-x-auto border-t border-line bg-bg1 px-3 font-mono text-xs whitespace-nowrap text-muted",
				"data-ide-status": true,
				"data-build-state": buildState,
				"data-sign-state": signingOn ? signHex ? "ready" : "idle" : "off",
				"data-self-state": selfOn ? selfState : "off",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-subtle",
						children: "Status line"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["MODE: ", mode.name.toUpperCase()] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["LANG: ", langLabel(active?.language ?? "text")] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"CARET: Ln ",
						cursor.line,
						", Col ",
						cursor.column
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["LSP: ", lspOn ? "LIVE" : "OFF"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["DAP: ", dapOn ? "LIVE" : "OFF"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["BUILD: ", buildState.toUpperCase()] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["SIGN: ", !signingOn ? "OFF" : signHex ? signHex.slice(0, 12).toUpperCase() : "IDLE"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["SELF: ", !selfOn ? "OFF" : selfState.toUpperCase()] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: simVerdict === "passed" ? "text-ok" : simVerdict === "failed" ? "text-danger" : "",
						children: ["SIM: ", showSim || pane === "sim" ? `${simVerdict.toUpperCase()}${simTrial && patch ? " TRIAL" : ""}` : "OFF"]
					}),
					mode.ui.gitPanel ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["GIT: ", changes.length] }) : null,
					mode.ui.lspDiagnostics ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["DIAG: ", problems.length] }) : null,
					mode.ui.compilerFlags ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["FLAGS: ", flagList.length] }) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ctrl+K" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-auto",
						children: [tabs.length, " tabs"]
					})
				]
			}),
			paletteOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-30 flex items-start justify-center bg-bg0/80 px-3 pt-16",
				"data-command-palette": "",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-lg rounded-md border border-line bg-bg1 shadow-lg",
					role: "dialog",
					"aria-modal": "true",
					"aria-label": "Command palette",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
						onSubmit: (event) => {
							event.preventDefault();
							const command = paletteShown[palettePick];
							if (command) chooseCommand(command);
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: paletteRef,
							value: paletteQuery,
							onChange: (event) => {
								setPaletteQuery(event.target.value);
								setPaletteIndex(0);
							},
							onKeyDown: (event) => {
								if (event.key === "ArrowDown") {
									event.preventDefault();
									setPaletteIndex((value) => value + 1);
								} else if (event.key === "ArrowUp") {
									event.preventDefault();
									setPaletteIndex((value) => Math.max(0, value - 1));
								}
							},
							placeholder: "Mode, view, build, symbol",
							className: "h-11 w-full border-b border-line bg-transparent px-3 font-mono text-sm text-fg outline-none"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "max-h-80 overflow-auto py-1",
						children: paletteShown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "px-3 py-3 text-sm text-subtle",
							children: "No matching command"
						}) : paletteShown.map((command, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-palette-command": command.id,
							onClick: () => chooseCommand(command),
							className: "flex min-h-11 w-full items-center gap-3 px-3 text-left text-sm " + (index === palettePick ? "bg-bg3 text-fg" : "text-muted"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-16 shrink-0 font-mono text-xs text-subtle",
								children: command.group
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: command.label
							})]
						}) }, command.id))
					})]
				})
			}) : null,
			settingsOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsHub, {
				view: cablaView(),
				onClose: () => setSettingsOpen(false)
			}) : null,
			brainOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainDock, {
				view: cablaView(),
				buffer: active?.body ?? "",
				problems: problems.map((problem) => problem.message).join("\n"),
				line: cursor.line,
				onClose: () => setBrainOpen(false)
			}) : null
		]
	});
}
function IconToggle({ on, label, description, disabled, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		"aria-pressed": on,
		"aria-label": description,
		title: description,
		"data-toggle": label.toLowerCase(),
		disabled,
		onClick,
		className: "group relative inline-flex size-8 shrink-0 items-center justify-center rounded-sm disabled:cursor-not-allowed disabled:text-subtle " + (on ? "bg-bg3 text-cyan" : "text-muted"),
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "pointer-events-none absolute top-full right-0 z-30 mt-1 hidden rounded-sm border border-line bg-bg3 px-2 py-1 text-xs whitespace-nowrap text-fg group-hover:block group-focus-visible:block",
			children: description
		})]
	});
}
function TreeBranch({ node, depth, active, onOpen }) {
	const [open, setOpen] = (0, import_react.useState)(depth < 2);
	const pad = depth <= 0 ? "pl-3" : depth === 1 ? "pl-6" : depth === 2 ? "pl-9" : "pl-12";
	if (!node.directory) {
		const selected = node.path === active;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			"data-project-file": node.path,
			onClick: () => onOpen(node.path),
			className: "flex min-h-11 w-full items-center gap-2 border-l-2 pr-3 text-left font-mono text-xs " + pad + " " + (selected ? "border-cyan bg-bg3 text-cyan" : "border-transparent text-muted"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode2, {
				className: "size-3.5 shrink-0 text-subtle",
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate",
				children: node.name
			})]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => setOpen((value) => !value),
		className: "flex min-h-11 w-full items-center gap-2 pr-3 text-left font-mono text-xs text-fg " + pad,
		children: [open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, {
			className: "size-3.5 shrink-0 text-subtle",
			"aria-hidden": "true"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, {
			className: "size-3.5 shrink-0 text-subtle",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "truncate",
			children: node.name
		})]
	}), open ? node.children.map((child) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeBranch, {
		node: child,
		depth: depth + 1,
		active,
		onOpen
	}, child.path + child.name)) : null] });
}
function EditorSurface({ body, rows, cursorLine, problemLines, onChange, onCursor }) {
	const marked = new Set(problemLines);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "shell-scroll flex h-full min-h-0 w-full flex-1 items-start overflow-auto",
		"data-ide-editor": true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "sticky left-0 w-12 shrink-0 select-none bg-bg1 pr-2 text-right font-mono text-xs leading-5 tabular-nums",
			children: rows.map((_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: index + 1 === cursorLine ? "bg-bg3 text-cyan" : marked.has(index + 1) ? "text-danger" : "text-subtle",
				children: index + 1
			}, index))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-max min-w-full",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute right-0 left-0 bg-bg2",
					style: {
						top: `${(cursorLine - 1) * 1.25}rem`,
						height: "1.25rem"
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "pointer-events-none relative m-0 px-3 font-mono text-xs leading-5 whitespace-pre",
					children: rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: row.tokens.map((token, tokenIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: TOKEN_CLASS[token.kind],
						children: token.text
					}, tokenIndex)) }, index))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					"data-ide-input": true,
					value: body,
					spellCheck: false,
					onChange: (event) => {
						onChange(event.target.value);
						const next = cursorAt(event.target.value, event.target.selectionStart);
						onCursor(next.line, next.column);
					},
					onKeyUp: (event) => {
						const next = cursorAt(event.currentTarget.value, event.currentTarget.selectionStart);
						onCursor(next.line, next.column);
					},
					onClick: (event) => {
						const next = cursorAt(event.currentTarget.value, event.currentTarget.selectionStart);
						onCursor(next.line, next.column);
					},
					className: "absolute inset-0 m-0 resize-none overflow-hidden whitespace-pre border-0 bg-transparent px-3 py-0 font-mono text-xs leading-5 text-transparent caret-cyan outline-none selection:bg-bg4"
				})
			]
		})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IdeShell, {});
}
//#endregion
export { Home as component };

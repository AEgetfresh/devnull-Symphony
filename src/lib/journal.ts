import type { DebateTurn } from "@/lib/orchestrator";

export type JournalInput = {
  mode: string;
  task: string;
  turns: DebateTurn[];
  finalCode: string;
  hash: string;
};

export function renderJournal(input: JournalInput): { markdown: string; json: string } {
  const lines = [
    "# Symphony debate journal",
    "",
    `- Mode: ${input.mode}`,
    `- Task: ${input.task || "(empty)"}`,
    `- SHA-256: ${input.hash || "(none)"}`,
    "",
    "## Transcript",
    "",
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
  if (input.finalCode.trim()) {
    lines.push("## Final buffer", "", "```cpp", input.finalCode.trim(), "```", "");
  }
  const markdown = lines.join("\n");
  const json = JSON.stringify(
    {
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
        fromOperator: turn.fromOperator,
      })),
      finalCode: input.finalCode,
      markdown,
    },
    null,
    2,
  );
  return { markdown, json };
}

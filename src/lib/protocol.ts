const encoder = new TextEncoder();

export function encodeFrame(payload: string): string {
  return `Content-Length: ${encoder.encode(payload).length}\r\n\r\n${payload}`;
}

export type TakenFrame =
  | { status: "need-more" }
  | { status: "ok"; payload: string; rest: string }
  | { status: "corrupt"; error: string; rest: string };

export function takeFrame(buffer: string): TakenFrame {
  const headerEnd = buffer.indexOf("\r\n\r\n");
  if (headerEnd < 0) {
    if (buffer.length > 65536) return { status: "corrupt", error: "frame header exceeded 64KiB", rest: "" };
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
  if (length < 0 || length > 32 * 1024 * 1024) {
    return { status: "corrupt", error: "frame is missing a valid Content-Length", rest: buffer.slice(headerEnd + 4) };
  }
  const total = headerEnd + 4 + length;
  if (encoder.encode(buffer).length < headerEnd + 4 + length && buffer.length < total) {
    return { status: "need-more" };
  }
  return { status: "ok", payload: buffer.slice(headerEnd + 4, total), rest: buffer.slice(total) };
}

export type Framed = { id: number; json: string; frame: string };

export class LspSession {
  private next = 1;
  readonly pending = new Map<number, string>();

  request(method: string, params?: unknown): Framed {
    const id = this.next++;
    this.pending.set(id, method);
    const message: Record<string, unknown> = { jsonrpc: "2.0", id, method };
    if (params !== undefined) message.params = params;
    const json = JSON.stringify(message);
    return { id, json, frame: encodeFrame(json) };
  }

  notify(method: string, params?: unknown): { json: string; frame: string } {
    const message: Record<string, unknown> = { jsonrpc: "2.0", method };
    if (params !== undefined) message.params = params;
    const json = JSON.stringify(message);
    return { json, frame: encodeFrame(json) };
  }

  initialize(rootUri: string): Framed {
    return this.request("initialize", {
      processId: null,
      rootUri,
      capabilities: {
        textDocument: {
          synchronization: { didSave: true, dynamicRegistration: false },
          completion: { completionItem: { snippetSupport: false } },
          hover: { contentFormat: ["plaintext"] },
          definition: { linkSupport: false },
          publishDiagnostics: { relatedInformation: false },
        },
        workspace: { applyEdit: false },
      },
      clientInfo: { name: "devnull-symphony", version: "0.1.0" },
    });
  }

  cancel(id: number): { json: string; frame: string } | null {
    if (!this.pending.has(id)) return null;
    this.pending.delete(id);
    return this.notify("$/cancelRequest", { id });
  }
}

export class DapSession {
  private next = 1;
  readonly pending = new Map<number, string>();

  request(command: string, args?: Record<string, unknown>): Framed {
    const id = this.next++;
    this.pending.set(id, command);
    const message: Record<string, unknown> = { seq: id, type: "request", command };
    if (args && Object.keys(args).length > 0) message.arguments = args;
    const json = JSON.stringify(message);
    return { id, json, frame: encodeFrame(json) };
  }
}

import { spawn, ChildProcess } from "child_process";
import path from "path";
import fs from "fs";

type Status = "idle" | "running" | "done" | "error";

interface DiagState {
  status: Status;
  exitCode: number | null;
  logs: string[];
  startedAt: string | null;
  finishedAt: string | null;
  runDir: string | null;
  artifacts: { report?: string; failures?: string; transcript?: string; network?: string; summary?: string };
  lastError: string | null;
}

const MAX_LOG_LINES = 2000;
const state: DiagState = {
  status: "idle",
  exitCode: null,
  logs: [],
  startedAt: null,
  finishedAt: null,
  runDir: null,
  artifacts: {},
  lastError: null,
};

let child: ChildProcess | null = null;

function pushLog(line: string) {
  const ts = new Date().toISOString().slice(11, 19);
  state.logs.push(`[${ts}] ${line}`);
  if (state.logs.length > MAX_LOG_LINES) state.logs.splice(0, state.logs.length - MAX_LOG_LINES);
}

function detectRunDir(text: string) {
  const m = text.match(/Output dir:\s+(\S+)/);
  if (m && !state.runDir) {
    state.runDir = m[1];
    state.artifacts.report = path.join(m[1], "report.html");
    state.artifacts.failures = path.join(m[1], "failures.md");
    state.artifacts.transcript = path.join(m[1], "transcript.jsonl");
    state.artifacts.network = path.join(m[1], "network.log");
    state.artifacts.summary = path.join(m[1], "run-summary.txt");
  }
}

export function getDiagnosticsState() {
  return { ...state };
}

export function startDiagnostics(): { started: boolean; reason?: string } {
  if (state.status === "running") return { started: false, reason: "already running" };

  const cwd = path.join(process.cwd(), "tools", "r1");
  if (!fs.existsSync(path.join(cwd, "launch.mjs"))) {
    return { started: false, reason: `R1 not found at ${cwd}/launch.mjs` };
  }

  state.status = "running";
  state.exitCode = null;
  state.logs = [];
  state.startedAt = new Date().toISOString();
  state.finishedAt = null;
  state.runDir = null;
  state.artifacts = {};
  state.lastError = null;

  pushLog(`R1 starting (cwd=${cwd})`);

  const env = {
    ...process.env,
    PUBLIC_BASE_URL: process.env.PUBLIC_BASE_URL || `http://localhost:${process.env.PORT || 5000}`,
    HEADLESS: "true",
    LIVE_VIEW_PORT: process.env.R1_LIVE_VIEW_PORT || "7777",
  };

  try {
    child = spawn("node", ["launch.mjs"], { cwd, env, stdio: ["ignore", "pipe", "pipe"] });
  } catch (e: any) {
    state.status = "error";
    state.lastError = "spawn failed: " + e.message;
    pushLog(state.lastError);
    return { started: false, reason: state.lastError };
  }

  const onData = (buf: Buffer) => {
    const text = buf.toString("utf8");
    for (const line of text.split(/\r?\n/)) {
      if (line.trim().length === 0) continue;
      pushLog(line);
      detectRunDir(line);
    }
  };
  child.stdout?.on("data", onData);
  child.stderr?.on("data", onData);

  child.on("error", (err) => {
    state.lastError = "process error: " + err.message;
    pushLog(state.lastError);
  });

  child.on("close", (code) => {
    state.exitCode = code;
    state.status = "done";
    state.finishedAt = new Date().toISOString();
    pushLog(`R1 finished with exit code ${code}`);
    child = null;
  });

  return { started: true };
}

export function stopDiagnostics(): { stopped: boolean } {
  if (child) {
    try { child.kill("SIGTERM"); } catch {}
    setTimeout(() => { try { child?.kill("SIGKILL"); } catch {} }, 2000);
    return { stopped: true };
  }
  return { stopped: false };
}

export function readArtifactSafe(filePath: string): { ok: boolean; content?: string; error?: string } {
  if (!state.runDir) return { ok: false, error: "no run dir" };
  const abs = path.resolve(filePath);
  const allowed = path.resolve(state.runDir);
  if (!abs.startsWith(allowed)) return { ok: false, error: "outside run dir" };
  try {
    const content = fs.readFileSync(abs, "utf8");
    return { ok: true, content };
  } catch (e: any) {
    return { ok: false, error: e.message };
  }
}

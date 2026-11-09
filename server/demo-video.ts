import { spawn, ChildProcess } from "child_process";
import path from "path";
import fs from "fs";

type Status = "idle" | "running" | "done" | "error";

interface DemoState {
  status: Status;
  exitCode: number | null;
  logs: string[];
  startedAt: string | null;
  finishedAt: string | null;
  mp4Path: string | null;
  webmPath: string | null;
  lastError: string | null;
}

const MAX_LOG_LINES = 1500;
const OUTPUT_DIR = path.join(process.cwd(), "tools", "demo-video", "output");

const state: DemoState = {
  status: "idle", exitCode: null, logs: [], startedAt: null, finishedAt: null,
  mp4Path: null, webmPath: null, lastError: null,
};

let child: ChildProcess | null = null;

function pushLog(line: string) {
  const ts = new Date().toISOString().slice(11, 19);
  state.logs.push(`[${ts}] ${line}`);
  if (state.logs.length > MAX_LOG_LINES) state.logs.splice(0, state.logs.length - MAX_LOG_LINES);
}

function detectArtifacts(line: string) {
  const mp4 = line.match(/mp4 written:\s+(\S+\.mp4)/);
  if (mp4) state.mp4Path = mp4[1];
  const webm = line.match(/webm written:\s+(\S+\.webm)/);
  if (webm) state.webmPath = webm[1];
}

export function getDemoState() { return { ...state }; }

export function startDemo(opts: { scenes?: string; typeDelay?: number } = {}): { started: boolean; reason?: string } {
  if (state.status === "running") return { started: false, reason: "already running" };
  const cwd = path.join(process.cwd(), "tools", "demo-video");
  if (!fs.existsSync(path.join(cwd, "record.mjs"))) {
    return { started: false, reason: `recorder not found at ${cwd}/record.mjs` };
  }
  state.status = "running";
  state.exitCode = null;
  state.logs = [];
  state.startedAt = new Date().toISOString();
  state.finishedAt = null;
  state.mp4Path = null;
  state.webmPath = null;
  state.lastError = null;
  pushLog("Demo recorder starting");

  const env = {
    ...process.env,
    PUBLIC_BASE_URL: process.env.PUBLIC_BASE_URL || `http://localhost:${process.env.PORT || 5000}`,
    HEADLESS: "true",
    ...(opts.scenes ? { SCENES: opts.scenes } : {}),
    ...(opts.typeDelay ? { TYPE_DELAY: String(opts.typeDelay) } : {}),
  };

  try {
    child = spawn("node", ["record.mjs"], { cwd, env, stdio: ["ignore", "pipe", "pipe"] });
  } catch (e: any) {
    state.status = "error";
    state.lastError = "spawn failed: " + e.message;
    pushLog(state.lastError);
    return { started: false, reason: state.lastError };
  }

  const onData = (buf: Buffer) => {
    const text = buf.toString("utf8");
    for (const line of text.split(/\r?\n/)) {
      if (!line.trim()) continue;
      pushLog(line);
      detectArtifacts(line);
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
    pushLog(`Recorder finished with exit code ${code}`);
    child = null;
  });
  return { started: true };
}

export function stopDemo(): { stopped: boolean } {
  if (child) {
    try { child.kill("SIGTERM"); } catch {}
    setTimeout(() => { try { child?.kill("SIGKILL"); } catch {} }, 2000);
    return { stopped: true };
  }
  return { stopped: false };
}

export function listDemoVideos(): { name: string; path: string; size: number; mtime: string }[] {
  if (!fs.existsSync(OUTPUT_DIR)) return [];
  return fs.readdirSync(OUTPUT_DIR)
    .filter((f) => /\.(mp4|webm)$/i.test(f))
    .map((name) => {
      const abs = path.join(OUTPUT_DIR, name);
      const st = fs.statSync(abs);
      return { name, path: abs, size: st.size, mtime: st.mtime.toISOString() };
    })
    .sort((a, b) => b.mtime.localeCompare(a.mtime));
}

export function streamDemoVideo(filename: string): { ok: boolean; path?: string; error?: string } {
  const safe = path.basename(filename);
  const abs = path.join(OUTPUT_DIR, safe);
  const allowed = path.resolve(OUTPUT_DIR);
  if (!path.resolve(abs).startsWith(allowed)) return { ok: false, error: "outside output dir" };
  if (!fs.existsSync(abs)) return { ok: false, error: "not found" };
  return { ok: true, path: abs };
}

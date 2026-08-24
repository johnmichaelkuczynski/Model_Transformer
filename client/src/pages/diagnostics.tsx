import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Play, RefreshCw, Square, AlertCircle, AlertTriangle, CheckCircle2, FileText, Download } from "lucide-react";

interface DiagState {
  status: "idle" | "running" | "done" | "error";
  exitCode: number | null;
  logs: string[];
  startedAt: string | null;
  finishedAt: string | null;
  runDir: string | null;
  artifacts: { report?: string; failures?: string; transcript?: string; network?: string; summary?: string };
  lastError: string | null;
  totalLogLines?: number;
}

const INITIAL: DiagState = {
  status: "idle", exitCode: null, logs: [], startedAt: null, finishedAt: null,
  runDir: null, artifacts: {}, lastError: null,
};

export default function DiagnosticsPage() {
  const [state, setState] = useState<DiagState>(INITIAL);
  const [busy, setBusy] = useState(false);
  const consoleRef = useRef<HTMLPreElement>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  async function poll() {
    try {
      const r = await fetch("/api/diagnostics/status");
      const j = await r.json();
      setState(j);
    } catch {}
  }

  useEffect(() => {
    poll();
    pollRef.current = setInterval(poll, 1200);
    return () => { if (pollRef.current) clearInterval(pollRef.current); };
  }, []);

  useEffect(() => {
    if (consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [state.logs.length]);

  async function run() {
    setBusy(true);
    try {
      await fetch("/api/diagnostics/run", { method: "POST" });
      await poll();
    } finally { setBusy(false); }
  }

  async function stop() {
    setBusy(true);
    try {
      await fetch("/api/diagnostics/stop", { method: "POST" });
      await poll();
    } finally { setBusy(false); }
  }

  const running = state.status === "running";
  const done = state.status === "done";
  const warned = done && state.exitCode === 1;
  const failed = done && state.exitCode !== null && state.exitCode >= 2;
  const passed = done && state.exitCode === 0;

  function artifactUrl(p?: string) {
    if (!p) return "#";
    return `/api/diagnostics/artifact?file=${encodeURIComponent(p)}`;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-foreground flex items-center justify-center">
              <span className="text-background font-bold text-lg">◆</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight">Theory Transformation App</h1>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <Link href="/" className="text-muted-foreground hover:text-foreground" data-testid="link-back-home">← Back to App</Link>
            <Link href="/admin" className="text-muted-foreground hover:text-foreground" data-testid="link-admin">Admin</Link>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <h2 className="text-3xl font-bold tracking-tight mb-2">Diagnostics</h2>
        <p className="text-muted-foreground mb-8">
          Run the R1 synthetic-user agent against this app end-to-end. R1 exercises every function (F0–F10),
          checks the seven core invariants, and produces a full evidence report — actual inputs, actual responses,
          network traffic, screenshots, and a prose critique of every interaction.
        </p>

        <Card className="p-6 mb-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h3 className="text-lg font-semibold mb-1">R1 End-to-End Test</h3>
              <p className="text-sm text-muted-foreground">
                Press the button to run the full diagnostic. A typical run takes 3–10 minutes depending
                on how many functions are exercised. Live output streams below.
              </p>
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              {!running && (
                <Button onClick={run} disabled={busy} data-testid="button-run-diagnostics">
                  {done ? <RefreshCw className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                  {done ? "Retry Diagnostics" : "Run Diagnostics"}
                </Button>
              )}
              {running && (
                <Button onClick={stop} variant="destructive" disabled={busy} data-testid="button-stop-diagnostics">
                  <Square className="w-4 h-4 mr-2" /> Stop
                </Button>
              )}
              {done && (
                <Button onClick={run} variant="outline" disabled={busy} data-testid="button-start-over">
                  <RefreshCw className="w-4 h-4 mr-2" /> Start over
                </Button>
              )}
            </div>
          </div>

          {state.status === "idle" && (
            <div className="text-sm text-muted-foreground italic" data-testid="status-idle">Idle. No run in progress.</div>
          )}

          {running && (
            <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400" data-testid="status-running">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Running… started {state.startedAt ? new Date(state.startedAt).toLocaleTimeString() : ""}
              <span className="ml-4 text-xs text-muted-foreground">{state.logs.length} log lines captured</span>
            </div>
          )}

          {passed && (
            <div className="flex items-center gap-2 text-sm text-green-700 dark:text-green-400" data-testid="status-passed">
              <CheckCircle2 className="w-5 h-5" /> All diagnostics passed (exit 0).
            </div>
          )}

          {warned && (
            <div className="flex items-center gap-2 text-sm text-amber-700 dark:text-amber-400" data-testid="status-warned">
              <AlertTriangle className="w-5 h-5" /> Diagnostics completed with judge concerns (exit 1). Review the report below.
            </div>
          )}

          {failed && (
            <div className="flex items-center gap-2 text-sm text-red-700 dark:text-red-400" data-testid="status-failed">
              <AlertCircle className="w-5 h-5" /> Process failed (exit {state.exitCode}).
            </div>
          )}

          {state.lastError && (
            <div className="mt-2 text-xs text-red-600" data-testid="text-last-error">{state.lastError}</div>
          )}
        </Card>

        <Card className="p-0 overflow-hidden mb-6">
          <div className="px-4 py-2 border-b border-border bg-muted/30 flex items-center justify-between">
            <span className="text-sm font-medium">Console output</span>
            <span className="text-xs text-muted-foreground" data-testid="text-log-count">{state.logs.length} lines</span>
          </div>
          <pre
            ref={consoleRef}
            className="p-4 text-xs font-mono bg-zinc-950 text-zinc-100 overflow-auto max-h-[480px] min-h-[200px] whitespace-pre-wrap"
            data-testid="console-output"
          >
            {state.logs.length === 0
              ? <span className="text-zinc-500 italic">No output yet. Press "Run Diagnostics" above.</span>
              : state.logs.join("\n")}
          </pre>
        </Card>

        {done && state.runDir && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2"><FileText className="w-5 h-5" /> Evidence Artifacts</h3>
            <p className="text-xs text-muted-foreground mb-4 font-mono">{state.runDir}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {state.artifacts.report && (
                <a href={artifactUrl(state.artifacts.report)} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2 border border-border rounded hover:bg-accent text-sm" data-testid="link-report">
                  <Download className="w-4 h-4" /> report.html
                </a>
              )}
              {state.artifacts.failures && (
                <a href={artifactUrl(state.artifacts.failures)} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2 border border-border rounded hover:bg-accent text-sm" data-testid="link-failures">
                  <Download className="w-4 h-4" /> failures.md
                </a>
              )}
              {state.artifacts.summary && (
                <a href={artifactUrl(state.artifacts.summary)} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2 border border-border rounded hover:bg-accent text-sm" data-testid="link-summary">
                  <Download className="w-4 h-4" /> run-summary.txt
                </a>
              )}
              {state.artifacts.transcript && (
                <a href={artifactUrl(state.artifacts.transcript)} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2 border border-border rounded hover:bg-accent text-sm" data-testid="link-transcript">
                  <Download className="w-4 h-4" /> transcript.jsonl
                </a>
              )}
              {state.artifacts.network && (
                <a href={artifactUrl(state.artifacts.network)} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2 border border-border rounded hover:bg-accent text-sm" data-testid="link-network">
                  <Download className="w-4 h-4" /> network.log
                </a>
              )}
            </div>
          </Card>
        )}
      </main>
    </div>
  );
}

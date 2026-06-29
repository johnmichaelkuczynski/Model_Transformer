import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Play, Square, RefreshCw, Download, Film, AlertCircle, CheckCircle2 } from "lucide-react";

interface Video { name: string; path: string; size: number; mtime: string; }
interface State {
  status: "idle" | "running" | "done" | "error";
  exitCode: number | null;
  logs: string[];
  startedAt: string | null;
  finishedAt: string | null;
  mp4Path: string | null;
  webmPath: string | null;
  lastError: string | null;
  videos?: Video[];
}

const INITIAL: State = {
  status: "idle", exitCode: null, logs: [], startedAt: null, finishedAt: null,
  mp4Path: null, webmPath: null, lastError: null, videos: [],
};

const SCENE_OPTIONS = [
  { id: "f1", label: "Function 1 — Theory Transformation" },
  { id: "f3", label: "Function 3 — Definitional Equivalence" },
  { id: "f10", label: "Function 10 — Find Interpretation" },
];

export default function DemoVideoPage() {
  const [state, setState] = useState<State>(INITIAL);
  const [scenes, setScenes] = useState<string[]>(SCENE_OPTIONS.map(s => s.id));
  const [typeDelay, setTypeDelay] = useState(35);
  const [busy, setBusy] = useState(false);
  const consoleRef = useRef<HTMLPreElement>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  async function poll() {
    try {
      const r = await fetch("/api/demo-video/status");
      setState(await r.json());
    } catch {}
  }

  useEffect(() => {
    poll();
    pollRef.current = setInterval(poll, 1200);
    return () => { if (pollRef.current) clearInterval(pollRef.current); };
  }, []);

  useEffect(() => {
    if (consoleRef.current) consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
  }, [state.logs?.length]);

  async function run() {
    setBusy(true);
    try {
      await fetch("/api/demo-video/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scenes: scenes.join(","), typeDelay }),
      });
      await poll();
    } finally { setBusy(false); }
  }

  async function stop() {
    setBusy(true);
    try { await fetch("/api/demo-video/stop", { method: "POST" }); await poll(); }
    finally { setBusy(false); }
  }

  const running = state.status === "running";
  const done = state.status === "done";
  const failed = done && state.exitCode !== 0;
  const passed = done && state.exitCode === 0;

  function fileUrl(name: string) { return `/api/demo-video/file/${encodeURIComponent(name)}`; }
  function fmtSize(b: number) { return b > 1e6 ? (b/1e6).toFixed(1)+" MB" : (b/1e3).toFixed(0)+" KB"; }

  const latestMp4 = state.videos?.find(v => v.name.endsWith(".mp4"));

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
            <Link href="/"><a className="text-muted-foreground hover:text-foreground" data-testid="link-back-home">← Back to App</a></Link>
            <Link href="/diagnostics"><a className="text-muted-foreground hover:text-foreground" data-testid="link-diagnostics">Diagnostics</a></Link>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <h2 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-3">
          <Film className="w-7 h-7" /> Demo Video Recorder
        </h2>
        <p className="text-muted-foreground mb-8">
          Records a marketing video showing real theory text being typed into the input box and the actual
          AI output appearing on the right. Saves as a downloadable MP4 you can share or embed.
        </p>

        <Card className="p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            <div className="md:col-span-2">
              <Label className="text-sm font-medium mb-2 block">Scenes to record</Label>
              <div className="flex flex-wrap gap-2">
                {SCENE_OPTIONS.map(s => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setScenes(scenes.includes(s.id)
                      ? scenes.filter(x => x !== s.id)
                      : [...SCENE_OPTIONS.map(o => o.id).filter(id => scenes.includes(id) || id === s.id)])}
                    className={`text-xs px-3 py-1.5 rounded border transition-colors ${
                      scenes.includes(s.id)
                        ? "bg-foreground text-background border-foreground"
                        : "bg-background text-foreground border-border hover:bg-accent"
                    }`}
                    data-testid={`toggle-scene-${s.id}`}
                  >{s.label}</button>
                ))}
              </div>
            </div>
            <div>
              <Label htmlFor="type-delay" className="text-sm font-medium mb-2 block">Typing speed (ms/char)</Label>
              <Input
                id="type-delay" type="number" min={5} max={200}
                value={typeDelay} onChange={(e) => setTypeDelay(Number(e.target.value) || 35)}
                disabled={running} data-testid="input-type-delay"
              />
              <p className="text-xs text-muted-foreground mt-1">35 = natural · 15 = fast · 60 = slow</p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 pt-4 border-t border-border">
            <div className="text-sm">
              {state.status === "idle" && <span className="text-muted-foreground italic" data-testid="status-idle">Ready to record.</span>}
              {running && (
                <span className="flex items-center gap-2 text-blue-600 dark:text-blue-400" data-testid="status-running">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  Recording… {state.logs.length} log lines · this takes 1–3 minutes
                </span>
              )}
              {passed && (
                <span className="flex items-center gap-2 text-green-700 dark:text-green-400" data-testid="status-passed">
                  <CheckCircle2 className="w-5 h-5" /> Video ready.
                </span>
              )}
              {failed && (
                <span className="flex items-center gap-2 text-red-700 dark:text-red-400" data-testid="status-failed">
                  <AlertCircle className="w-5 h-5" /> Recording failed (exit {state.exitCode}).
                </span>
              )}
            </div>
            <div className="flex gap-2">
              {!running && (
                <Button onClick={run} disabled={busy || scenes.length === 0} data-testid="button-record">
                  {done ? <RefreshCw className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                  {done ? "Record again" : "Record video"}
                </Button>
              )}
              {running && (
                <Button onClick={stop} variant="destructive" disabled={busy} data-testid="button-stop">
                  <Square className="w-4 h-4 mr-2" /> Stop
                </Button>
              )}
            </div>
          </div>
          {state.lastError && (
            <div className="mt-3 text-xs text-red-600" data-testid="text-last-error">{state.lastError}</div>
          )}
        </Card>

        {latestMp4 && (
          <Card className="p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Film className="w-5 h-5" /> Latest video
            </h3>
            <video
              key={latestMp4.name}
              src={fileUrl(latestMp4.name)}
              controls
              className="w-full rounded border border-border bg-black"
              data-testid="video-preview"
            />
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-muted-foreground font-mono text-xs" data-testid="text-video-name">
                {latestMp4.name} · {fmtSize(latestMp4.size)}
              </span>
              <a href={fileUrl(latestMp4.name)} download
                className="flex items-center gap-1 text-sm text-foreground hover:underline" data-testid="link-download">
                <Download className="w-4 h-4" /> Download MP4
              </a>
            </div>
          </Card>
        )}

        <Card className="p-0 overflow-hidden mb-6">
          <div className="px-4 py-2 border-b border-border bg-muted/30 flex items-center justify-between">
            <span className="text-sm font-medium">Recorder console</span>
            <span className="text-xs text-muted-foreground">{state.logs.length} lines</span>
          </div>
          <pre
            ref={consoleRef}
            className="p-4 text-xs font-mono bg-zinc-950 text-zinc-100 overflow-auto max-h-[320px] min-h-[140px] whitespace-pre-wrap"
            data-testid="console-output"
          >
            {state.logs.length === 0
              ? <span className="text-zinc-500 italic">No output yet. Configure scenes and press "Record video".</span>
              : state.logs.join("\n")}
          </pre>
        </Card>

        {state.videos && state.videos.length > 0 && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-3">All recordings</h3>
            <div className="space-y-1">
              {state.videos.map(v => (
                <div key={v.name} className="flex items-center justify-between text-sm py-1.5 px-2 hover:bg-accent rounded" data-testid={`row-video-${v.name}`}>
                  <span className="font-mono text-xs">{v.name}</span>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{fmtSize(v.size)}</span>
                    <a href={fileUrl(v.name)} download className="hover:text-foreground"><Download className="w-4 h-4 inline" /></a>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </main>
    </div>
  );
}

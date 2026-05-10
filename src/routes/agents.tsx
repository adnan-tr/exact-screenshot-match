import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Play, Pause, Send, Filter, Download, ChevronRight, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockAgents, recentActivity } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/agents")({
  head: () => ({ meta: [{ title: "Agent Monitor — GCC Sourcing" }, { name: "description", content: "Real-time monitoring of all sourcing agents." }] }),
  component: AgentsPage,
});

const exampleCmds = [
  "Find Korean collagen patches",
  "Verify all pending suppliers",
  "Send follow-up emails",
  "Generate daily report",
];

function AgentsPage() {
  const [cmd, setCmd] = useState("");
  const [response, setResponse] = useState<string | null>(null);

  const submit = () => {
    if (!cmd.trim()) return;
    toast.success(`Command dispatched: ${cmd.slice(0, 40)}…`);
    setResponse(JSON.stringify({ command: cmd, status: "queued", task_id: "tsk_" + Math.random().toString(36).slice(2, 8), routed_to: "Orchestrator" }, null, 2));
    setCmd("");
  };

  return (
    <div className="grid gap-6 p-6 lg:grid-cols-[1fr_340px]">
      <div className="space-y-6">
        {/* Agent Health Grid */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {mockAgents.map((a) => (
            <Card key={a.name} className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-sm font-semibold">{a.name}</h3>
                    <StatusBadge tone={a.status === "running" ? "info" : a.status === "error" ? "destructive" : a.status === "scheduled" ? "warning" : "muted"} dot className="mt-1">
                      {a.status}
                    </StatusBadge>
                  </div>
                  <div className="text-right">
                    <svg width={42} height={42} className="-rotate-90">
                      <circle cx={21} cy={21} r={17} strokeWidth={4} className="fill-none stroke-border" />
                      <circle cx={21} cy={21} r={17} strokeWidth={4} strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 17}
                        strokeDashoffset={2 * Math.PI * 17 * (1 - a.success_rate / 100)}
                        className="fill-none stroke-success" />
                    </svg>
                    <div className="-mt-7 text-center text-[10px] font-semibold text-success">{a.success_rate}%</div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-1 text-[10px] text-muted-foreground">
                  <span>Last: <span className="text-foreground">{a.last_run}</span></span>
                  <span>Next: <span className="text-foreground">{a.next_run}</span></span>
                  <span>Runs: <span className="text-foreground">{a.total_runs}</span></span>
                  <span>Avg: <span className="text-foreground">{a.avg_duration}s</span></span>
                </div>
                <div className="mt-3 flex gap-1.5">
                  <Button size="sm" variant="outline" className="h-7 flex-1 text-[11px]" onClick={() => toast.info(`Run ${a.name}`)}>
                    <Play className="mr-1 h-3 w-3" /> Run Now
                  </Button>
                  <Button size="icon" variant="ghost" className="h-7 w-7"><Pause className="h-3 w-3" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        {/* Live Log Stream */}
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle className="text-base">Live Log Stream</CardTitle>
              <p className="text-xs text-muted-foreground">Last 100 entries · auto-refresh</p>
            </div>
            <div className="flex gap-1.5">
              <Button size="sm" variant="outline" className="h-7 gap-1.5 text-xs"><Filter className="h-3 w-3" /> Filter</Button>
              <Button size="sm" variant="outline" className="h-7 gap-1.5 text-xs"><Download className="h-3 w-3" /> CSV</Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="border-b border-border bg-background/40 text-[10px] uppercase text-muted-foreground">
                  <tr>
                    <th className="px-4 py-2 text-left font-medium">Time</th>
                    <th className="px-4 py-2 text-left font-medium">Agent</th>
                    <th className="px-4 py-2 text-left font-medium">Task</th>
                    <th className="px-4 py-2 text-left font-medium">Model</th>
                    <th className="px-4 py-2 text-left font-medium">Status</th>
                    <th className="px-4 py-2 text-right font-medium">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {[...recentActivity, ...recentActivity].map((a, i) => (
                    <tr key={i} className="border-b border-border/50 hover:bg-background/30">
                      <td className="px-4 py-2 font-mono text-[10px] text-muted-foreground">{a.time}</td>
                      <td className="px-4 py-2"><StatusBadge tone="primary">{a.agent}</StatusBadge></td>
                      <td className="px-4 py-2 text-foreground/90">{a.task}</td>
                      <td className="px-4 py-2"><Badge variant="outline" className="text-[10px]">{i % 3 === 0 ? "qwen2.5" : i % 3 === 1 ? "llama3.2" : "gemini"}</Badge></td>
                      <td className="px-4 py-2">
                        {a.status === "ok" ? <CheckCircle2 className="h-3.5 w-3.5 text-success" /> :
                          a.status === "error" ? <AlertCircle className="h-3.5 w-3.5 text-destructive" /> :
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-info" />}
                      </td>
                      <td className="px-4 py-2 text-right font-mono text-[10px] text-muted-foreground">{a.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right panel: command center */}
      <aside className="space-y-4">
        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Orchestrator Command</CardTitle>
            <p className="text-xs text-muted-foreground">Natural language interface</p>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-1.5">
              <Input
                value={cmd}
                onChange={(e) => setCmd(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submit()}
                placeholder="Type a command..."
                className="h-9 text-sm"
              />
              <Button size="sm" className="h-9 gap-1" onClick={submit}>
                <Send className="h-3.5 w-3.5" />
              </Button>
            </div>
            <div>
              <p className="mb-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">Examples</p>
              <div className="flex flex-wrap gap-1.5">
                {exampleCmds.map((c) => (
                  <button key={c} onClick={() => setCmd(c)} className="rounded-full border border-border bg-background/50 px-2.5 py-1 text-[10px] text-muted-foreground transition hover:border-primary/40 hover:text-foreground">
                    {c}
                  </button>
                ))}
              </div>
            </div>
            {response && (
              <div className="rounded-md border border-border bg-background/60 p-3">
                <p className="mb-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">Response</p>
                <pre className="font-mono text-[11px] text-success">{response}</pre>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Task Queue</CardTitle>
            <p className="text-xs text-muted-foreground">Pending & running tasks</p>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { p: "high", agent: "Verification", task: "Verify supplier #2871", in: "30s" },
              { p: "med", agent: "Outreach", task: "Follow-up batch", in: "2m" },
              { p: "low", agent: "Discovery", task: "Scrape Alibaba — peptide", in: "5m" },
              { p: "high", agent: "Compliance", task: "Audit ingredient list", in: "1m" },
            ].map((t, i) => (
              <div key={i} className="flex items-center gap-2 rounded-md border border-border bg-background/40 p-2 text-xs">
                <StatusBadge tone={t.p === "high" ? "destructive" : t.p === "med" ? "warning" : "success"}>{t.p}</StatusBadge>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-medium">{t.task}</div>
                  <div className="text-[10px] text-muted-foreground">{t.agent} · in {t.in}</div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
            ))}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}

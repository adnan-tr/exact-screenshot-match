import { createFileRoute } from "@tanstack/react-router";
import { Building2, ShieldCheck, Mail, MessageSquareReply, AlertTriangle, Bell, Activity, TrendingUp, Flame } from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, Line, LineChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis, Cell,
} from "recharts";
import { MetricCard } from "@/components/shared/MetricCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  mockAgents, discoveryTimeline, verificationDistribution, commActivity,
  recentActivity, mockProducts,
} from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview — GCC Sourcing Intelligence" },
      { name: "description", content: "Single-glance operational summary of suppliers, agents, communications and compliance signals." },
    ],
  }),
  component: OverviewPage,
});

const agentTone = (s: string) =>
  s === "running" ? "info" : s === "error" ? "destructive" : s === "scheduled" ? "warning" : "muted";

function OverviewPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Metric cards */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        <MetricCard label="Total Suppliers" value="284" icon={Building2} trend={12} trendLabel="vs last week" />
        <MetricCard label="Verified" value="187" icon={ShieldCheck} trend={8} trendLabel="65.8% rate" accent="success" />
        <MetricCard label="Emails Sent Today" value="42" icon={Mail} trend={-4} trendLabel="vs avg" />
        <MetricCard label="Supplier Replies" value="128" icon={MessageSquareReply} trend={18} trendLabel="this week" />
        <MetricCard label="Compliance Flags" value="3" icon={AlertTriangle} accent="destructive" badge={{ text: "Unresolved", tone: "destructive" }} />
        <MetricCard label="Anomaly Alerts" value="2" icon={Bell} accent="warning" badge={{ text: "Active", tone: "warning" }} />
      </section>

      {/* Charts */}
      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-base">Supplier Discovery — last 30 days</CardTitle>
              <p className="text-xs text-muted-foreground">New suppliers per day, by source platform</p>
            </div>
            <StatusBadge tone="primary" dot>Live</StatusBadge>
          </CardHeader>
          <CardContent className="h-[280px] pl-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={discoveryTimeline} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="TradeKorea" stroke="var(--color-chart-1)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Made-in-China" stroke="var(--color-chart-2)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Global Sources" stroke="var(--color-chart-4)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Verification Score Distribution</CardTitle>
            <p className="text-xs text-muted-foreground">Suppliers by confidence bucket</p>
          </CardHeader>
          <CardContent className="h-[280px] pl-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={verificationDistribution} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="bucket" stroke="var(--color-muted-foreground)" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {verificationDistribution.map((d, i) => (<Cell key={i} fill={d.fill} />))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Communication Activity — last 14 days</CardTitle>
            <p className="text-xs text-muted-foreground">Outbound vs inbound emails (stacked)</p>
          </CardHeader>
          <CardContent className="h-[240px] pl-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={commActivity} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="g-out" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="g-in" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-chart-2)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--color-chart-2)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" stackId="1" dataKey="outbound" stroke="var(--color-chart-1)" fill="url(#g-out)" />
                <Area type="monotone" stackId="1" dataKey="inbound" stroke="var(--color-chart-2)" fill="url(#g-in)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent activity feed */}
        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <Activity className="h-4 w-4 text-primary" /> Recent Activity
            </CardTitle>
            <p className="text-xs text-muted-foreground">Last orchestration log entries · live</p>
          </CardHeader>
          <CardContent className="max-h-[260px] space-y-2 overflow-y-auto pr-2 scrollbar-thin">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-center gap-2 rounded-md border border-border bg-background/50 px-2.5 py-1.5 text-xs">
                <span className="w-14 shrink-0 font-mono text-[10px] text-muted-foreground">{a.time}</span>
                <StatusBadge tone={a.status === "ok" ? "success" : "destructive"}>{a.agent}</StatusBadge>
                <span className="min-w-0 flex-1 truncate text-foreground/90">{a.task}</span>
                <span className="font-mono text-[10px] text-muted-foreground">{a.duration}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Agent status row */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-tight">Agent Status</h2>
          <Button variant="ghost" size="sm" className="h-7 text-xs">View all</Button>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          {mockAgents.map((a) => (
            <Card key={a.name} className="border-border bg-card">
              <CardContent className="p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium">{a.name}</span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      a.status === "running" ? "bg-info pulse-success text-info" :
                      a.status === "error" ? "bg-destructive pulse-error text-destructive" :
                      a.status === "scheduled" ? "bg-warning" : "bg-muted-foreground/40"
                    }`}
                  />
                </div>
                <StatusBadge tone={agentTone(a.status)} className="mt-2">{a.status}</StatusBadge>
                <div className="mt-3 space-y-1 text-[10px] text-muted-foreground">
                  <div>Last: {a.last_run}</div>
                  <div>Success: <span className="text-foreground">{a.success_rate}%</span></div>
                  <div>Avg: {a.avg_duration}s</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Top opportunities */}
      <section>
        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-4 w-4 text-primary" /> Top Opportunities
            </CardTitle>
            <p className="text-xs text-muted-foreground">Top 5 products by margin opportunity score</p>
          </CardHeader>
          <CardContent className="space-y-2">
            {mockProducts.slice(0, 5).sort((a, b) => b.margin_opportunity - a.margin_opportunity).map((p) => (
              <div key={p.id} className="grid grid-cols-12 items-center gap-3 rounded-md border border-border bg-background/40 px-3 py-2 text-xs">
                <div className="col-span-4 flex items-center gap-2">
                  {p.trending > 75 && <Flame className="h-3.5 w-3.5 text-warning" />}
                  <span className="truncate font-medium">{p.name}</span>
                </div>
                <span className="col-span-3 truncate text-muted-foreground">{p.supplier}</span>
                <span className="col-span-2"><StatusBadge tone="muted">{p.category}</StatusBadge></span>
                <div className="col-span-2 flex items-center gap-2">
                  <Progress value={p.margin_opportunity} className="h-1.5" />
                  <span className="font-mono">{p.margin_opportunity}</span>
                </div>
                <Button size="sm" variant="outline" className="col-span-1 h-7 text-[11px]">View</Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { ShieldAlert, AlertTriangle, FileWarning, Trash2, Plus, CheckCircle2, Bell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { MetricCard } from "@/components/shared/MetricCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockCompliance } from "@/lib/mock-data";

export const Route = createFileRoute("/compliance")({
  head: () => ({ meta: [{ title: "Compliance & Risk — GCC Sourcing" }, { name: "description", content: "Regulatory monitoring, anomaly alerts, blacklist & certificate tracking." }] }),
  component: CompliancePage,
});

const certs = [
  { supplier: "Busan Marine Collagen Inc.", type: "ISO 22716", number: "ISO-22716-2024-K0481", body: "TÜV", issue: "2024-03-12", expiry: "2027-03-11", status: "valid", days: 642 },
  { supplier: "Seoul Bio Cosmetics Co.", type: "GMP", number: "KGMP-22-1284", body: "MFDS Korea", issue: "2022-11-08", expiry: "2025-11-07", status: "expiring", days: 28 },
  { supplier: "Shenzhen Glow Tech Ltd.", type: "CE Mark", number: "CE-EM-2023-7841", body: "SGS", issue: "2023-06-20", expiry: "2026-06-19", status: "valid", days: 405 },
  { supplier: "Incheon Skincare Labs", type: "Halal", number: "HAL-KMF-3492", body: "KMF Korea", issue: "2024-01-15", expiry: "2025-01-14", status: "expired", days: -113 },
];

function CompliancePage() {
  return (
    <div className="space-y-4 p-6">
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <MetricCard label="High Risk" value="2" icon={ShieldAlert} accent="destructive" />
        <MetricCard label="Medium Risk" value="1" icon={AlertTriangle} accent="warning" />
        <MetricCard label="Low Risk" value="1" icon={CheckCircle2} accent="success" />
        <MetricCard label="Unresolved" value="4" icon={Bell} accent="warning" />
        <MetricCard label="Expired Certs" value="1" icon={FileWarning} accent="destructive" />
      </section>

      <Tabs defaultValue="reports">
        <TabsList>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="anomalies">Anomalies</TabsTrigger>
          <TabsTrigger value="lists">Black/Whitelist</TabsTrigger>
          <TabsTrigger value="certs">Certificates</TabsTrigger>
        </TabsList>

        <TabsContent value="reports">
          <Card className="border-border bg-card">
            <CardContent className="p-0">
              <table className="w-full text-xs">
                <thead className="border-b border-border bg-background/40 text-[10px] uppercase text-muted-foreground">
                  <tr>
                    {["Risk", "Type", "Supplier", "Product", "Description", "Recommendation", "Created", ""].map((h) => (
                      <th key={h} className="px-4 py-2.5 text-left font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mockCompliance.map((r) => (
                    <tr key={r.id} className="border-b border-border/50 hover:bg-background/30 align-top">
                      <td className="px-4 py-3"><StatusBadge tone={r.risk_level === "high" ? "destructive" : r.risk_level === "medium" ? "warning" : "success"}>{r.risk_level}</StatusBadge></td>
                      <td className="px-4 py-3 font-medium">{r.risk_type}</td>
                      <td className="px-4 py-3 text-muted-foreground">{r.supplier}</td>
                      <td className="px-4 py-3 text-muted-foreground">{r.product}</td>
                      <td className="px-4 py-3 text-foreground/90">{r.description}</td>
                      <td className="px-4 py-3 text-foreground/90">{r.recommendation}</td>
                      <td className="px-4 py-3 text-[10px] text-muted-foreground">{r.created_at}</td>
                      <td className="px-4 py-3"><Button size="sm" variant="outline" className="h-7 text-[10px]">Resolve</Button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="anomalies">
          <div className="grid gap-2 lg:grid-cols-2">
            {[
              { sev: "error", title: "Repeated bounce — gmail.com domain", desc: "12 emails to suzhou-aesthetic@... bounced. Possible blacklist.", from: "Suzhou Aesthetic Devices" },
              { sev: "warning", title: "Confidence score dropped 38%", desc: "Hangzhou Wellness Group score moved 78 → 48 after re-scrape.", from: "Hangzhou Wellness Group" },
              { sev: "info", title: "New product cluster detected", desc: "Trending: 'cica + peptide' combinations across 6 suppliers.", from: "Intelligence Agent" },
            ].map((a, i) => (
              <Card key={i} className="border-border bg-card">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 h-2 w-2 rounded-full ${a.sev === "error" ? "bg-destructive" : a.sev === "warning" ? "bg-warning" : "bg-info"}`} />
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold">{a.title}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">{a.desc}</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">— {a.from}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex justify-end gap-1.5">
                    <Button size="sm" variant="ghost" className="h-7 text-[10px]">Notify</Button>
                    <Button size="sm" variant="outline" className="h-7 text-[10px]">Resolve</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="lists">
          <div className="grid gap-3 lg:grid-cols-2">
            {[
              { title: "Blacklist", tone: "destructive" as const, items: [
                { type: "ingredient", value: "Hydroquinone >2%", reason: "GCC banned threshold" },
                { type: "supplier", value: "scam-lab-cn.com", reason: "Reported fraud" },
                { type: "claim", value: "Cures cancer", reason: "Unsupported medical claim" },
              ]},
              { title: "Whitelist", tone: "success" as const, items: [
                { type: "ingredient", value: "Niacinamide", reason: "Pre-approved actives" },
                { type: "supplier", value: "Busan Marine Collagen Inc.", reason: "Audited 2024" },
                { type: "domain", value: "tradekorea.com", reason: "Trusted source" },
              ]},
            ].map((list) => (
              <Card key={list.title} className="border-border bg-card">
                <CardHeader className="flex-row items-center justify-between pb-2">
                  <CardTitle className="text-base">{list.title}</CardTitle>
                  <Button size="sm" variant="outline" className="h-7 gap-1 text-[11px]"><Plus className="h-3 w-3" /> Add</Button>
                </CardHeader>
                <CardContent className="space-y-1.5 pt-0">
                  <Input placeholder="Search..." className="h-8 text-xs" />
                  {list.items.map((it, i) => (
                    <div key={i} className="flex items-center gap-2 rounded-md border border-border bg-background/40 p-2 text-xs">
                      <StatusBadge tone={list.tone}>{it.type}</StatusBadge>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-medium">{it.value}</div>
                        <div className="truncate text-[10px] text-muted-foreground">{it.reason}</div>
                      </div>
                      <Button size="icon" variant="ghost" className="h-6 w-6"><Trash2 className="h-3 w-3" /></Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="certs">
          <Card className="border-border bg-card">
            <CardContent className="p-0">
              <table className="w-full text-xs">
                <thead className="border-b border-border bg-background/40 text-[10px] uppercase text-muted-foreground">
                  <tr>{["Supplier", "Type", "Number", "Body", "Issue", "Expiry", "Days", "Status"].map((h) => (
                    <th key={h} className="px-4 py-2.5 text-left font-medium">{h}</th>))}</tr>
                </thead>
                <tbody>
                  {certs.map((c, i) => (
                    <tr key={i} className="border-b border-border/50 hover:bg-background/30">
                      <td className="px-4 py-2.5 font-medium">{c.supplier}</td>
                      <td className="px-4 py-2.5">{c.type}</td>
                      <td className="px-4 py-2.5 font-mono text-[10px] text-muted-foreground">{c.number}</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{c.body}</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{c.issue}</td>
                      <td className="px-4 py-2.5">{c.expiry}</td>
                      <td className={`px-4 py-2.5 font-mono text-[10px] ${c.days < 0 ? "text-destructive" : c.days < 30 ? "text-warning" : "text-success"}`}>{c.days}</td>
                      <td className="px-4 py-2.5"><StatusBadge tone={c.status === "expired" ? "destructive" : c.status === "expiring" ? "warning" : "success"}>{c.status}</StatusBadge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Search, Plus, Download, LayoutGrid, Table as TableIcon, Mail, Eye, ShieldCheck, Archive } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScoreGauge } from "@/components/shared/ScoreGauge";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockSuppliers } from "@/lib/mock-data";

export const Route = createFileRoute("/suppliers")({
  head: () => ({ meta: [{ title: "Suppliers — GCC Sourcing" }, { name: "description", content: "Supplier CRM with verification scores, status and outreach pipeline." }] }),
  component: SuppliersPage,
});

const statusTone = (s: string) =>
  s === "verified" ? "success" : s === "partial" ? "warning" : s === "rejected" ? "destructive" : "muted";

function SuppliersPage() {
  const [view, setView] = useState<"card" | "table">("card");
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const filtered = useMemo(
    () => mockSuppliers.filter((s) =>
      (status === "all" || s.status === status) &&
      (s.company_name.toLowerCase().includes(q.toLowerCase()) || s.country.toLowerCase().includes(q.toLowerCase()))
    ),
    [q, status]
  );

  return (
    <div className="space-y-4 p-6">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search company, country, notes..." className="h-9 pl-9" />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="h-9 w-[140px] text-xs"><SelectValue placeholder="Country" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All countries</SelectItem>
            <SelectItem value="kr">South Korea</SelectItem>
            <SelectItem value="cn">China</SelectItem>
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="h-9 w-[140px] text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All status</SelectItem>
            <SelectItem value="verified">Verified</SelectItem>
            <SelectItem value="partial">Partial</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
          </SelectContent>
        </Select>
        <div className="ml-auto flex items-center gap-1.5">
          <div className="flex rounded-md border border-border bg-card p-0.5">
            <Button size="sm" variant={view === "card" ? "secondary" : "ghost"} className="h-7 px-2" onClick={() => setView("card")}><LayoutGrid className="h-3.5 w-3.5" /></Button>
            <Button size="sm" variant={view === "table" ? "secondary" : "ghost"} className="h-7 px-2" onClick={() => setView("table")}><TableIcon className="h-3.5 w-3.5" /></Button>
          </div>
          <Button size="sm" variant="outline" className="h-9 gap-1.5 text-xs"><Download className="h-3.5 w-3.5" /> Export</Button>
          <Button size="sm" className="h-9 gap-1.5 text-xs"><Plus className="h-3.5 w-3.5" /> Add</Button>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">{filtered.length} suppliers</p>

      {view === "card" ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((s) => (
            <Card key={s.id} className="border-border bg-card transition hover:border-primary/40">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold">{s.company_name}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      <span className="mr-1">{s.country_flag}</span>{s.country}
                    </p>
                  </div>
                  <ScoreGauge value={s.confidence_score} size={48} />
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <StatusBadge tone="primary">{s.platform}</StatusBadge>
                  <StatusBadge tone={statusTone(s.status)}>{s.status}</StatusBadge>
                  <StatusBadge tone="muted">{s.relationship}</StatusBadge>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-1 text-[10px] text-muted-foreground">
                  <span>Outreach: <span className="text-foreground">{s.outreach_attempts}/{s.max_attempts}</span></span>
                  <span>Last: <span className="text-foreground">{s.last_contacted}</span></span>
                </div>
                <div className="mt-3 flex gap-1">
                  <Button size="sm" variant="outline" className="h-7 flex-1 text-[10px]"><ShieldCheck className="mr-1 h-3 w-3" />Verify</Button>
                  <Button size="sm" variant="outline" className="h-7 flex-1 text-[10px]"><Mail className="mr-1 h-3 w-3" />Contact</Button>
                  <Button size="icon" variant="ghost" className="h-7 w-7"><Eye className="h-3 w-3" /></Button>
                  <Button size="icon" variant="ghost" className="h-7 w-7"><Archive className="h-3 w-3" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-border bg-card">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="border-b border-border bg-background/40 text-[10px] uppercase text-muted-foreground">
                  <tr>
                    {["Company", "Country", "Platform", "Score", "Status", "Relationship", "Outreach", "Last Contact", "Actions"].map((h) => (
                      <th key={h} className="px-4 py-2.5 text-left font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s) => (
                    <tr key={s.id} className="border-b border-border/50 hover:bg-background/30">
                      <td className="px-4 py-2.5 font-medium">{s.company_name}</td>
                      <td className="px-4 py-2.5">{s.country_flag} {s.country}</td>
                      <td className="px-4 py-2.5"><StatusBadge tone="primary">{s.platform}</StatusBadge></td>
                      <td className="px-4 py-2.5"><span className={s.confidence_score >= 70 ? "text-success" : s.confidence_score >= 40 ? "text-warning" : "text-destructive"}>{s.confidence_score}</span></td>
                      <td className="px-4 py-2.5"><StatusBadge tone={statusTone(s.status)}>{s.status}</StatusBadge></td>
                      <td className="px-4 py-2.5 capitalize text-muted-foreground">{s.relationship}</td>
                      <td className="px-4 py-2.5 font-mono text-[10px]">{s.outreach_attempts}/{s.max_attempts}</td>
                      <td className="px-4 py-2.5 text-muted-foreground">{s.last_contacted}</td>
                      <td className="px-4 py-2.5"><Button size="sm" variant="ghost" className="h-7 px-2 text-[10px]">View</Button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

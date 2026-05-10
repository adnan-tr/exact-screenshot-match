import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";

export const Route = createFileRoute("/intelligence")({
  head: () => ({ meta: [{ title: "Market Intelligence — GCC Sourcing" }, { name: "description", content: "GCC market trends, competitor pricing and opportunity heatmap." }] }),
  component: IntelPage,
});

const trending = [
  { rank: 1, category: "Marine Collagen", score: 94, trend: "up", note: "Booming in Doha pharma channel" },
  { rank: 2, category: "Snail Mucin Serums", score: 88, trend: "up", note: "Riyadh K-beauty wave" },
  { rank: 3, category: "LED Therapy Masks", score: 82, trend: "up", note: "Dubai luxury beauty" },
  { rank: 4, category: "Centella (Cica)", score: 79, trend: "stable", note: "Stable demand in mass channel" },
  { rank: 5, category: "Peptide Patches", score: 76, trend: "up", note: "Emerging in Kuwait" },
  { rank: 6, category: "Vitamin C Ampoules", score: 71, trend: "stable", note: "Commodified, margin pressure" },
  { rank: 7, category: "Microneedle Devices", score: 67, trend: "up", note: "Pro-grade interest UAE" },
  { rank: 8, category: "Halal Hair Serums", score: 64, trend: "up", note: "GCC-wide whitespace" },
  { rank: 9, category: "Acne Patches", score: 58, trend: "down", note: "Saturated, price war" },
  { rank: 10, category: "Detox Teas", score: 52, trend: "down", note: "Fading wellness trend" },
];

const competitors = [
  { name: "GlowUp Qatar", product: "Marine Collagen Patches", usd: 18, qar: 65.5, source: "Local pharmacy chain", vs: -12 },
  { name: "Seoul Belle UAE", product: "Snail Mucin Serum", usd: 24, qar: 87.4, source: "Sephora ME", vs: -8 },
  { name: "DermaLab KSA", product: "LED Therapy Mask", usd: 89, qar: 324, source: "DermaLab.sa", vs: 22 },
  { name: "K-Beauty KW", product: "Cica Toner", usd: 14, qar: 51, source: "Boutique", vs: 4 },
];

const heatmapCats = ["Skincare", "Beauty Tech", "Wellness", "Haircare"];
const heatmapMkts = ["Qatar", "UAE", "KSA", "Kuwait"];
const heatmapData = heatmapCats.map((c, i) => heatmapMkts.map((m, j) => 30 + ((i * 17 + j * 23) % 70)));

function IntelPage() {
  return (
    <div className="space-y-4 p-6">
      <div className="flex flex-wrap items-center gap-2">
        <Select defaultValue="qatar">
          <SelectTrigger className="h-9 w-[160px] text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="qatar">Qatar</SelectItem>
            <SelectItem value="uae">UAE</SelectItem>
            <SelectItem value="ksa">Saudi Arabia</SelectItem>
            <SelectItem value="kw">Kuwait</SelectItem>
            <SelectItem value="all">All GCC</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all">
          <SelectTrigger className="h-9 w-[160px] text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            <SelectItem value="skin">Skincare</SelectItem>
            <SelectItem value="tech">Beauty Tech</SelectItem>
          </SelectContent>
        </Select>
        <Button size="sm" variant="outline" className="ml-auto h-9 text-xs">Add Intelligence</Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-border bg-card">
          <CardHeader className="pb-2"><CardTitle className="text-base">Trending Categories</CardTitle></CardHeader>
          <CardContent className="space-y-1.5">
            {trending.map((t) => (
              <div key={t.rank} className="flex items-center gap-3 rounded-md border border-border bg-background/40 px-3 py-2 text-xs">
                <span className="w-5 font-mono text-muted-foreground">#{t.rank}</span>
                <div className="min-w-0 flex-1">
                  <div className="font-medium">{t.category}</div>
                  <div className="text-[10px] text-muted-foreground">{t.note}</div>
                </div>
                <div className="h-1.5 w-20 rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${t.score}%` }} />
                </div>
                <span className="w-7 text-right font-mono">{t.score}</span>
                {t.trend === "up" ? <ArrowUpRight className="h-3.5 w-3.5 text-success" /> :
                 t.trend === "down" ? <ArrowDownRight className="h-3.5 w-3.5 text-destructive" /> :
                 <Minus className="h-3.5 w-3.5 text-muted-foreground" />}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="pb-2"><CardTitle className="text-base">Opportunity Heatmap</CardTitle>
            <p className="text-xs text-muted-foreground">Categories × GCC markets · higher = greater opportunity</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-[120px_repeat(4,1fr)] gap-1 text-[10px]">
              <div></div>
              {heatmapMkts.map((m) => <div key={m} className="text-center font-medium text-muted-foreground">{m}</div>)}
              {heatmapCats.map((c, i) => (
                <>
                  <div key={c} className="self-center font-medium">{c}</div>
                  {heatmapData[i].map((v, j) => (
                    <div
                      key={j}
                      className="flex h-12 items-center justify-center rounded-md font-mono text-foreground"
                      style={{ background: `color-mix(in oklab, var(--color-success) ${v}%, var(--color-card))` }}
                    >{v}</div>
                  ))}
                </>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border bg-card">
        <CardHeader className="pb-2"><CardTitle className="flex items-center gap-2 text-base"><TrendingUp className="h-4 w-4 text-primary" /> Competitor Price Monitor</CardTitle></CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-xs">
            <thead className="border-b border-border bg-background/40 text-[10px] uppercase text-muted-foreground">
              <tr>{["Competitor", "Product", "USD", "QAR", "Source", "vs Target"].map((h) => (
                <th key={h} className="px-4 py-2.5 text-left font-medium">{h}</th>))}</tr>
            </thead>
            <tbody>
              {competitors.map((c, i) => (
                <tr key={i} className="border-b border-border/50">
                  <td className="px-4 py-2.5 font-medium">{c.name}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{c.product}</td>
                  <td className="px-4 py-2.5 font-mono">${c.usd}</td>
                  <td className="px-4 py-2.5 font-mono">QAR {c.qar}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{c.source}</td>
                  <td className="px-4 py-2.5"><StatusBadge tone={c.vs > 0 ? "success" : "destructive"}>{c.vs > 0 ? "+" : ""}{c.vs}%</StatusBadge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

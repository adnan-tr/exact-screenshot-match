import { createFileRoute } from "@tanstack/react-router";
import { Search, Plus, Download, Flame, Eye, Calculator, AlertTriangle, Package as PackageIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { ScoreGauge } from "@/components/shared/ScoreGauge";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockProducts } from "@/lib/mock-data";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const Route = createFileRoute("/products")({
  head: () => ({ meta: [{ title: "Products — GCC Sourcing" }, { name: "description", content: "Product catalog with margin opportunity, risk and compliance signals." }] }),
  component: ProductsPage,
});

const categoryStats = [
  { category: "Skincare", count: 142, margin: 76 },
  { category: "Beauty Tech", count: 38, margin: 84 },
  { category: "Wellness", count: 64, margin: 68 },
  { category: "Haircare", count: 22, margin: 71 },
  { category: "Supplements", count: 18, margin: 62 },
];

function ProductsPage() {
  return (
    <div className="space-y-4 p-6">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search by product or ingredient..." className="h-9 pl-9" />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="h-9 w-[140px] text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            <SelectItem value="skincare">Skincare</SelectItem>
            <SelectItem value="beauty">Beauty Tech</SelectItem>
          </SelectContent>
        </Select>
        <div className="hidden items-center gap-1.5 lg:flex">
          <Switch id="halal" /><Label htmlFor="halal" className="text-xs">Halal</Label>
        </div>
        <div className="hidden items-center gap-1.5 lg:flex">
          <Switch id="gcc" /><Label htmlFor="gcc" className="text-xs">GCC Approved</Label>
        </div>
        <div className="ml-auto flex gap-1.5">
          <Button size="sm" variant="outline" className="h-9 gap-1.5 text-xs"><Download className="h-3.5 w-3.5" /> Export</Button>
          <Button size="sm" className="h-9 gap-1.5 text-xs"><Plus className="h-3.5 w-3.5" /> Add Product</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {mockProducts.map((p) => (
          <Card key={p.id} className="border-border bg-card transition hover:border-primary/40">
            <CardContent className="p-4">
              <div className="flex h-32 items-center justify-center rounded-md bg-gradient-to-br from-primary/10 to-secondary text-muted-foreground">
                <PackageIcon className="h-10 w-10" />
              </div>
              <div className="mt-3 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold">{p.name}</h3>
                  <p className="truncate text-xs text-muted-foreground">{p.supplier}</p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">{p.category} · {p.subcategory}</p>
                </div>
                {p.trending > 75 && <Flame className="h-4 w-4 text-warning" />}
              </div>

              <div className="mt-3 grid grid-cols-3 gap-1 text-center">
                <div className="rounded-md border border-border bg-background/40 p-1.5">
                  <p className="text-[9px] uppercase text-muted-foreground">MOQ</p>
                  <p className="text-[11px] font-semibold">{p.moq}</p>
                </div>
                <div className="rounded-md border border-border bg-background/40 p-1.5">
                  <p className="text-[9px] uppercase text-muted-foreground">Unit USD</p>
                  <p className="text-[11px] font-semibold">${p.unit_price}</p>
                </div>
                <div className="rounded-md border border-border bg-background/40 p-1.5">
                  <p className="text-[9px] uppercase text-muted-foreground">Margin</p>
                  <p className="text-[11px] font-semibold text-success">{p.margin_opportunity}</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-around">
                <ScoreGauge value={p.scientific_score} size={42} label="SCI" />
                <ScoreGauge value={100 - p.risk_score} size={42} label="SAFE" />
                <ScoreGauge value={p.margin_opportunity} size={42} label="OPP" />
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {p.gcc_approved && <StatusBadge tone="success">GCC</StatusBadge>}
                {p.halal && <StatusBadge tone="success">Halal</StatusBadge>}
                {p.private_label && <StatusBadge tone="primary">Private Label</StatusBadge>}
              </div>

              <div className="mt-3 flex gap-1">
                <Button size="sm" variant="outline" className="h-7 flex-1 text-[10px]"><Eye className="mr-1 h-3 w-3" />View</Button>
                <Button size="sm" variant="outline" className="h-7 flex-1 text-[10px]"><Calculator className="mr-1 h-3 w-3" />Cost</Button>
                <Button size="icon" variant="ghost" className="h-7 w-7 text-warning"><AlertTriangle className="h-3 w-3" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Category Analytics</CardTitle>
          <p className="text-xs text-muted-foreground">Average margin opportunity by category</p>
        </CardHeader>
        <CardContent className="h-[260px] pl-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryStats} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="category" stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="margin" fill="var(--color-chart-1)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

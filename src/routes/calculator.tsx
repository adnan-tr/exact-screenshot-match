import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Calculator as CalcIcon, Download, Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/calculator")({
  head: () => ({ meta: [{ title: "Cost Calculator — GCC Sourcing" }, { name: "description", content: "Landing cost, customs and margin calculator for SKU pricing into the GCC." }] }),
  component: CalcPage,
});

function CalcPage() {
  const [unit, setUnit] = useState(4.2);
  const [qty, setQty] = useState(500);
  const [freight, setFreight] = useState(7.5);
  const [weight, setWeight] = useState(120); // grams per unit
  const [customs, setCustoms] = useState(5);
  const [vat, setVat] = useState(0);
  const [margin, setMargin] = useState(45);
  const [fx, setFx] = useState(3.64); // USD->QAR

  const r = useMemo(() => {
    const freightPerUnit = (weight / 1000) * freight;
    const customsPerUnit = unit * (customs / 100);
    const vatPerUnit = unit * (vat / 100);
    const landed = unit + freightPerUnit + customsPerUnit + vatPerUnit;
    const minSell = landed;
    const retail = landed * (1 + margin / 100);
    const profitPerUnit = retail - landed;
    const totalProfit = profitPerUnit * qty;
    const breakEven = qty;
    return { freightPerUnit, customsPerUnit, vatPerUnit, landed, minSell, retail, profitPerUnit, totalProfit, breakEven };
  }, [unit, qty, freight, weight, customs, vat, margin]);

  return (
    <div className="space-y-4 p-6">
      <Tabs defaultValue="sku">
        <TabsList>
          <TabsTrigger value="sku">SKU Calculator</TabsTrigger>
          <TabsTrigger value="batch">Batch (CSV)</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="sku">
          <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
            <Card className="border-border bg-card">
              <CardHeader className="pb-2"><CardTitle className="flex items-center gap-2 text-base"><CalcIcon className="h-4 w-4 text-primary" /> Inputs</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <Label className="text-xs">Product name</Label>
                  <Input defaultValue="Marine Collagen Patches — 500ct" className="h-9 text-sm" />
                </div>
                {[
                  { label: "Unit cost (USD)", v: unit, set: setUnit },
                  { label: "Order quantity", v: qty, set: setQty },
                  { label: "Freight USD/kg", v: freight, set: setFreight },
                  { label: "Weight (g/unit)", v: weight, set: setWeight },
                  { label: "Customs %", v: customs, set: setCustoms },
                  { label: "VAT %", v: vat, set: setVat },
                  { label: "Target margin %", v: margin, set: setMargin },
                  { label: "USD → QAR", v: fx, set: setFx },
                ].map((f) => (
                  <div key={f.label}>
                    <Label className="text-xs">{f.label}</Label>
                    <Input type="number" value={f.v} step={0.01} onChange={(e) => f.set(parseFloat(e.target.value) || 0)} className="h-9 text-sm font-mono" />
                  </div>
                ))}
                <div className="col-span-2">
                  <Label className="text-xs">Freight mode</Label>
                  <Select defaultValue="sea"><SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger><SelectContent>
                    <SelectItem value="air">Air</SelectItem>
                    <SelectItem value="sea">Sea</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent></Select>
                </div>
                <div className="col-span-2 flex justify-end gap-2 pt-1">
                  <Button variant="outline" size="sm" className="gap-1.5"><Download className="h-3.5 w-3.5" /> Export</Button>
                  <Button size="sm" className="gap-1.5"><Save className="h-3.5 w-3.5" /> Save to Product</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader className="pb-2"><CardTitle className="text-base">Results</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-2 gap-2 text-sm">
                {[
                  ["Freight / unit", `$${r.freightPerUnit.toFixed(2)}`],
                  ["Customs / unit", `$${r.customsPerUnit.toFixed(2)}`],
                  ["VAT / unit", `$${r.vatPerUnit.toFixed(2)}`],
                  ["Landed (USD)", `$${r.landed.toFixed(2)}`],
                  ["Landed (QAR)", `QAR ${(r.landed * fx).toFixed(2)}`],
                  ["Min sell price", `$${r.minSell.toFixed(2)}`],
                  ["Recommended retail (USD)", `$${r.retail.toFixed(2)}`],
                  ["Recommended retail (QAR)", `QAR ${(r.retail * fx).toFixed(2)}`],
                  ["Profit / unit", `$${r.profitPerUnit.toFixed(2)}`],
                  ["Total profit @ qty", `$${r.totalProfit.toFixed(2)}`],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-md border border-border bg-background/40 p-3">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{k}</div>
                    <div className="mt-1 font-mono text-base font-semibold">{v}</div>
                  </div>
                ))}
                <div className="col-span-2 rounded-md border border-success/30 bg-success/10 p-3">
                  <div className="text-[10px] uppercase tracking-wider text-success">Margin</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-success">{margin}%</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="batch">
          <Card className="border-border bg-card">
            <CardContent className="p-12 text-center">
              <CalcIcon className="mx-auto h-10 w-10 text-muted-foreground" />
              <p className="mt-3 text-sm font-medium">Drop a CSV with multiple SKUs</p>
              <p className="mt-1 text-xs text-muted-foreground">Columns: name, unit_cost, qty, weight_g, freight_per_kg, customs_pct, target_margin_pct</p>
              <Button variant="outline" size="sm" className="mt-4">Upload CSV</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card className="border-border bg-card">
            <CardContent className="p-0">
              <table className="w-full text-xs">
                <thead className="border-b border-border bg-background/40 text-[10px] uppercase text-muted-foreground">
                  <tr>{["Date", "Product", "Qty", "Landed USD", "Retail QAR", "Margin"].map((h) => (
                    <th key={h} className="px-4 py-2.5 text-left font-medium">{h}</th>))}</tr>
                </thead>
                <tbody>
                  {[
                    ["May 9", "Snail Mucin Serum 50ml", 1000, 7.84, 41.20, "45%"],
                    ["May 8", "LED Therapy Mask v3", 100, 32.10, 168.00, "50%"],
                    ["May 6", "Vitamin C Ampoule 30ml", 1500, 6.42, 33.40, "42%"],
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-border/50">
                      {row.map((c, j) => (
                        <td key={j} className={`px-4 py-2.5 ${j > 1 ? "font-mono" : ""}`}>{c}</td>
                      ))}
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

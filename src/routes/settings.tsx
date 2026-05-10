import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Server, Database, Bot, Cpu, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — GCC Sourcing" }, { name: "description", content: "Platform configuration, AI providers, scraping, outreach and notifications." }] }),
  component: SettingsPage,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-2"><CardTitle className="text-base">{title}</CardTitle></CardHeader>
      <CardContent className="space-y-3">{children}</CardContent>
    </Card>
  );
}

function Row({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[1fr_2fr] items-center gap-3 border-b border-border/40 pb-2.5 last:border-0">
      <div>
        <Label className="text-xs">{label}</Label>
        {hint && <p className="text-[10px] text-muted-foreground">{hint}</p>}
      </div>
      <div>{children}</div>
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="grid gap-4 p-6 lg:grid-cols-2">
      <Section title="AI Configuration">
        <Row label="Primary model" hint="Local Ollama">
          <Select defaultValue="qwen2.5"><SelectTrigger className="h-9 text-xs"><SelectValue /></SelectTrigger><SelectContent>
            <SelectItem value="qwen2.5">qwen2.5:7b</SelectItem>
            <SelectItem value="llama3.2">llama3.2</SelectItem>
          </SelectContent></Select>
        </Row>
        <Row label="Multilingual model"><Select defaultValue="qwen2.5"><SelectTrigger className="h-9 text-xs"><SelectValue /></SelectTrigger><SelectContent>
          <SelectItem value="qwen2.5">qwen2.5:7b</SelectItem>
        </SelectContent></Select></Row>
        <Row label="Gemini fallback"><div className="flex items-center gap-2"><Switch defaultChecked /><span className="text-xs text-muted-foreground">Enabled</span></div></Row>
        <Row label="Groq fallback"><div className="flex items-center gap-2"><Switch defaultChecked /><span className="text-xs text-muted-foreground">Enabled</span></div></Row>
        <Button variant="outline" size="sm" className="w-full gap-1.5"><Bot className="h-3.5 w-3.5" /> Test LLM</Button>
      </Section>

      <Section title="Scraping Configuration">
        <Row label="Scrape delay (s)"><Slider defaultValue={[3, 8]} min={1} max={30} step={1} /></Row>
        <Row label="Max concurrent"><Slider defaultValue={[5]} min={1} max={20} step={1} /></Row>
        <Row label="Platforms" hint="Toggle sources"><div className="flex flex-wrap gap-1.5">
          {["TradeKorea", "Made-in-China", "Global Sources", "Alibaba"].map((p) => (
            <StatusBadge key={p} tone="success" dot>{p}</StatusBadge>
          ))}
        </div></Row>
        <Row label="Search keywords"><Input defaultValue="collagen, snail mucin, peptide, LED mask" className="h-9 text-xs" /></Row>
      </Section>

      <Section title="Outreach Configuration">
        <Row label="Max attempts"><Input type="number" defaultValue={5} className="h-9 w-24 text-xs font-mono" /></Row>
        <Row label="Follow-up interval (days)"><Input type="number" defaultValue={4} className="h-9 w-24 text-xs font-mono" /></Row>
        <Row label="Sender name"><Input defaultValue="Operations Team" className="h-9 text-xs" /></Row>
        <Row label="Company"><Input defaultValue="GCC Sourcing Co." className="h-9 text-xs" /></Row>
        <Button variant="outline" size="sm" className="w-full">Test SMTP</Button>
      </Section>

      <Section title="Notifications">
        <Row label="Telegram bot token"><Input type="password" defaultValue="••••••••••••" className="h-9 text-xs font-mono" /></Row>
        <Row label="Telegram chat ID"><Input defaultValue="-1001234567890" className="h-9 text-xs font-mono" /></Row>
        <Row label="Daily digest"><div className="flex items-center gap-2"><Switch defaultChecked /><Input defaultValue="08:00" className="h-9 w-24 text-xs" /></div></Row>
        <Row label="Alert types" hint="Receive notifications for"><div className="flex flex-wrap gap-1.5">
          {["new supplier", "verified", "replied", "compliance", "anomaly", "digest"].map((a) => (
            <StatusBadge key={a} tone="primary" dot>{a}</StatusBadge>
          ))}
        </div></Row>
      </Section>

      <Section title="Compliance Thresholds">
        <Row label="Auto-verify threshold"><Slider defaultValue={[70]} max={100} step={1} /></Row>
        <Row label="High alert risk"><Slider defaultValue={[70]} max={100} step={1} /></Row>
        <Row label="Auto-archive after (days)"><Input type="number" defaultValue={14} className="h-9 w-24 text-xs font-mono" /></Row>
      </Section>

      <Section title="System">
        <Row label="Supabase"><Button size="sm" variant="outline" className="gap-1.5"><Database className="h-3.5 w-3.5" /> Test connection</Button></Row>
        <Row label="Redis"><Button size="sm" variant="outline" className="gap-1.5"><Server className="h-3.5 w-3.5" /> Test connection</Button></Row>
        <Row label="Ollama"><Button size="sm" variant="outline" className="gap-1.5"><Cpu className="h-3.5 w-3.5" /> Test connection</Button></Row>
        <Row label="Server"><div className="text-xs"><div>Uptime <span className="font-mono text-success">12d 4h</span></div><div>Memory <span className="font-mono">42% / 16GB</span></div><div>Version <span className="font-mono">v0.4.2</span></div></div></Row>
        <Row label="Danger zone"><div className="flex flex-wrap gap-1.5">
          <Button size="sm" variant="outline" className="gap-1 border-destructive/30 text-destructive hover:bg-destructive/10"><AlertTriangle className="h-3 w-3" />Clear queue</Button>
          <Button size="sm" variant="outline" className="gap-1 border-destructive/30 text-destructive hover:bg-destructive/10"><AlertTriangle className="h-3 w-3" />Reset logs</Button>
        </div></Row>
      </Section>
    </div>
  );
}

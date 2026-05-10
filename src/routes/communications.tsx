import { createFileRoute } from "@tanstack/react-router";
import { Send, Sparkles, Mail, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { MetricCard } from "@/components/shared/MetricCard";
import { mockComms } from "@/lib/mock-data";

export const Route = createFileRoute("/communications")({
  head: () => ({ meta: [{ title: "Communications — GCC Sourcing" }, { name: "description", content: "AI-assisted multilingual outreach and follow-up management." }] }),
  component: CommsPage,
});

function CommsPage() {
  return (
    <div className="space-y-4 p-6">
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MetricCard label="Sent (total)" value="1,284" icon={Mail} trend={12} trendLabel="this month" />
        <MetricCard label="Replied" value="346" icon={ArrowDownLeft} trend={8} trendLabel="reply rate 26.9%" accent="success" />
        <MetricCard label="Follow-ups Due" value="18" icon={ArrowUpRight} accent="warning" badge={{ text: "Action", tone: "warning" }} />
        <MetricCard label="AI Generated" value="92%" icon={Sparkles} trend={4} trendLabel="of outbound" />
      </section>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Messages</TabsTrigger>
          <TabsTrigger value="thread">Thread View</TabsTrigger>
          <TabsTrigger value="follow">Follow-up Queue</TabsTrigger>
          <TabsTrigger value="compose">Compose</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Card className="border-border bg-card">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="border-b border-border bg-background/40 text-[10px] uppercase text-muted-foreground">
                    <tr>
                      {["Supplier", "Direction", "Subject", "Lang", "Status", "Date", "Follow-up", "AI"].map((h) => (
                        <th key={h} className="px-4 py-2.5 text-left font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {mockComms.map((c) => (
                      <tr key={c.id} className="border-b border-border/50 hover:bg-background/30">
                        <td className="px-4 py-2.5 font-medium">{c.supplier}</td>
                        <td className="px-4 py-2.5">
                          <StatusBadge tone={c.direction === "out" ? "info" : "success"}>
                            {c.direction === "out" ? "OUT" : "IN"}
                          </StatusBadge>
                        </td>
                        <td className="px-4 py-2.5 text-foreground/90">{c.subject}</td>
                        <td className="px-4 py-2.5"><StatusBadge tone="muted">{c.language}</StatusBadge></td>
                        <td className="px-4 py-2.5 capitalize text-muted-foreground">{c.status}</td>
                        <td className="px-4 py-2.5 text-muted-foreground">{c.date}</td>
                        <td className="px-4 py-2.5">
                          {c.follow_up_due.startsWith("OVERDUE")
                            ? <StatusBadge tone="destructive">{c.follow_up_due}</StatusBadge>
                            : <span className="text-muted-foreground">{c.follow_up_due}</span>}
                        </td>
                        <td className="px-4 py-2.5">{c.ai_generated && <Sparkles className="h-3 w-3 text-primary" />}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="thread">
          <Card className="border-border bg-card">
            <CardHeader className="pb-2"><CardTitle className="text-base">Busan Marine Collagen Inc.</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="ml-auto max-w-[70%] rounded-lg border border-info/30 bg-info/10 p-3 text-xs">
                <div className="mb-1 flex items-center justify-between gap-2"><span className="font-semibold">Sample request — Marine Collagen Patches</span><span className="text-[10px] text-muted-foreground">2d ago · EN · qwen2.5</span></div>
                <p className="text-foreground/90">Dear Busan team, We're sourcing premium collagen patches for the Qatar market. Could you share MOQ and FOB pricing for 500 boxes? Thank you...</p>
              </div>
              <div className="mr-auto max-w-[70%] rounded-lg border border-success/30 bg-success/10 p-3 text-xs">
                <div className="mb-1 flex items-center justify-between gap-2"><span className="font-semibold">Re: Sample request — pricing attached</span><span className="text-[10px] text-muted-foreground">1d ago · EN</span></div>
                <p className="text-foreground/90">Hello, Thanks for reaching out. Attached our updated pricing. MOQ for private label is 500 boxes at $4.20/unit FOB Busan...</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="follow">
          <Card className="border-border bg-card">
            <CardContent className="space-y-2 p-4">
              {mockComms.filter((c) => c.follow_up_due.startsWith("OVERDUE")).map((c) => (
                <div key={c.id} className="flex items-center gap-3 rounded-md border border-destructive/30 bg-destructive/5 p-3 text-xs">
                  <StatusBadge tone="destructive">{c.follow_up_due}</StatusBadge>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium">{c.supplier}</div>
                    <div className="truncate text-[10px] text-muted-foreground">{c.subject}</div>
                  </div>
                  <Button size="sm" variant="outline" className="h-7 text-[10px]">Send</Button>
                  <Button size="sm" variant="ghost" className="h-7 text-[10px]">Skip</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compose">
          <Card className="border-border bg-card">
            <CardHeader className="pb-2"><CardTitle className="text-base">Compose</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs">Supplier</Label>
                  <Select defaultValue="busan"><SelectTrigger className="h-9 text-xs"><SelectValue /></SelectTrigger><SelectContent>
                    <SelectItem value="busan">Busan Marine Collagen Inc.</SelectItem>
                    <SelectItem value="seoul">Seoul Bio Cosmetics Co.</SelectItem>
                  </SelectContent></Select>
                </div>
                <div>
                  <Label className="text-xs">Language</Label>
                  <Select defaultValue="auto"><SelectTrigger className="h-9 text-xs"><SelectValue /></SelectTrigger><SelectContent>
                    <SelectItem value="auto">Auto-detect</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="kr">Korean</SelectItem>
                    <SelectItem value="cn">Chinese</SelectItem>
                  </SelectContent></Select>
                </div>
              </div>
              <div>
                <Label className="text-xs">Product interest</Label>
                <Textarea placeholder="Describe the product you'd like to discuss..." className="min-h-[120px]" />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" size="sm">Preview</Button>
                <Button size="sm" className="gap-1.5"><Send className="h-3.5 w-3.5" /> Send</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <label className={`mb-1 block text-muted-foreground ${className ?? ""}`}>{children}</label>;
}

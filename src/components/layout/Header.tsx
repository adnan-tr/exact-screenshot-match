import { Bell, Search, Settings, MessageSquare } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useRouterState } from "@tanstack/react-router";

const titles: Record<string, string> = {
  "/": "Overview",
  "/agents": "Agent Monitor",
  "/suppliers": "Suppliers",
  "/products": "Products",
  "/communications": "Communications",
  "/compliance": "Compliance & Risk",
  "/intelligence": "Market Intelligence",
  "/reports": "Reports",
  "/calculator": "Cost Calculator",
  "/settings": "Settings",
};

export function Header() {
  const path = useRouterState({ select: (r) => r.location.pathname });
  const title = titles[path] ?? "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur">
      <SidebarTrigger />
      <div className="flex items-center gap-2">
        <h1 className="text-sm font-semibold tracking-tight">{title}</h1>
        <Badge variant="outline" className="gap-1.5 border-success/30 text-success">
          <span className="h-1.5 w-1.5 rounded-full bg-success pulse-success" />
          Live
        </Badge>
      </div>

      <div className="ml-6 hidden flex-1 max-w-md md:block">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search suppliers, products, communications..."
            className="h-9 border-border bg-card pl-9 text-sm"
          />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <Button variant="ghost" size="icon" className="relative h-9 w-9">
          <MessageSquare className="h-4 w-4" />
          <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-info px-1 text-[10px] font-medium text-info-foreground">
            7
          </span>
        </Button>
        <Button variant="ghost" size="icon" className="relative h-9 w-9">
          <Bell className="h-4 w-4" />
          <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-medium text-destructive-foreground">
            3
          </span>
        </Button>
        <Button variant="ghost" size="icon" className="h-9 w-9">
          <Settings className="h-4 w-4" />
        </Button>
        <Avatar className="h-8 w-8 border border-border">
          <AvatarFallback className="bg-primary/20 text-xs text-primary">OP</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}

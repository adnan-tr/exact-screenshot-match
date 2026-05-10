import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Activity,
  Building2,
  Package,
  Mail,
  ShieldAlert,
  TrendingUp,
  FileBarChart,
  Calculator,
  Settings,
  Sparkles,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const sections = [
  {
    label: "Operations",
    items: [
      { title: "Overview", url: "/", icon: LayoutDashboard },
      { title: "Agent Monitor", url: "/agents", icon: Activity },
    ],
  },
  {
    label: "Sourcing",
    items: [
      { title: "Suppliers", url: "/suppliers", icon: Building2 },
      { title: "Products", url: "/products", icon: Package },
      { title: "Communications", url: "/communications", icon: Mail },
    ],
  },
  {
    label: "Insights",
    items: [
      { title: "Compliance", url: "/compliance", icon: ShieldAlert, badge: "3" },
      { title: "Market Intelligence", url: "/intelligence", icon: TrendingUp },
      { title: "Reports", url: "/reports", icon: FileBarChart },
    ],
  },
  {
    label: "Tools",
    items: [
      { title: "Cost Calculator", url: "/calculator", icon: Calculator },
      { title: "Settings", url: "/settings", icon: Settings },
    ],
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const path = useRouterState({ select: (r) => r.location.pathname });

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2 px-2 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight">GCC Sourcing</span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                Intelligence
              </span>
            </div>
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent className="scrollbar-thin">
        {sections.map((section) => (
          <SidebarGroup key={section.label}>
            {!collapsed && <SidebarGroupLabel>{section.label}</SidebarGroupLabel>}
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => {
                  const active = path === item.url;
                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton asChild isActive={active}>
                        <Link to={item.url} className="flex items-center gap-2">
                          <item.icon className="h-4 w-4 shrink-0" />
                          {!collapsed && <span>{item.title}</span>}
                        </Link>
                      </SidebarMenuButton>
                      {!collapsed && item.badge && (
                        <SidebarMenuBadge className="bg-destructive/20 text-destructive">
                          {item.badge}
                        </SidebarMenuBadge>
                      )}
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}

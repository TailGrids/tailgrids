"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger
} from "@/components/tailgrids/sidebar";
import {
  BotUser1,
  ChevronRight,
  Code1Square,
  Gear1,
  MenuHamburger1,
  OpenBook,
  User2
} from "@tailgrids/icons";
import * as React from "react";
import { Disclosure, DisclosurePanel } from "react-aria-components";

const data = {
  user: {
    name: "ahmedrtusar",
    email: "tusar@gmail.com"
  },
  teams: [
    { name: "Tailgrids", plan: "Enterprise" },
    { name: "Tailgrids Labs", plan: "Startup" },
    { name: "Tailgrids UI", plan: "Free" }
  ],
  navMain: [
    {
      title: "Playground",
      url: "#",
      icon: Code1Square,
      isActive: true,
      items: [
        { title: "History", url: "#" },
        { title: "Starred", url: "#" },
        { title: "Settings", url: "#" }
      ]
    },
    {
      title: "Models",
      url: "#",
      icon: BotUser1,
      badge: "New",
      items: [
        { title: "Genesis", url: "#" },
        { title: "Explorer", url: "#" },
        { title: "Quantum", url: "#" }
      ]
    },
    {
      title: "Documentation",
      url: "#",
      icon: OpenBook,
      items: [
        { title: "Introduction", url: "#" },
        { title: "Get Started", url: "#" },
        { title: "Tutorials", url: "#" },
        { title: "Changelog", url: "#" }
      ]
    },
    {
      title: "Settings",
      url: "#",
      icon: Gear1,
      items: [
        { title: "General", url: "#" },
        { title: "Team", url: "#" },
        { title: "Billing", url: "#" },
        { title: "Limits", url: "#" }
      ]
    }
  ]
};

export default function SidebarDemo() {
  const [activeTeam] = React.useState(data.teams[0]!);

  return (
    <div className="flex h-150 w-full rounded-xl border border-border overflow-hidden bg-background shadow-sm [--sidebar-border:var(--border)]">
      <SidebarProvider className="h-full">
        <Sidebar collapsible="icon" showSheetCloseButton={false} className="h-full">
          <SidebarHeader className="h-14 justify-center border-b border-sidebar-border px-4 py-0 group-data-[collapsible=icon]:px-0">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  size="lg"
                  tooltip={activeTeam.name}
                  className="group-data-[collapsible=icon]:mx-auto"
                >
                  <span className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Code1Square className="size-4!" />
                  </span>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold text-title">
                      {activeTeam.name}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      {activeTeam.plan}
                    </span>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>

          <SidebarContent className="px-4 group-data-[collapsible=icon]:px-2">
            <SidebarGroup>
              <SidebarGroupLabel>Platform</SidebarGroupLabel>
              <SidebarMenu>
                {data.navMain.map(item => (
                  <SidebarMenuItem key={item.title}>
                    <Disclosure
                      defaultExpanded={item.isActive}
                      className="group/collapsible"
                    >
                      <SidebarMenuButton
                        slot="trigger"
                        tooltip={item.title}
                        isActive={item.isActive}
                        className={item.badge ? "pr-11" : undefined}
                      >
                        <item.icon />
                        <span className="group-data-[collapsible=icon]:hidden">
                          {item.title}
                        </span>
                        <ChevronRight className="ml-auto size-4! group-data-[collapsible=icon]:hidden transition-transform duration-200 group-data-expanded/collapsible:rotate-90" />
                      </SidebarMenuButton>
                      {item.badge ? (
                        <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                      ) : null}

                      {item.items?.length ? (
                        <DisclosurePanel>
                          <SidebarMenuSub>
                            {item.items.map(subItem => (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton href={subItem.url}>
                                  <span>{subItem.title}</span>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </DisclosurePanel>
                      ) : null}
                    </Disclosure>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" tooltip={data.user.name}>
                  <span className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/15">
                    <User2 className="size-4!" />
                  </span>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold text-title">
                      {data.user.name}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      {data.user.email}
                    </span>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        <div className="flex flex-1 flex-col">
          <header className="flex h-14 items-center gap-2 border-b border-border bg-background px-4">
            <SidebarTrigger className="p-0 border-0 mr-1">
              <MenuHamburger1 size={24} />
            </SidebarTrigger>
            <span className="text-sm font-medium text-muted-foreground">
              Platform / Playground / History
            </span>
          </header>
          <main className="flex-1 overflow-auto p-4 bg-background">
            <div className="grid auto-rows-min gap-4 md:grid-cols-3">
              <div className="aspect-video rounded-xl border border-border bg-card shadow-sm" />
              <div className="aspect-video rounded-xl border border-border bg-card shadow-sm" />
              <div className="aspect-video rounded-xl border border-border bg-card shadow-sm" />
            </div>
            <div className="mt-4 min-h-100 rounded-xl border border-border bg-card shadow-sm" />
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}

"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger
} from "@/components/tailgrids/sidebar";
import {
  AngleDoubleLeft,
  Calendar,
  Envelope1,
  Gear1,
  Home,
  Search1,
  User2
} from "@tailgrids/icons";

const items = [
  { title: "Home", url: "#", icon: Home },
  { title: "Inbox", url: "#", icon: Envelope1 },
  { title: "Calendar", url: "#", icon: Calendar },
  { title: "Search", url: "#", icon: Search1 }
];

export default function SidebarPreview() {
  return (
    <div className="flex h-100 w-full rounded-md border border-border overflow-hidden bg-background">
      <SidebarProvider className="h-full">
        <Sidebar className="h-full">
          <SidebarHeader className="p-4 flex-row items-center">
            <span className="flex aspect-square size-8 items-center justify-center rounded-lg bg-linear-to-r from-cyan-500 to-blue-500">
              <User2 className="size-4 text-white" />
            </span>
            <span className="text-title">My Application</span>
          </SidebarHeader>

          <SidebarContent className="px-4">
            <SidebarGroup>
              <SidebarGroupLabel>Menu</SidebarGroupLabel>

              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map(item => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton href={item.url} tooltip={item.title}>
                        <item.icon />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                  <Gear1 />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <div className="flex flex-1 flex-col">
          <header className="flex h-14 items-center gap-4 border-b border-border bg-background px-6">
            <SidebarTrigger>
              <AngleDoubleLeft className="group-data-[sidebar=closed]/sidebar-wrapper:rotate-180 duration-300" />
            </SidebarTrigger>
            <p className="text-lg font-semibold text-title">Home</p>
          </header>

          <main className="flex-1 overflow-auto p-6 bg-background">
            <div className="h-full rounded-xl border border-dashed border-border p-4">
              <p className="text-sm text-muted-foreground">
                Main content goes here.
              </p>
            </div>
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useIsMobile
} from "@/components/tailgrids/core/sidebar";
import {
  SidebarProvider as UISidebarProvider,
  SidebarTrigger as UISidebarTrigger
} from "@/components/ui/sidebar";

export function App({ collapsible }) {
  const isMobile = useIsMobile();
  return (
    <SidebarProvider>
      <Sidebar collapsible={collapsible} variant="floating">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive tooltip="Dashboard">
                  Dashboard
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton size="sm" tooltip="Settings">
                  Settings
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarTrigger onClick={() => console.log("toggle", isMobile)} />
      <UISidebarProvider defaultOpen>
        <UISidebarTrigger />
      </UISidebarProvider>
    </SidebarProvider>
  );
}

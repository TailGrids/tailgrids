import {
  Sidebar,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger
} from "@/components/tailgrids/sidebar";

export function App() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarMenuButton isActive tooltip="Home">
          Home
        </SidebarMenuButton>
        <SidebarMenuButton size="lg" variant="outline">
          Settings
        </SidebarMenuButton>
      </Sidebar>
      <SidebarTrigger onClick={() => {}} />
    </SidebarProvider>
  );
}

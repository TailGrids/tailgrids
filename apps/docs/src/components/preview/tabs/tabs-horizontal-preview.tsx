import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/tailgrids/tabs";
import { Gear1, PieChart1, UserMultiple1 } from "@tailgrids/icons";

export default function TabsHorizontalPreview() {
  return (
    <div className="mx-auto w-full max-w-lg">
      <Tabs
        defaultSelectedKey="team"
        orientation="vertical"
        variant="default"
      >
        <TabsList>
          <TabsTrigger id="team">
            <UserMultiple1 />
            Team
          </TabsTrigger>
          <TabsTrigger id="analytics">
            <PieChart1 />
            Analytics
          </TabsTrigger>
          <TabsTrigger id="settings">
            <Gear1 />
            Settings
          </TabsTrigger>
        </TabsList>
        <div className="flex-1">
          <TabsContent id="team">
            <h4 className="mb-2 font-semibold text-title">Team Management</h4>
            <p className="text-muted-foreground">
              Manage your team members, roles, and permissions. Add new members
              or update existing ones.
            </p>
          </TabsContent>
          <TabsContent id="analytics">
            <h4 className="mb-2 font-semibold text-title">Team Analytics</h4>
            <p className="text-muted-foreground">
              View team performance metrics, activity logs, and productivity
              insights.
            </p>
          </TabsContent>
          <TabsContent id="settings">
            <h4 className="mb-2 font-semibold text-title">Team Settings</h4>
            <p className="text-muted-foreground">
              Configure team-wide settings, notifications, and integrations.
            </p>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

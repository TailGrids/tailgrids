import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/tailgrids/tabs";

export default function TabsPreview() {
  return (
    <div className="mx-auto w-full max-w-lg">
      <Tabs defaultSelectedKey="overview" variant="default">
        <TabsList>
          <TabsTrigger id="overview">Overview</TabsTrigger>
          <TabsTrigger id="analytics">Analytics</TabsTrigger>
          <TabsTrigger id="reports">Reports</TabsTrigger>
          <TabsTrigger id="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent id="overview">
          <h4 className="mb-2 font-semibold text-title">Overview</h4>
          <p className="text-muted-foreground">
            Get a high-level view of your dashboard metrics and key performance
            indicators.
          </p>
        </TabsContent>
        <TabsContent id="analytics">
          <h4 className="mb-2 font-semibold text-title">Analytics</h4>
          <p className="text-muted-foreground">
            Deep dive into your data with detailed analytics and insights.
          </p>
        </TabsContent>
        <TabsContent id="reports">
          <h4 className="mb-2 font-semibold text-title">Reports</h4>
          <p className="text-muted-foreground">
            Generate and view comprehensive reports for your business.
          </p>
        </TabsContent>
        <TabsContent id="settings">
          <h4 className="mb-2 font-semibold text-title">Settings</h4>
          <p className="text-muted-foreground">
            Configure your preferences and account settings.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}

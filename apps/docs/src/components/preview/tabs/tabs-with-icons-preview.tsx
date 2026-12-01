import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/tailgrids/tabs";
import { FileText, Gear1, Home, PieChart1 } from "@tailgrids/icons";

export default function TabsWithIconsPreview() {
  return (
    <div className="mx-auto w-full max-w-xl">
      <Tabs defaultSelectedKey="home" variant="default">
        <TabsList>
          <TabsTrigger id="home">
            <Home />
            Home
          </TabsTrigger>
          <TabsTrigger id="analytics">
            <PieChart1 />
            Analytics
          </TabsTrigger>
          <TabsTrigger id="reports">
            <FileText />
            Reports
          </TabsTrigger>
          <TabsTrigger id="settings">
            <Gear1 />
            Settings
          </TabsTrigger>
        </TabsList>
        <TabsContent id="home">
          <p className="text-muted-foreground">
            Access your main dashboard and summary.
          </p>
        </TabsContent>
        <TabsContent id="analytics">
          <p className="text-muted-foreground">
            View detailed charts and performance metrics.
          </p>
        </TabsContent>
        <TabsContent id="reports">
          <p className="text-muted-foreground">
            Download and review your monthly reports.
          </p>
        </TabsContent>
        <TabsContent id="settings">
          <p className="text-muted-foreground">
            Adjust your system preferences and configurations.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}

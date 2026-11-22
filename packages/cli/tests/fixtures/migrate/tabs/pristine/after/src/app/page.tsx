"use client";

import { TabsContent, TabsList, Tabs, TabsTrigger } from "@/components/tailgrids/core/tabs";

export function Page() {
  return (
    <div>
      <Tabs defaultSelectedKey="overview" variant="default">
        <TabsList>
          <TabsTrigger id="overview">Overview</TabsTrigger>
          <TabsTrigger id="analytics" icon={<Icon />} badge={3}>
            Analytics
          </TabsTrigger>
        </TabsList>
        <TabsContent id="overview">Overview content</TabsContent>
        <TabsContent id="analytics">Analytics content</TabsContent>
      </Tabs>

      <Tabs defaultSelectedKey="home" variant="line">
        <TabsList>
          <TabsTrigger id="home">Home</TabsTrigger>
        </TabsList>
        <TabsContent id="home">Home content</TabsContent>
      </Tabs>

      <Tabs defaultSelectedKey="team" orientation="horizontal" variant="default">
        <TabsList>
          <TabsTrigger id="team">Team</TabsTrigger>
        </TabsList>
        <TabsContent id="team">Team content</TabsContent>
      </Tabs>

      <Tabs defaultSelectedKey="stats" orientation="vertical">
        <TabsList>
          <TabsTrigger id="stats">Stats</TabsTrigger>
        </TabsList>
        <TabsContent id="stats">Stats content</TabsContent>
      </Tabs>
    </div>
  );
}

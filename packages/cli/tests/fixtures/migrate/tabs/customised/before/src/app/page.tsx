"use client";

import { TabContent, TabList, TabRoot, TabTrigger } from "@/components/tailgrids/core/tabs";

export function Page() {
  return (
    <div>
      <TabRoot defaultValue="overview" variant="default">
        <TabList>
          <TabTrigger value="overview">Overview</TabTrigger>
          <TabTrigger value="analytics" icon={<Icon />} badge={3}>
            Analytics
          </TabTrigger>
        </TabList>
        <TabContent value="overview">Overview content</TabContent>
        <TabContent value="analytics">Analytics content</TabContent>
      </TabRoot>

      <TabRoot defaultValue="home" variant="minimal">
        <TabList>
          <TabTrigger value="home">Home</TabTrigger>
        </TabList>
        <TabContent value="home">Home content</TabContent>
      </TabRoot>

      <TabRoot defaultValue="team" direction="horizontal" variant="default">
        <TabList>
          <TabTrigger value="team">Team</TabTrigger>
        </TabList>
        <TabContent value="team">Team content</TabContent>
      </TabRoot>

      <TabRoot defaultValue="stats" direction="vertical">
        <TabList>
          <TabTrigger value="stats">Stats</TabTrigger>
        </TabList>
        <TabContent value="stats">Stats content</TabContent>
      </TabRoot>
    </div>
  );
}

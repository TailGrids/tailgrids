import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/tailgrids/tabs";

export default function TabsVariantsPreview() {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-10">
      <div>
        <p className="mb-3 text-sm font-medium text-muted-foreground">
          Default
        </p>
        <Tabs defaultSelectedKey="home" variant="default">
          <TabsList>
            <TabsTrigger id="home">Home</TabsTrigger>
            <TabsTrigger id="profile">Profile</TabsTrigger>
            <TabsTrigger id="messages">Messages</TabsTrigger>
          </TabsList>
          <TabsContent id="home">
            <p className="text-muted-foreground">
              Welcome to your home dashboard. Here you can see recent
              activities.
            </p>
          </TabsContent>
          <TabsContent id="profile">
            <p className="text-muted-foreground">
              Manage your personal information and profile settings here.
            </p>
          </TabsContent>
          <TabsContent id="messages">
            <p className="text-muted-foreground">
              Check your inbox for new messages and notifications.
            </p>
          </TabsContent>
        </Tabs>
      </div>

      <div>
        <p className="mb-3 text-sm font-medium text-muted-foreground">Line</p>
        <Tabs defaultSelectedKey="home" variant="line">
          <TabsList>
            <TabsTrigger id="home">Home</TabsTrigger>
            <TabsTrigger id="profile">Profile</TabsTrigger>
            <TabsTrigger id="messages">Messages</TabsTrigger>
          </TabsList>
          <TabsContent id="home">
            <p className="text-muted-foreground">
              Welcome to your home dashboard. Here you can see recent
              activities.
            </p>
          </TabsContent>
          <TabsContent id="profile">
            <p className="text-muted-foreground">
              Manage your personal information and profile settings here.
            </p>
          </TabsContent>
          <TabsContent id="messages">
            <p className="text-muted-foreground">
              Check your inbox for new messages and notifications.
            </p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

import { Badge } from "@/components/tailgrids/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/tailgrids/tabs";
import { Envelope1, PenToSquare, Send4 } from "@tailgrids/icons";

export default function TabsWithBadgesPreview() {
  return (
    <div className="mx-auto w-full max-w-xl">
      <Tabs defaultSelectedKey="inbox" variant="line">
        <TabsList>
          <TabsTrigger id="inbox">
            <Envelope1 />
            Inbox
            <Badge size="sm" color="primary">
              12
            </Badge>
          </TabsTrigger>
          <TabsTrigger id="drafts">
            <PenToSquare />
            Drafts
            <Badge size="sm" color="primary">
              3
            </Badge>
          </TabsTrigger>
          <TabsTrigger id="sent">
            <Send4 />
            Sent
          </TabsTrigger>
        </TabsList>
        <TabsContent id="inbox">
          <p className="text-muted-foreground">
            You have 12 new messages in your inbox.
          </p>
        </TabsContent>
        <TabsContent id="drafts">
          <p className="text-muted-foreground">
            You have 3 draft messages waiting to be sent.
          </p>
        </TabsContent>
        <TabsContent id="sent">
          <p className="text-muted-foreground">
            View history of all messages you have previously sent.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}

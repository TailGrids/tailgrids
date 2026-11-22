import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/tailgrids/core/card";
import { Card as UICard } from "@/components/ui/card";

export function Page() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Title</CardTitle>
          <CardDescription>Description</CardDescription>
          <CardAction>Action</CardAction>
        </CardHeader>
        <CardContent>Body</CardContent>
        <CardFooter>Footer</CardFooter>
      </Card>
      <Card size="sm">Small</Card>
      <Card {...{ className: "x" }}>Spread</Card>
      <UICard>Other library</UICard>
    </div>
  );
}

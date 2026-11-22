import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIndicator,
  AlertTitle
} from "@/components/tailgrids/core/alert";
import { Alert as UIAlert } from "@/components/ui/alert";

export function Page({ props, tone }) {
  return (
    <div>
      <Alert variant="default">
        <AlertIndicator />
        <AlertContent>
          <AlertTitle>Default</AlertTitle>
          <AlertDescription>Body</AlertDescription>
        </AlertContent>
      </Alert>
      <Alert variant="destructive">
        <AlertIndicator />
        <AlertContent>
          <AlertTitle>Error</AlertTitle>
        </AlertContent>
      </Alert>
      <Alert variant="success">Success</Alert>
      <Alert variant="warning">Warning</Alert>
      <Alert variant="info">Info</Alert>
      <Alert>No status</Alert>
      <UIAlert status="error">Other library</UIAlert>
      <Alert variant={tone}>Dynamic</Alert>
      <Alert {...props}>Spread</Alert>
      <p className="bg-destructive/10 dark:bg-destructive/15">Not an Alert token outside the copy</p>
    </div>
  );
}

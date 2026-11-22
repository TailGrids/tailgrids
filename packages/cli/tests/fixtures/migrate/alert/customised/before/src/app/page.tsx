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
      <Alert status="default">
        <AlertIndicator />
        <AlertContent>
          <AlertTitle>Default</AlertTitle>
          <AlertDescription>Body</AlertDescription>
        </AlertContent>
      </Alert>
      <Alert status="error">
        <AlertIndicator />
        <AlertContent>
          <AlertTitle>Error</AlertTitle>
        </AlertContent>
      </Alert>
      <Alert status="success">Success</Alert>
      <Alert status="warning">Warning</Alert>
      <Alert status="info">Info</Alert>
      <Alert>No status</Alert>
      <UIAlert status="error">Other library</UIAlert>
      <Alert status={tone}>Dynamic</Alert>
      <Alert {...props}>Spread</Alert>
      <p className="bg-alert-danger-background">Not an Alert token outside the copy</p>
    </div>
  );
}

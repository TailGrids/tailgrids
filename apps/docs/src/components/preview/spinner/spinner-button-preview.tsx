import { Button } from "@/components/tailgrids/button";
import { Spinner } from "@/components/tailgrids/spinner";

export default function SpinnerButtonPreview() {
  return (
    <Button isDisabled>
      <Spinner size="sm" />
      Loading...
    </Button>
  );
}

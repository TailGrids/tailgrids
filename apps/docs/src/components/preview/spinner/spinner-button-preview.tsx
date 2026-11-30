import { Button } from "@/registry/ui/button";
import { Spinner } from "@/registry/ui/spinner";

export default function SpinnerButtonPreview() {
  return (
    <Button isDisabled>
      <Spinner size="sm" />
      Loading...
    </Button>
  );
}

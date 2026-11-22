import { Button } from "@/registry/core/button";
import { Spinner } from "@/registry/core/spinner";

export default function SpinnerButtonPreview() {
  return (
    <Button isDisabled>
      <Spinner size="sm" />
      Loading...
    </Button>
  );
}

import { Button } from "@/components/tailgrids/button";
import { RefreshCircle1Clockwise } from "@tailgrids/icons";

export default function ButtonDisabledPreview() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button isDisabled>Disabled Button</Button>

      <Button isDisabled isPending>
        <RefreshCircle1Clockwise className="animate-spin" />
        Saving...
      </Button>
    </div>
  );
}

import { Button } from "@/components/tailgrids/button";
import { ButtonGroup } from "@/components/tailgrids/button-group";

export default function ButtonGroupCustomPreview() {
  return (
    <ButtonGroup className="[&>[data-slot=button]]:bg-warning/10 [&>[data-slot=button]]:text-warning [&>[data-slot=button]]:inset-ring-warning/30">
      <Button appearance="outline">Custom</Button>
      <Button appearance="outline">Style</Button>
      <Button appearance="outline">Group</Button>
    </ButtonGroup>
  );
}

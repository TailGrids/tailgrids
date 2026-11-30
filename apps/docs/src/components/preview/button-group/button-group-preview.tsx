import { Button } from "@/registry/ui/button";
import { ButtonGroup } from "@/registry/ui/button-group";

export default function ButtonGroupPreview() {
  return (
    <ButtonGroup>
      <Button variant="secondary">Prev</Button>
      <Button variant="secondary">10</Button>
      <Button variant="secondary">Next</Button>
    </ButtonGroup>
  );
}

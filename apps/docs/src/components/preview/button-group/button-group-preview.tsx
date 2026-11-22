import { Button } from "@/registry/core/button";
import { ButtonGroup } from "@/registry/core/button-group";

export default function ButtonGroupPreview() {
  return (
    <ButtonGroup>
      <Button variant="secondary">Prev</Button>
      <Button variant="secondary">10</Button>
      <Button variant="secondary">Next</Button>
    </ButtonGroup>
  );
}

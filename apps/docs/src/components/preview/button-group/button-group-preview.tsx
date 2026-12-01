import { Button } from "@/components/tailgrids/button";
import { ButtonGroup } from "@/components/tailgrids/button-group";

export default function ButtonGroupPreview() {
  return (
    <ButtonGroup>
      <Button variant="secondary">Prev</Button>
      <Button variant="secondary">10</Button>
      <Button variant="secondary">Next</Button>
    </ButtonGroup>
  );
}

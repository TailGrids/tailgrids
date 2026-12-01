import { Button, LinkButton } from "@/components/tailgrids/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText
} from "@/components/tailgrids/button-group";

export default function ButtonGroupVariantsPreview() {
  return (
    <div className="flex flex-col gap-5">
      <ButtonGroup>
        <Button appearance="outline">8oz</Button>
        <Button appearance="outline">10oz</Button>
        <Button appearance="outline">12oz</Button>
      </ButtonGroup>

      <ButtonGroup>
        <Button variant="default">Primary</Button>
        <ButtonGroupSeparator />
        <Button variant="secondary">Secondary</Button>
        <ButtonGroupSeparator />
        <LinkButton variant="secondary" href="#">
          Link
        </LinkButton>
      </ButtonGroup>

      <ButtonGroup>
        <ButtonGroupText>$</ButtonGroupText>
        <Button appearance="outline">Amount</Button>
      </ButtonGroup>
    </div>
  );
}

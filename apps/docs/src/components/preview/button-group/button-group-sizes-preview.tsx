import { Button } from "@/components/tailgrids/button";
import { ButtonGroup } from "@/components/tailgrids/button-group";

export default function ButtonGroupSizesPreview() {
  return (
    <div className="flex flex-col items-center gap-5">
      <ButtonGroup>
        <Button appearance="outline" size="sm">
          Copy
        </Button>
        <Button appearance="outline" size="sm">
          Paste
        </Button>
      </ButtonGroup>

      <ButtonGroup>
        <Button appearance="outline" size="default">
          Copy
        </Button>
        <Button appearance="outline" size="default">
          Paste
        </Button>
      </ButtonGroup>

      <ButtonGroup>
        <Button appearance="outline" size="lg">
          Copy
        </Button>
        <Button appearance="outline" size="lg">
          Paste
        </Button>
      </ButtonGroup>
    </div>
  );
}

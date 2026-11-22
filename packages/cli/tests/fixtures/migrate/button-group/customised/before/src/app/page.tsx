import { ButtonGroup } from "@/components/tailgrids/core/button-group";
import { ButtonGroup as UIButtonGroup } from "@/components/ui/button-group";

export function Page({ props, tone }) {
  return (
    <div>
      <ButtonGroup variant="primary">
        <button>One</button>
        <button>Two</button>
      </ButtonGroup>
      <ButtonGroup variant="secondary" size="lg">
        <button>One</button>
      </ButtonGroup>
      <ButtonGroup size="sm">
        <button>One</button>
      </ButtonGroup>
      <ButtonGroup>
        <button>Plain</button>
      </ButtonGroup>
      <ButtonGroup orientation="horizontal">
        <button>New API</button>
      </ButtonGroup>
      <ButtonGroup orientation="vertical">
        <button>New API</button>
      </ButtonGroup>
      <UIButtonGroup variant="primary">Other library</UIButtonGroup>
      <ButtonGroup variant={tone}>Dynamic</ButtonGroup>
      <ButtonGroup {...props}>Spread</ButtonGroup>
    </div>
  );
}

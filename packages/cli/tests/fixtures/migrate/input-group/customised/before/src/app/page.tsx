import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton
} from "@/components/tailgrids/core/input-group";
import { InputGroup as UIInputGroup } from "@/components/ui/input-group";

export function Page({ side }) {
  return (
    <div>
      <InputGroup className="bg-input-background border-input-primary-focus-border">
        <InputGroupAddon align="inline-start">@</InputGroupAddon>
        <InputGroupAddon align="inline-end">.com</InputGroupAddon>
        <InputGroupAddon align="block-start">top</InputGroupAddon>
        <InputGroupAddon align="block-end">bottom</InputGroupAddon>
        <InputGroupAddon align={side}>dyn</InputGroupAddon>
        <InputGroupButton size="xs">Go</InputGroupButton>
        <InputGroupButton size="icon-xs">Go</InputGroupButton>
        <InputGroupButton size="sm">Go</InputGroupButton>
        <InputGroupButton size="icon-sm">Go</InputGroupButton>
      </InputGroup>
      <UIInputGroup />
    </div>
  );
}

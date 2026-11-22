import { Checkbox } from "@/components/tailgrids/core/checkbox";

export function Page({ on, setOn }) {
  return (
    <form>
      <Checkbox checked={on} onChange={setOn} />
      <Checkbox defaultChecked isDisabled />
      <Checkbox size="md" isRequired isReadOnly />
    </form>
  );
}

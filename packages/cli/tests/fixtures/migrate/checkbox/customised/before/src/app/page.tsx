import { Checkbox } from "@/components/tailgrids/core/checkbox";

export function Page({ on, setOn }) {
  return (
    <form>
      <Checkbox checked={on} onChange={setOn} />
      <Checkbox defaultChecked disabled />
      <Checkbox size="md" required readOnly />
    </form>
  );
}

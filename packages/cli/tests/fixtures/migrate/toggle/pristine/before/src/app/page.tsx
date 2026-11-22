import { Toggle } from "@/components/tailgrids/core/toggle";

export function Page({ on, setOn }) {
  return (
    <div>
      <Toggle label="Wi-Fi" checked={on} onChange={setOn} />
      <Toggle size="md" disabled />
    </div>
  );
}

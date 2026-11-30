import { Toggle } from "@/components/tailgrids/core/toggle";

export function Page({ on, setOn, title, rest }) {
  return (
    <div>
      <Toggle label="Wi-Fi" checked={on} onChange={(event) => setOn(event.target.checked)} />
      <Toggle size="md" disabled />
      <Toggle label={title} defaultChecked size="sm" />
      <Toggle aria-label="Bluetooth" checked={on} {...rest} />
    </div>
  );
}

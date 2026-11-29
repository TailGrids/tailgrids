import { Toggle } from "@/components/tailgrids/core/toggle";

export function Page({ on, setOn }) {
  return <Toggle label="Notifications" checked={on} onChange={setOn} size="md" />;
}

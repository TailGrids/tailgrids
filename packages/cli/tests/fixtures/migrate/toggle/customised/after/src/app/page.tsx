import { Switch } from "@/components/tailgrids/switch";

export function Page({ on, setOn }) {
  return <Switch isSelected={on} onChange={setOn} size="default">Notifications</Switch>;
}

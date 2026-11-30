import { Switch } from "@/components/tailgrids/switch";

export function Page({ on, setOn, title, rest }) {
  return (
    <div>
      <Switch isSelected={on} onChange={(event) => setOn(event.target.checked)}>Wi-Fi</Switch>
      <Switch size="default" isDisabled />
      <Switch defaultSelected size="sm">{title}</Switch>
      <Switch aria-label="Bluetooth" isSelected={on} {...rest} />
    </div>
  );
}

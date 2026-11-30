import { Switch as T } from "./tailgrids/switch";

export const Settings = ({ on }) => <T isSelected={on} onChange={console.log} />;

import { Toggle as T } from "./tailgrids/core/toggle";

export const Settings = ({ on }) => <T checked={on} onChange={console.log} />;

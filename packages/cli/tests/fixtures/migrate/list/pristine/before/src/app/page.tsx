import { List } from "@/components/tailgrids/core/list";

export function Page() {
  return (
    <div>
      <List direction="vertical" hideDividers>
        <li>One</li>
        <li>Two</li>
      </List>
      <List direction="horizontal">
        <li>One</li>
        <li>Two</li>
      </List>
    </div>
  );
}

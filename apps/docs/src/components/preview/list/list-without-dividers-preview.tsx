import { List } from "@/registry/ui/list";

export default function ListWithoutDividersPreview() {
  return (
    <List hideDividers>
      <li>Item 1</li>
      <li>Item 2</li>
      <li>Item 3</li>
    </List>
  );
}

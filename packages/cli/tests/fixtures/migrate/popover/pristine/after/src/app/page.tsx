import { Popover, PopoverArrow } from "@/components/tailgrids/popover";

export function Page({ placement }) {
  return (
    <Popover placement="bottom">
      <h2 className="text-title">Title</h2>
      <p className="text-foreground">Body</p>
      <PopoverArrow className="fill-background" />
    </Popover>
  );
}

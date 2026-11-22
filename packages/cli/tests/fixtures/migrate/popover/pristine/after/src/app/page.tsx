import { Popover, PopoverArrow } from "@/components/tailgrids/core/popover";

export function Page({ placement }) {
  return (
    <Popover placement="bottom">
      <h2 className="text-title-50">Title</h2>
      <p className="text-text-50">Body</p>
      <PopoverArrow className="fill-background-100" />
    </Popover>
  );
}

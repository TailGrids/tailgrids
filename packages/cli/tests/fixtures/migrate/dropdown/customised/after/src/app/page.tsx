import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/tailgrids/core/dropdown";
import { DropdownMenu as OtherMenu } from "@/components/ui/dropdown";

export function Page({ items }) {
  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger className="bg-popover text-text-50">
          Open
        </DropdownMenuTrigger>
        <DropdownMenuContent className="text-text-100">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Account</DropdownMenuLabel>
            <DropdownMenuItem className="focus:bg-accent">
              Edit
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator className="bg-(--border-color-base-100)" />
          <DropdownMenuItem>Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenuTrigger>
        <span>Standalone trigger</span>
      </DropdownMenuTrigger>
      <OtherMenu>
        <OtherMenuTrigger>Other library</OtherMenuTrigger>
      </OtherMenu>
    </div>
  );
}

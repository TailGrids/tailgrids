import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/tailgrids/dropdown";
import { DropdownMenu as OtherMenu } from "@/components/ui/dropdown";

export function Page({ items }) {
  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger className="bg-popover text-foreground">
          Open
        </DropdownMenuTrigger>
        <DropdownMenuContent className="text-muted-foreground">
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

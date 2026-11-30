import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuHeader,
  DropdownMenuSection,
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
          <DropdownMenuSection>
            <DropdownMenuHeader>Account</DropdownMenuHeader>
            <DropdownMenuItem className="focus:bg-accent">
              Edit
            </DropdownMenuItem>
          </DropdownMenuSection>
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

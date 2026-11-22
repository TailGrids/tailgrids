import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuHeader,
  DropdownMenuSection,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/tailgrids/core/dropdown";
import { DropdownMenu as OtherMenu } from "@/components/ui/dropdown";

export function Page({ items }) {
  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger className="bg-dropdown-background text-text-50">
          Open
        </DropdownMenuTrigger>
        <DropdownMenuContent className="text-text-100">
          <DropdownMenuSection>
            <DropdownMenuHeader>Account</DropdownMenuHeader>
            <DropdownMenuItem className="focus:bg-dropdown-hover-background">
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

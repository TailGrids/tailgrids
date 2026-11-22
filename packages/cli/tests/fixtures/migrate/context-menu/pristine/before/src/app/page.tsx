import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger
} from "@/components/tailgrids/core/context-menu";

export function Page() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="border border-border-color-base-100 text-text-100">
        Right click
      </ContextMenuTrigger>
      <ContextMenuContent className="bg-dropdown-background">
        <ContextMenuGroup>
          <ContextMenuLabel>Actions</ContextMenuLabel>
          <ContextMenuItem className="focus:bg-dropdown-hover-background">
            Rename
          </ContextMenuItem>
          <ContextMenuItem variant="destructive" className="text-error-500">
            Delete
          </ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator className="bg-dropdown-divider" />
        <ContextMenuSub>
          <ContextMenuSubTrigger>More</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Details</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuCheckboxItem checked>Show bookmarks</ContextMenuCheckboxItem>
        <ContextMenuRadioGroup value="light">
          <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
        <ContextMenuItem>
          Copy
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

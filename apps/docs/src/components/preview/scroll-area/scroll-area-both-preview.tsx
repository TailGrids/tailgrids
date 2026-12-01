import { ScrollArea } from "@/components/tailgrids/scroll-area";

export function ScrollAreaBothPreview() {
  return (
    <ScrollArea
      orientation="both"
      className="h-72 w-full max-w-100 rounded-md border bg-accent"
    >
      <div className="p-4">
        <div className="flex h-125 w-150 items-center justify-center rounded-lg p-4">
          <div className="text-center">
            <h3 className="mb-2 text-lg font-bold text-title">
              Multi-axis Scroll content
            </h3>
            <p className="mx-auto max-w-xs text-foreground">
              This area is larger than its container in both directions,
              demonstrating vertical and horizontal scrollbars.
            </p>
          </div>
        </div>
      </div>
    </ScrollArea>
  );
}

import { ScrollArea } from "@/components/tailgrids/scroll-area";

const items = Array.from({ length: 20 }).map((_, i) => `Item ${i + 1}`);

export function ScrollAreaHorizontalPreview() {
  return (
    <ScrollArea
      orientation="horizontal"
      className="w-full max-w-87.5 rounded-md border bg-background whitespace-nowrap"
    >
      <div className="p-4">
        <div className="flex w-max space-x-4 divide-x rounded-[inherit] border">
          {items.map(item => (
            <div
              key={item}
              className="flex h-37.5 w-37.5 shrink-0 items-center justify-center text-sm font-medium text-foreground last:border-r-0"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </ScrollArea>
  );
}

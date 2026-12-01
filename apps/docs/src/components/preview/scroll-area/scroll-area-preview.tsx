import { ScrollArea } from "@/components/tailgrids/scroll-area";

const tags = Array.from({ length: 50 }).map(
  (_, i, a) => `v1.2.0-beta.${a.length - i}`
);

export function ScrollAreaPreview() {
  return (
    <ScrollArea className="h-72 w-48 rounded-md border bg-background">
      <div className="p-4">
        <div className="mb-4 text-sm font-medium text-title">Tags</div>
        {tags.map(tag => (
          <div
            key={tag}
            className="border-b py-2 text-sm text-foreground last:border-0"
          >
            {tag}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

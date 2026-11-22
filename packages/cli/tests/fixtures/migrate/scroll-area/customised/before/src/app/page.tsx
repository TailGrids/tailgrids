import {
  ScrollArea,
  ScrollAreaViewport,
  ScrollBar
} from "@/components/tailgrids/core/scroll-area";

export function Page({ orientation }: { orientation: "vertical" | "horizontal" }) {
  return (
    <ScrollArea className="h-72">
      <ScrollAreaViewport>
        <div>Content</div>
      </ScrollAreaViewport>
      <ScrollBar orientation="vertical" />
      <ScrollBar />
      <ScrollBar orientation={orientation} />
    </ScrollArea>
  );
}

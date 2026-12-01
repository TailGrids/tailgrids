import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup
} from "@/components/tailgrids/resizable";

export default function ResizablePreview() {
  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="min-h-50 w-full rounded-lg border border-border"
    >
      <ResizablePanel defaultSize={25} minSize={20}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-medium text-sm text-title">Sidebar</span>
        </div>
      </ResizablePanel>

      <ResizableHandle withHandle />

      <ResizablePanel defaultSize={75}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-medium text-sm text-title">
            Main Content
          </span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

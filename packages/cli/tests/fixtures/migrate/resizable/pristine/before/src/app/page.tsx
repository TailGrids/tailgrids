import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup
} from "@/components/tailgrids/core/resizable";

export function Page() {
  return (
    <ResizablePanelGroup orientation="horizontal">
      <ResizablePanel>One</ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel>Two</ResizablePanel>
    </ResizablePanelGroup>
  );
}

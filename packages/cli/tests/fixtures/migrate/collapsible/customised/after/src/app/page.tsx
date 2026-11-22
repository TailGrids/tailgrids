import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from "@/components/tailgrids/core/collapsible";

export function Page() {
  return (
    <Collapsible defaultExpanded>
      <CollapsibleTrigger>Question</CollapsibleTrigger>
      <CollapsibleContent>Answer</CollapsibleContent>
    </Collapsible>
  );
}

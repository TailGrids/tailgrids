import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger
} from "@/components/tailgrids/core/hover-card";

export function Page() {
  return (
    <HoverCard open={undefined}>
      <HoverCardTrigger href="#" delay={600} closeDelay={300}>
        <span className="text-text-50">Hover me</span>
      </HoverCardTrigger>
      <HoverCardContent side="top" align="start" sideOffset={6} alignOffset={0} className="w-48">
        <p className="border-base-50">Top start</p>
      </HoverCardContent>
    </HoverCard>
  );
}

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from "@/components/tailgrids/tooltip";

export function Page({ open, onOpenChange }) {
  return (
    <Tooltip placement="top" initialOpen open={open} onOpenChange={onOpenChange}>
      <TooltipTrigger asChild>
        <button className="bg-background border-border text-popover-foreground">
          Hover
        </button>
      </TooltipTrigger>
      <TooltipContent className="text-muted-foreground">Helpful context.</TooltipContent>
    </Tooltip>
  );
}

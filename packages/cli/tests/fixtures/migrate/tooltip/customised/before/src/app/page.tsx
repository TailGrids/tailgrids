import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from "@/components/tailgrids/core/tooltip";

export function Page({ open, onOpenChange }) {
  return (
    <Tooltip placement="top" initialOpen open={open} onOpenChange={onOpenChange}>
      <TooltipTrigger asChild>
        <button className="bg-background-100 border-tooltip-border text-tooltip-text">
          Hover
        </button>
      </TooltipTrigger>
      <TooltipContent className="text-text-100">Helpful context.</TooltipContent>
    </Tooltip>
  );
}

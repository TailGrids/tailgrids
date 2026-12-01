import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from "@/components/tailgrids/collapsible";

export default function CollapsibleDefaultOpenPreview() {
  return (
    <Collapsible defaultExpanded>
      <CollapsibleTrigger>
        Custom Domain
        <span className="rounded-full bg-success/10 dark:bg-success/15 px-2.5 py-0.5 text-xs font-medium text-success">
          Active
        </span>
      </CollapsibleTrigger>

      <CollapsibleContent className="group-data-expanded:border-t border-border group-data-expanded:pt-4">
        <div className="space-y-2 text-sm">
          {[
            { label: "Type", value: "CNAME" },
            { label: "Name", value: "app.yourdomain.com" },
            { label: "Value", value: "cname.tailgrids.com" }
          ].map(row => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2"
            >
              <span className="text-muted-foreground">{row.label}</span>
              <code className="block font-mono text-xs text-title">
                {row.value}
              </code>
            </div>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

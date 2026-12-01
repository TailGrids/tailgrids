import { Badge } from "@/components/tailgrids/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from "@/components/tailgrids/collapsible";

export default function CollapsibleOrderSummeryPreview() {
  return (
    <div className="w-full max-w-sm">
      <Collapsible>
        {/* Card header — always visible */}
        <div className="flex items-start justify-between p-5 pb-4 sm:px-6 sm:pt-6">
          <div>
            <p className="font-semibold text-title">Order #4291</p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Feb 24, 2026 · $94.00
            </p>
          </div>
          <Badge variant="success" size="sm">
            Shipped
          </Badge>
        </div>

        {/* Toggle row */}
        <CollapsibleTrigger className="border-t border-border text-sm text-primary data-expanded:border-b">
          Toggle order details
        </CollapsibleTrigger>

        {/* Expandable order items */}
        <CollapsibleContent className="group-data-expanded:border-t border-border group-data-expanded:pt-4">
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-center justify-between">
              <span className="text-muted-foreground">TailGrids Pro License</span>
              <span className="font-medium text-title">$79.00</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-muted-foreground">Icon Pack Bundle</span>
              <span className="font-medium text-title">$15.00</span>
            </li>
          </ul>
          <p className="mt-3 border-t border-border pt-3 text-xs text-muted-foreground">
            Delivered to 123 Market St, San Francisco CA 94103
          </p>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

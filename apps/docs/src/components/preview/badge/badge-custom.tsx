import { Badge } from "@/components/tailgrids/badge";

export default function BadgeCustom() {
  return (
    <div className="flex items-center gap-4">
      <Badge
        variant="outline"
        className="border-primary bg-transparent text-primary"
      >
        Outline Badge
      </Badge>
      <Badge className="rounded-none bg-foreground text-background">
        Square Badge
      </Badge>
      <Badge className="bg-linear-to-r from-primary to-info text-white">
        Gradient Badge
      </Badge>
    </div>
  );
}

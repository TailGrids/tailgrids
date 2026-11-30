import { Label } from "@/components/tailgrids/label";
import { Label as UILabel } from "@/components/ui/label";

export function Page() {
  return (
    <div>
      <Label className="text-foreground">Name</Label>
      <UILabel className="text-foreground">untouched</UILabel>
    </div>
  );
}

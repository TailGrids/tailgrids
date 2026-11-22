import { Label } from "@/components/tailgrids/core/label";
import { Label as UILabel } from "@/components/ui/label";

export function Page() {
  return (
    <div>
      <Label className="text-text-50">Name</Label>
      <UILabel className="text-text-50">untouched</UILabel>
    </div>
  );
}

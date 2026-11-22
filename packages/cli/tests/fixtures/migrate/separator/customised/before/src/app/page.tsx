import { Separator } from "@/components/tailgrids/core/separator";
import { Separator as UISeparator } from "@/components/ui/separator";

export function Page({ props }) {
  return (
    <div>
      <Separator />
      <Separator orientation="vertical" />
      <UISeparator orientation="vertical" />
      <Separator {...props} />
    </div>
  );
}

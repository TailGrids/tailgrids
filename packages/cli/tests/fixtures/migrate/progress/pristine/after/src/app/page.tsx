import { Progress } from "@/components/tailgrids/core/progress";
import { Progress as UIProgress } from "@/components/ui/progress";

export function Page({ props, value }) {
  return (
    <div>
      <Progress progress={40} />
      <Progress progress={value} withLabel />
      <Progress progress={60} trackColor="bg-gray-200" barColor="bg-red-500" />
      <UIProgress progress={10} />
      <Progress {...props} />
    </div>
  );
}

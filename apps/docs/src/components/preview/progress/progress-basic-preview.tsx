import { Progress, ProgressIndicator, ProgressTrack } from "@/components/tailgrids/progress";

export default function ProgressBasicPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Progress value={30}>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
    </div>
  );
}

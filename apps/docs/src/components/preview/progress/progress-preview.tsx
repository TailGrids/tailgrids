import {
  Progress,
  ProgressIndicator,
  ProgressTrack,
  ProgressValue
} from "@/components/tailgrids/progress";

export default function ProgressPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Progress value={25}>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
      <Progress value={50}>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
        <ProgressValue />
      </Progress>
    </div>
  );
}

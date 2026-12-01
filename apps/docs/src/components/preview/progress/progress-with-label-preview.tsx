import {
  Progress,
  ProgressIndicator,
  ProgressTrack,
  ProgressValue
} from "@/components/tailgrids/progress";

export default function ProgressWithLabelPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Progress value={75}>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
        <ProgressValue />
      </Progress>
    </div>
  );
}

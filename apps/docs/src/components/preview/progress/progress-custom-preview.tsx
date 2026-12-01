import { Progress, ProgressIndicator, ProgressTrack } from "@/components/tailgrids/progress";

export default function ProgressCustomPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Progress value={65}>
        <ProgressTrack className="h-4 rounded-lg bg-muted px-1.5">
          <ProgressIndicator className="rounded-full bg-success" />
        </ProgressTrack>
      </Progress>
    </div>
  );
}

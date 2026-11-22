import { AvatarToast, Toast } from "@/components/tailgrids/core/toast";

export function Page({ statusValue }) {
  return (
    <div>
      <Toast variant="success" message="Saved." />
      <Toast variant="error" message="Failed." />
      <Toast variant="info" message="Heads up." />
      <Toast variant="warning" message="Check input." />
      <Toast variant="default" message="One message." />
      <AvatarToast name="Ana" description="Hi" status="online" time="now" />
    </div>
  );
}

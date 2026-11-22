import OtpInput from "@/components/tailgrids/core/otp-input";
import UIOtp from "@/components/ui/otp-input";

export function Page({ count }) {
  return (
    <div>
      <OtpInput digitLength={4} />
      <OtpInput digitLength={count} label="Code" hint="Sent by SMS" />
      <UIOtp digitLength={6} />
    </div>
  );
}

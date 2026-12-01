import { Badge } from "@/components/tailgrids/badge";
import { Check, CheckCircle1, InfoCircle } from "@tailgrids/icons";

export default function BadgePreview() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge leadingIcon={<CheckCircle1 />}>Verified</Badge>
      <Badge variant="success" leadingIcon={<Check />}>
        Active
      </Badge>
      <Badge variant="warning" leadingIcon={<InfoCircle />}>
        Pending
      </Badge>
    </div>
  );
}

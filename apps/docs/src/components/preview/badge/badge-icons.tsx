import { Badge } from "@/components/tailgrids/badge";
import { Check, CheckCircle1, InfoCircle, Xmark2x } from "@tailgrids/icons";

export default function BadgeIcons() {
  return (
    <div className="flex items-center gap-4">
      <Badge leadingIcon={<Check />}>Verified</Badge>
      <Badge trailingIcon={<Xmark2x />}>Removable</Badge>
      <Badge variant="success" leadingIcon={<CheckCircle1 />}>
        Active
      </Badge>
      <Badge variant="warning" leadingIcon={<InfoCircle />}>
        Pending
      </Badge>
    </div>
  );
}

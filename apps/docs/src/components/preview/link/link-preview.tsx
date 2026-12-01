import { Link } from "@/components/tailgrids/link";
import { Link1AngularRight } from "@tailgrids/icons";

export default function LinkPreview() {
  return (
    <Link href="#" variant="primary">
      External Link
      <Link1AngularRight />
    </Link>
  );
}

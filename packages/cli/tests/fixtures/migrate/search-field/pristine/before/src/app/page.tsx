import { SearchField } from "@/components/tailgrids/core/search-field";
import { SearchField as AriaSearchField } from "react-aria-components";

export function Page({ props, busy }) {
  return (
    <div>
      <SearchField invalid required />
      <SearchField disabled readOnly orientation="horizontal" />
      <SearchField disabled={busy} />
      <SearchField orientation="vertical" {...props} />
      <AriaSearchField isInvalid />
    </div>
  );
}

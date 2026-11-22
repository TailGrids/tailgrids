import { SearchField } from "@/components/tailgrids/core/search-field";
import { SearchField as AriaSearchField } from "react-aria-components";

export function Page({ props, busy }) {
  return (
    <div>
      <SearchField isInvalid isRequired />
      <SearchField isDisabled isReadOnly orientation="horizontal" />
      <SearchField isDisabled={busy} />
      <SearchField orientation="vertical" {...props} />
      <AriaSearchField isInvalid />
    </div>
  );
}

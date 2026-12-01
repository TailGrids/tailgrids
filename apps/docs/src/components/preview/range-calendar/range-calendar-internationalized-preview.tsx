"use client";

import { RangeCalendar } from "@/components/tailgrids/range-calendar";
import { I18nProvider } from "react-aria-components";

export default function RangeCalendarInternationalizedPreview() {
  return (
    <div className="flex justify-center p-6">
      <I18nProvider locale="ar-SA-u-ca-islamic-civil-nu-arab">
        <RangeCalendar aria-label="التقويم الإسلامي المدني" />
      </I18nProvider>
    </div>
  );
}

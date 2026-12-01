"use client";

import { Calendar } from "@/components/tailgrids/calendar";
import { I18nProvider } from "react-aria-components";

export default function CalendarInternationalizedPreview() {
  return (
    <div className="flex justify-center p-6">
      <I18nProvider locale="ar-SA-u-ca-islamic-civil-nu-arab">
        <Calendar aria-label="التقويم الإسلامي المدني" />
      </I18nProvider>
    </div>
  );
}

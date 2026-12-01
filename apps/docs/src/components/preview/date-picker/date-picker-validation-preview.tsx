"use client";

import { Button } from "@/components/tailgrids/button";
import { Calendar } from "@/components/tailgrids/calendar";
import { DateInput, DateSegment } from "@/components/tailgrids/date-field";
import {
  DatePicker,
  DatePickerGroup,
  DatePickerPopover,
  DatePickerTrigger
} from "@/components/tailgrids/date-picker";
import { FieldError, FieldLabel } from "@/components/tailgrids/field";
import {
  CalendarDate,
  getLocalTimeZone,
  isWeekend,
  today
} from "@internationalized/date";
import { useState } from "react";
import { Form, useLocale } from "react-aria-components";

export default function DatePickerWithValidationPreview() {
  const { locale } = useLocale();
  const [date, setDate] = useState<CalendarDate | null>(null);
  const now = today(getLocalTimeZone());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      alert("Please select a date");
    } else if (isWeekend(date, locale)) {
      alert("Weekends are not available");
    } else {
      alert(`You selected ${date.toString()}`);
    }
  };

  return (
    <Form className="w-full max-w-xs" onSubmit={handleSubmit}>
      <DatePicker
        value={date}
        onChange={setDate}
        isRequired
        minValue={now}
        isDateUnavailable={date => isWeekend(date, locale)}
      >
        <FieldLabel>Business Meeting</FieldLabel>

        <DatePickerGroup>
          <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
          <DatePickerTrigger />
        </DatePickerGroup>

        <FieldError />

        <DatePickerPopover>
          <Calendar
            aria-label="Business meeting"
            minValue={now}
            isDateUnavailable={date => isWeekend(date, locale)}
          />
        </DatePickerPopover>
      </DatePicker>

      <Button type="submit" className="mt-4">
        Submit
      </Button>
    </Form>
  );
}

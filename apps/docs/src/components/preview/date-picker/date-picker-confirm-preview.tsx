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
import { FieldDescription } from "@/components/tailgrids/field";
import { CheckmarkIcon, XIcon } from "@/components/ui/icons";
import { CalendarDate, getLocalTimeZone, today } from "@internationalized/date";
import { useRef, useState } from "react";
import { useDateFormatter } from "react-aria";

export default function DatePickerWithConfirmationPreview() {
  const [value, setValue] = useState<CalendarDate | null>(
    today(getLocalTimeZone())
  );
  const [savedValue, setSavedValue] = useState<CalendarDate | null>(
    today(getLocalTimeZone())
  );
  const [isOpen, setIsOpen] = useState(false);
  const [confirmedDate, setConfirmedDate] = useState<CalendarDate | null>(
    today(getLocalTimeZone())
  );
  const selectedByCalendar = useRef(false);
  const formatter = useDateFormatter({ dateStyle: "full" });

  return (
    <div className="flex w-full flex-col items-center gap-6 p-4">
      <div className="w-full max-w-xs">
        <DatePicker
          value={value}
          onChange={v => {
            if (isOpen) {
              selectedByCalendar.current = true;
            }
            setValue(v as CalendarDate | null);
          }}
          isOpen={isOpen}
          onOpenChange={open => {
            if (!open && selectedByCalendar.current) {
              selectedByCalendar.current = false;
              return;
            }
            if (open) {
              setSavedValue(value);
            }
            setIsOpen(open);
          }}
        >
          <DatePickerGroup>
            <DateInput>
              {segment => <DateSegment segment={segment} />}
            </DateInput>
            <DatePickerTrigger />
          </DatePickerGroup>

          <DatePickerPopover>
            <Calendar aria-label="Select appointment date" />

            <div className="flex items-center justify-end gap-2 border-t border-border px-4 py-3">
              <Button
                variant="ghost"
                size="sm"
                onPress={() => {
                  setValue(savedValue);
                  setIsOpen(false);
                }}
              >
                <XIcon className="size-4" />
                Cancel
              </Button>
              <Button
                size="sm"
                onPress={() => {
                  setConfirmedDate(value);
                  setIsOpen(false);
                }}
              >
                <CheckmarkIcon className="size-4" />
                Confirm
              </Button>
            </div>
          </DatePickerPopover>
        </DatePicker>

        {confirmedDate && (
          <FieldDescription className="mt-4 text-sm">
            Appointment confirmed for{" "}
            {formatter.format(confirmedDate.toDate(getLocalTimeZone()))}
          </FieldDescription>
        )}
      </div>
    </div>
  );
}

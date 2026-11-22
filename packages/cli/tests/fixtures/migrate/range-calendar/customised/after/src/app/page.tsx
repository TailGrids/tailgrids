import {
  RangeCalendar,
  RangeCalendarCell,
  RangeCalendarGrid,
  RangeCalendarGridBody,
  RangeCalendarGridHeader,
  RangeCalendarHeader,
  RangeCalendarHeading,
  RangeCalendarYearPicker,
  RangeNavButton
} from "@/components/tailgrids/core/range-calendar";
import { RangeCalendar as OtherRangeCalendar } from "@/components/ui/range-calendar";

export function Page({ props, isBlocked }) {
  return (
    <div>
      <RangeCalendar aria-label="Stay dates" isDisabled>
        <RangeCalendarHeader>
          <RangeNavButton slot="previous" />
          <RangeCalendarHeading />
          <RangeNavButton slot="next" />
        </RangeCalendarHeader>
        <RangeCalendarGrid>
          <RangeCalendarGridHeader />
          <RangeCalendarGridBody>
            {date => <RangeCalendarCell date={date} />}
          </RangeCalendarGridBody>
        </RangeCalendarGrid>
      </RangeCalendar>

      <RangeCalendar aria-label="Read only" isReadOnly />

      <RangeCalendar aria-label="Year picker">
        <RangeCalendarHeader>
          <RangeNavButton slot="previous" />
          <RangeCalendarYearPicker />
          <RangeNavButton slot="next" />
        </RangeCalendarHeader>
        <RangeCalendarGrid>
          <RangeCalendarGridHeader />
          <RangeCalendarGridBody>
            {date => <RangeCalendarCell date={date} />}
          </RangeCalendarGridBody>
        </RangeCalendarGrid>
      </RangeCalendar>

      <RangeCalendar aria-label="Two months" visibleDuration={{ months: 2 }} />

      <OtherRangeCalendar>
        <RangeCalendarHeader>Other library</RangeCalendarHeader>
      </OtherRangeCalendar>

      <RangeCalendar aria-label="Spread" {...props} />
      <p className="text-title-50">Body text, not a RangeCalendar token</p>
    </div>
  );
}

import {
  Calendar,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeader,
  CalendarHeading,
  CalendarYearPicker,
  NavButton
} from "@/components/tailgrids/core/calendar";
import { Calendar as OtherCalendar } from "@/components/ui/calendar";

export function Page({ props, isBlocked }) {
  return (
    <div>
      <Calendar aria-label="Appointment" isDisabled>
        <CalendarHeader>
          <NavButton slot="previous" />
          <CalendarHeading />
          <NavButton slot="next" />
        </CalendarHeader>
        <CalendarGrid>
          <CalendarGridHeader />
          <CalendarGridBody>
            {date => <CalendarCell date={date} />}
          </CalendarGridBody>
        </CalendarGrid>
      </Calendar>

      <Calendar aria-label="Read only" isReadOnly />

      <Calendar aria-label="Year picker">
        <CalendarHeader>
          <NavButton slot="previous" />
          <CalendarYearPicker />
          <NavButton slot="next" />
        </CalendarHeader>
        <CalendarGrid>
          <CalendarGridHeader />
          <CalendarGridBody>
            {date => <CalendarCell date={date} />}
          </CalendarGridBody>
        </CalendarGrid>
      </Calendar>

      <Calendar aria-label="Two months" visibleDuration={{ months: 2 }} />

      <OtherCalendar>
        <CalendarHeader>Other library</CalendarHeader>
      </OtherCalendar>

      <Calendar aria-label="Spread" {...props} />
      <p className="text-title-50">Body text, not a Calendar token</p>
    </div>
  );
}

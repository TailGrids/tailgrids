"use client";

import { cn } from "@/utils/cn";
import { getLocalTimeZone, type CalendarDate } from "@internationalized/date";
import { ChevronDown, ChevronLeft, ChevronRight } from "@tailgrids/icons";
import { cva } from "class-variance-authority";
import {
  useContext,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode
} from "react";
import {
  Button as AriaButton,
  CalendarCell as AriaCalendarCell,
  CalendarGrid as AriaCalendarGrid,
  CalendarGridBody as AriaCalendarGridBody,
  CalendarGridHeader as AriaCalendarGridHeader,
  RangeCalendar as AriaRangeCalendar,
  CalendarHeaderCell,
  ListBox,
  ListBoxItem,
  Popover,
  RangeCalendarStateContext,
  useLocale,
  type RangeCalendarProps as AriaRangeCalendarProps,
  type CalendarCellRenderProps,
  type DateValue,
  type RangeValue
} from "react-aria-components";
import { buttonVariants, type ButtonProps } from "./button";

export const rangeCalendarVariants = cva(
  "flex w-full max-w-full flex-col overflow-hidden rounded-3xl border border-border bg-popover p-4 shadow-xl sm:p-5"
);

const rangeCalendarMonthsVariants = cva(
  "flex w-full flex-col gap-6 sm:flex-row sm:items-start"
);

const rangeCalendarMonthVariants = cva("flex w-full min-w-0 flex-col");

const rangeCalendarHeaderVariants = cva(
  "mb-3 flex flex-wrap items-center gap-2 px-1 sm:mb-4 sm:flex-nowrap"
);

const rangeCalendarGridVariants = cva(
  "w-full border-collapse border-spacing-0"
);

const rangeCalendarGridHeaderCellVariants = cva(
  "table-grid-header-cell pb-2 text-center text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:text-xs"
);

const rangeNavButtonVariants = cva(
  "size-8 shrink-0 rounded-full text-foreground sm:size-9"
);

export const rangeCalendarCellVariants = cva(
  "relative z-10 flex size-10 items-center justify-center rounded-full text-sm font-medium text-title outline-none transition sm:size-11",
  {
    variants: {
      isHovered: {
        true: "bg-accent"
      },
      isOutsideMonth: {
        true: "pointer-events-none text-muted-foreground"
      },
      isUnavailable: {
        true: "text-muted-foreground line-through"
      },
      isDisabled: {
        true: "cursor-not-allowed text-muted-foreground line-through opacity-50"
      },
      isToday: {
        true: "bg-primary/90 text-primary-foreground"
      },
      isSelectionStart: {
        true: "rounded-l-full bg-primary text-primary-foreground"
      },
      isSelectionEnd: {
        true: "rounded-r-full bg-primary text-primary-foreground"
      },
      isFocusVisible: {
        true: "ring-2 ring-ring/20 ring-offset-2 ring-offset-popover"
      }
    },
    defaultVariants: {
      isHovered: false,
      isToday: false,
      isSelectionStart: false,
      isSelectionEnd: false,
      isOutsideMonth: false,
      isUnavailable: false,
      isDisabled: false,
      isFocusVisible: false
    }
  }
);

interface RangeNavButtonProps extends ComponentProps<typeof AriaButton> {
  slot: "previous" | "next";
  variant?: ButtonProps["variant"];
}

function RangeNavButton({
  slot,
  variant = "ghost",
  className,
  ...props
}: RangeNavButtonProps) {
  const { direction } = useLocale();

  return (
    <AriaButton
      slot={slot}
      type="button"
      data-slot="range-calendar-nav-button"
      className={cn(
        buttonVariants({ variant, size: "icon-sm" }),
        rangeNavButtonVariants(),
        className
      )}
      aria-label={slot === "previous" ? "Previous month" : "Next month"}
      {...props}
    >
      {slot === "previous" ? (
        direction === "rtl" ? (
          <ChevronRight aria-hidden />
        ) : (
          <ChevronLeft aria-hidden />
        )
      ) : direction === "rtl" ? (
        <ChevronLeft aria-hidden />
      ) : (
        <ChevronRight aria-hidden />
      )}
    </AriaButton>
  );
}

function CaptionTrigger({
  label,
  value,
  onChange,
  items
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  items: Array<{ id: number; label: string }>;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        data-slot="range-calendar-caption-trigger"
        onClick={() => {
          setIsOpen(open => !open);
        }}
        className={cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          "h-10 justify-between gap-2 rounded-full border border-border bg-background px-3 text-sm font-medium text-title hover:bg-accent hover:text-accent-foreground focus-visible:ring-4 focus-visible:ring-ring/20 sm:h-11"
        )}
      >
        <span>{items.find(item => item.id === value)?.label}</span>
        <ChevronDown
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground"
        />
      </button>

      <Popover
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        triggerRef={triggerRef}
        placement="bottom"
        offset={8}
        className="w-40 overflow-hidden rounded-xl border border-border bg-popover p-1.5 shadow-md"
      >
        <ListBox
          aria-label={label}
          autoFocus
          selectionMode="single"
          selectedKeys={[String(value)]}
          disallowEmptySelection
          shouldFocusWrap
          onSelectionChange={keys => {
            if (keys === "all") {
              return;
            }

            const selected = Number([...keys][0]);
            if (Number.isNaN(selected)) {
              return;
            }

            onChange(selected);
            setIsOpen(false);
          }}
          className="max-h-60 overflow-y-auto outline-none"
        >
          {items.map(item => (
            <ListBoxItem
              key={item.id}
              id={String(item.id)}
              textValue={item.label}
              className={cn(
                "flex w-full justify-between rounded-md px-3 py-2 text-left text-sm text-foreground outline-hidden",
                "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground",
                "data-[focused=true]:bg-accent data-[focused=true]:text-accent-foreground"
              )}
            >
              {item.label}
            </ListBoxItem>
          ))}
        </ListBox>
      </Popover>
    </>
  );
}

function RangeCalendarCaption({
  offset = 0,
  layout,
  format
}: {
  offset?: number;
  layout: "label" | "dropdown";
  format?: Intl.DateTimeFormatOptions;
}) {
  const state = useContext(RangeCalendarStateContext);
  const { locale } = useLocale();

  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat(
        locale,
        format ?? { month: "long", year: "numeric" }
      ),
    [locale, format]
  );

  const monthFormatter = useMemo(
    () => new Intl.DateTimeFormat(locale, { month: format?.month ?? "short" }),
    [locale, format?.month]
  );

  const months = useMemo(() => {
    const base = new Date(Date.UTC(2000, 0, 1));
    return Array.from({ length: 12 }, (_, index) => {
      const date = new Date(base);
      date.setUTCMonth(index);
      return { id: index + 1, label: monthFormatter.format(date) };
    });
  }, [monthFormatter]);

  const focusedDate = state?.focusedDate;
  if (!focusedDate) {
    return <span className="flex flex-1" />;
  }

  if (layout === "label") {
    return (
      <h2
        data-slot="range-calendar-heading"
        className="min-w-0 flex-1 text-center text-title"
      >
        {formatter.format(
          focusedDate.add({ months: offset }).toDate(getLocalTimeZone())
        )}
      </h2>
    );
  }

  const visibleDate = focusedDate.add({ months: offset });
  const yearItems = Array.from({ length: 40 }, (_, index) => {
    const year = visibleDate.year - 20 + index;
    return { id: year, label: String(year) };
  });

  return (
    <div className="flex min-w-0 flex-1 items-center justify-center gap-1">
      <CaptionTrigger
        label="Select month"
        value={visibleDate.month}
        items={months}
        onChange={month => {
          const safeDate = visibleDate.set({ day: 1, month });
          const maxDay = safeDate.calendar.getDaysInMonth(safeDate);
          state.setFocusedDate(
            safeDate.set({ day: Math.min(visibleDate.day, maxDay) })
          );
        }}
      />
      <CaptionTrigger
        label="Select year"
        value={visibleDate.year}
        items={yearItems}
        onChange={year => {
          const safeDate = visibleDate.set({ day: 1, year });
          const maxDay = safeDate.calendar.getDaysInMonth(safeDate);
          state.setFocusedDate(
            safeDate.set({ day: Math.min(visibleDate.day, maxDay) })
          );
        }}
      />
    </div>
  );
}

export type RangeCalendarRenderCell = (
  renderProps: CalendarCellRenderProps & { defaultChildren: ReactNode }
) => ReactNode;

function RangeCalendarCellContent({
  children,
  renderProps,
  className
}: {
  children: ReactNode;
  renderProps: CalendarCellRenderProps;
  className?: string;
}) {
  const {
    isSelectionStart,
    isSelectionEnd,
    isSelected,
    isOutsideMonth,
    isHovered,
    isFocusVisible
  } = renderProps;

  const inRange = isSelected && !isSelectionStart && !isSelectionEnd;
  const hasBand =
    (isSelectionStart || isSelectionEnd || inRange) && !isOutsideMonth;

  return (
    <span className="relative flex h-10 w-full items-center justify-center sm:h-11">
      {hasBand && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-y-0.5 bg-primary/10",
            isSelectionStart &&
              !isSelectionEnd &&
              "right-0 w-[calc(50%+1.25rem)] rounded-l-full",
            isSelectionEnd &&
              !isSelectionStart &&
              "left-0 w-[calc(50%+1.25rem)] rounded-r-full",
            isSelectionStart && isSelectionEnd && "hidden",
            !isSelectionStart && !isSelectionEnd && "w-full"
          )}
        />
      )}
      <span
        data-slot="range-calendar-cell"
        data-selected={isSelected || undefined}
        data-selection-start={isSelectionStart || undefined}
        data-selection-end={isSelectionEnd || undefined}
        className={cn(
          rangeCalendarCellVariants({
            ...renderProps,
            isHovered,
            isFocusVisible
          }),
          inRange && "h-10 w-full rounded-none sm:h-11",
          className
        )}
      >
        {children}
      </span>
    </span>
  );
}

function RangeCalendarCell({
  date,
  renderCell
}: {
  date: CalendarDate;
  renderCell?: RangeCalendarRenderCell;
}) {
  return (
    <AriaCalendarCell date={date} className="group p-0 outline-none">
      {renderProps => {
        const defaultChildren = renderProps.formattedDate;

        return (
          <RangeCalendarCellContent renderProps={renderProps}>
            {renderCell
              ? renderCell({ ...renderProps, defaultChildren })
              : defaultChildren}
          </RangeCalendarCellContent>
        );
      }}
    </AriaCalendarCell>
  );
}

function RangeCalendarGrid({
  offset = 0,
  renderCell
}: {
  offset?: number;
  renderCell?: RangeCalendarRenderCell;
}) {
  return (
    <AriaCalendarGrid
      data-slot="range-calendar-grid"
      offset={{ months: offset }}
      className={rangeCalendarGridVariants()}
    >
      <AriaCalendarGridHeader>
        {(day: string) => (
          <CalendarHeaderCell className={rangeCalendarGridHeaderCellVariants()}>
            {day}
          </CalendarHeaderCell>
        )}
      </AriaCalendarGridHeader>
      <AriaCalendarGridBody>
        {date => <RangeCalendarCell date={date} renderCell={renderCell} />}
      </AriaCalendarGridBody>
    </AriaCalendarGrid>
  );
}

export interface RangeCalendarProps<T extends DateValue> extends Omit<
  AriaRangeCalendarProps<T>,
  "visibleDuration" | "className"
> {
  className?: string;
  numberOfMonths?: number;
  captionLayout?: "label" | "dropdown";
  buttonVariant?: ButtonProps["variant"];
  headerFormat?: Intl.DateTimeFormatOptions;
  renderCell?: RangeCalendarRenderCell;
}

export function RangeCalendar<T extends DateValue>({
  className,
  numberOfMonths = 1,
  captionLayout = "label",
  buttonVariant = "ghost",
  headerFormat,
  renderCell,
  ...props
}: RangeCalendarProps<T>) {
  const months = Math.max(1, numberOfMonths);

  return (
    <AriaRangeCalendar
      {...props}
      data-slot="range-calendar"
      data-caption-layout={captionLayout}
      visibleDuration={{ months }}
      className={cn(rangeCalendarVariants(), className)}
    >
      <div className={rangeCalendarMonthsVariants()}>
        {Array.from({ length: months }, (_, index) => (
          <div key={index} className={rangeCalendarMonthVariants()}>
            <header className={rangeCalendarHeaderVariants()}>
              {index === 0 ? (
                <RangeNavButton slot="previous" variant={buttonVariant} />
              ) : (
                <span aria-hidden className="size-8 shrink-0 sm:size-9" />
              )}
              <RangeCalendarCaption
                offset={index}
                layout={captionLayout}
                format={headerFormat}
              />
              {index === months - 1 ? (
                <RangeNavButton slot="next" variant={buttonVariant} />
              ) : (
                <span aria-hidden className="size-8 shrink-0 sm:size-9" />
              )}
            </header>
            <RangeCalendarGrid offset={index} renderCell={renderCell} />
          </div>
        ))}
      </div>
    </AriaRangeCalendar>
  );
}

export type { DateValue, RangeValue };

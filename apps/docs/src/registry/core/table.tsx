import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";

const tableStyles = cva(
  "min-w-full border-separate border-spacing-0 overflow-clip rounded-lg border border-border text-left"
);

type TableProps = ComponentProps<"table">;

export function Table({ className, ...props }: TableProps) {
  return (
    <div data-slot="table-container" className="overflow-x-auto">
      <table data-slot="table" className={cn(tableStyles(), className)} {...props} />
    </div>
  );
}

const tableHeaderStyles = cva(
  "[&_th]:border-border text-title [&_th]:border-b [&_th]:text-xs"
);

export function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(tableHeaderStyles(), className)}
      {...props}
    />
  );
}

export function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={className} {...props} />;
}

const tableFooterStyles = cva("border-t border-border font-medium");

export function TableFooter({ className, ...props }: ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(tableFooterStyles(), className)}
      {...props}
    />
  );
}

const tableHeadStyles = cva("px-5 py-3.5 font-medium");

export function TableHead({ className, ...props }: ComponentProps<"th">) {
  return (
    <th data-slot="table-head" className={cn(tableHeadStyles(), className)} {...props} />
  );
}

const tableRowStyles = cva(
  "not-last:[&>*]:border-border not-last:[&>td]:border-b not-last:[&>th]:border-b"
);

export function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return (
    <tr data-slot="table-row" className={cn(tableRowStyles(), className)} {...props} />
  );
}

const tableCellStyles = cva("px-5 py-3.5 font-medium text-muted-foreground");

export function TableCell({ className, ...props }: ComponentProps<"td">) {
  return (
    <td data-slot="table-cell" className={cn(tableCellStyles(), className)} {...props} />
  );
}

const tableCaptionStyles = cva("mt-4 text-center text-sm text-muted-foreground");

export function TableCaption({
  className,
  ...props
}: ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(tableCaptionStyles(), className)}
      {...props}
    />
  );
}

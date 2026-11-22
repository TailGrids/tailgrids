import { cn } from "@/utils/cn";
import { ChevronDown } from "@tailgrids/icons";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const nativeSelectStyles = cva(
  "bg-background dark:bg-input/30 peer w-full appearance-none rounded-lg border border-input px-4 py-2.5 pr-11 text-title outline-none focus:border-ring/50 focus:ring-4 focus:ring-input-primary-focus-border/20 disabled:border-border disabled:opacity-50 disabled:placeholder:opacity-50",
  {
    variants: {
      variant: {
        default: "",
        error:
          "border-destructive focus:ring-destructive/20",
        success:
          "border-success focus:ring-success/20"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

type NativeSelectProps = React.ComponentProps<"select"> &
  VariantProps<typeof nativeSelectStyles> & {
    placeholder?: string;
  };

const NativeSelect = React.forwardRef<HTMLSelectElement, NativeSelectProps>(
  ({ className, children, variant, placeholder, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <select
          ref={ref}
          className={cn(nativeSelectStyles({ variant }), className)}
          {...props}
        >
          {placeholder && (
            <NativeSelectOption hidden>{placeholder}</NativeSelectOption>
          )}

          {children}
        </select>

        <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-title">
          <ChevronDown className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
    );
  }
);
NativeSelect.displayName = "NativeSelect";

const NativeSelectOption = React.forwardRef<
  HTMLOptionElement,
  React.ComponentProps<"option">
>(({ className, ...props }, ref) => {
  return <option ref={ref} className={className} {...props} />;
});
NativeSelectOption.displayName = "NativeSelectOption";

const NativeSelectOptGroup = React.forwardRef<
  HTMLOptGroupElement,
  React.ComponentProps<"optgroup">
>(({ className, ...props }, ref) => {
  return <optgroup ref={ref} className={className} {...props} />;
});
NativeSelectOptGroup.displayName = "NativeSelectOptGroup";

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption };

export const customised = true;

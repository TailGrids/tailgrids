import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import { DefaultSpinner } from "./default";
import { DottedSpinner } from "./dotted";
import { DottedRoundSpinner } from "./dotted-round";

export type SpinnerType = "default" | "dotted" | "dotted-round";

export const spinnerVariants = cva("animate-spin", {
  variants: {
    size: {
      sm: "size-5",
      md: "size-7",
      lg: "size-9",
      xl: "size-10",
      xxl: "size-12"
    }
  },
  defaultVariants: {
    size: "md"
  }
});

export type SpinnerProps = {
  className?: string;
  type?: SpinnerType;
  "aria-label"?: string;
} & VariantProps<typeof spinnerVariants>;

export function Spinner({
  className,
  size = "md",
  type = "default",
  "aria-label": ariaLabel = "Loading"
}: SpinnerProps) {
  const props = {
    "data-slot": "spinner",
    role: "status",
    "aria-label": ariaLabel,
    className: cn(spinnerVariants({ size }), className)
  };

  switch (type) {
    case "dotted":
      return <DottedSpinner {...props} />;
    case "dotted-round":
      return <DottedRoundSpinner {...props} />;
    default:
      return <DefaultSpinner {...props} percentage={50} />;
  }
}

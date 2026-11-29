import { cn } from "@/utils/cn";
import { useId, type ComponentProps } from "react";

type PropsType = Omit<ComponentProps<"input">, "size"> & {
  label?: string;
  size?: "sm" | "md";
};

export function Toggle({
  size = "sm",
  className,
  label,
  ...inputProps
}: PropsType) {
  const id = useId();

  return (
    <label
      htmlFor={id}
      className={cn(
        "flex max-w-fit cursor-pointer items-center gap-3 select-none",
        inputProps.disabled && "cursor-not-allowed"
      )}
    >
      <div className="relative">
        <input
          type="checkbox"
          id={id}
          className={cn("peer sr-only", className)}
          {...inputProps}
        />

        <div
          className={cn(
            "peer-checked:bg-primary peer-focus:ring-ring/20 h-5 w-9 rounded-full bg-input peer-focus:ring-4 peer-disabled:opacity-50",
            {
              "h-5 w-9": size === "sm",
              "h-6 w-11": size === "md"
            }
          )}
        />

        <div
          className={cn(
            "absolute top-1/2 left-0.5 flex -translate-y-1/2 items-center justify-center rounded-full bg-white peer-disabled:opacity-50 shadow-sm transition-all peer-checked:right-0.5 peer-checked:translate-x-full",
            {
              "size-4": size === "sm",
              "size-5": size === "md"
            }
          )}
        />
      </div>

      {label && (
        <span
          className={cn(
            "text-sm font-medium text-foreground",
            inputProps.disabled && "text-muted-foreground"
          )}
        >
          {label}
        </span>
      )}
    </label>
  );
}

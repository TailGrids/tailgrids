"use client";

import { cn } from "@/utils/cn";
import { Button, type ButtonProps } from "./button";

export type SocialButtonProps = ButtonProps;

export function SocialButton({ className, ...props }: SocialButtonProps) {
  return (
    <Button
      data-slot="social-button"
      appearance="outline"
      className={cn(
        "w-full max-w-84 py-3 disabled:[&>svg]:opacity-60 dark:bg-input/30",
        className
      )}
      {...props}
    />
  );
}

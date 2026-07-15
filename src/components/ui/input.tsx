import { cn } from "@/lib/utils/cn";
import { forwardRef, type InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        aria-invalid={error || undefined}
        className={cn(
          "h-11 w-full rounded-[var(--radius-input)] border bg-card px-4 text-sm text-foreground placeholder:text-text-muted transition-colors duration-200",
          "border-border hover:border-primary/20 focus:border-primary/40",
          error && "border-danger focus:border-danger",
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";

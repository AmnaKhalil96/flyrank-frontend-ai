import { cn } from "@/lib/utils/cn";
import { forwardRef, type TextareaHTMLAttributes } from "react";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        aria-invalid={error || undefined}
        className={cn(
          "min-h-28 w-full resize-y rounded-[var(--radius-input)] border bg-card px-4 py-3 text-sm text-foreground placeholder:text-text-muted transition-colors duration-200",
          "border-border hover:border-primary/20 focus:border-primary/40",
          error && "border-danger focus:border-danger",
          className,
        )}
        {...props}
      />
    );
  },
);

Textarea.displayName = "Textarea";

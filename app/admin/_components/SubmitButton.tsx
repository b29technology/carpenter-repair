"use client";

import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";

/** Form button that shows a spinner and blocks double submits while the action runs. */
export function SubmitButton({
  children,
  className = "",
  pendingText,
  ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  pendingText?: string;
  ariaLabel?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={ariaLabel}
      aria-busy={pending}
      className={`inline-flex items-center justify-center gap-1.5 disabled:cursor-wait disabled:opacity-70 ${className}`}
    >
      {pending && <Loader2 className="h-4 w-4 animate-spin" />}
      {pending && pendingText ? pendingText : children}
    </button>
  );
}

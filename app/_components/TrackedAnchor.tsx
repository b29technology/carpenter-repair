"use client";

import React from "react";
import { trackUserAction, type TrackEventType } from "@/lib/analytics";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  eventType: TrackEventType;
  label: string;
};

/** Plain <a> that logs a click event (call / WhatsApp CTAs) — usable from server components. */
export function TrackedAnchor({ eventType, label, onClick, children, ...rest }: Props) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        trackUserAction({ eventType, buttonLabel: label });
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}

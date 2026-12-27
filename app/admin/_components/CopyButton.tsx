"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* clipboard blocked: the link is visible on the page to copy by hand */
        }
      }}
      className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DCCD] bg-white px-4 py-2 text-sm font-bold text-[#1F1B18]"
    >
      {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4 text-[#C59B63]" />}
      {copied ? "Copied" : label}
    </button>
  );
}

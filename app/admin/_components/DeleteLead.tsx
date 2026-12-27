"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { deleteLeadAction } from "@/app/admin/actions";
import { SubmitButton } from "./SubmitButton";

/** Two-step delete: first click asks, second click deletes. */
export function DeleteLead({ id, name }: { id: number; name: string }) {
  const [ask, setAsk] = useState(false);

  if (!ask) {
    return (
      <button
        type="button"
        onClick={() => setAsk(true)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-sm font-bold text-red-600 hover:bg-red-50"
      >
        <Trash2 className="h-4 w-4" />
        Delete booking
      </button>
    );
  }

  return (
    <form action={deleteLeadAction} className="flex flex-wrap items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3">
      <input type="hidden" name="id" value={id} />
      <span className="text-sm text-red-800">
        Delete booking #{id} ({name}) with its expenses and review? This cannot be undone.
      </span>
      <SubmitButton className="rounded-lg bg-red-600 px-3 py-2 text-sm font-bold text-white" pendingText="Deleting…">
        Yes, delete
      </SubmitButton>
      <button type="button" onClick={() => setAsk(false)} className="rounded-lg px-3 py-2 text-sm font-bold text-[#5A5046]">
        Cancel
      </button>
    </form>
  );
}

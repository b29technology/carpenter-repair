import { HYDERABAD_AREAS } from "@/data/areas";
import { sortByPriority } from "@/data/priorityAreas";
import { CARPENTER_SERVICES } from "@/data/services";
import type { Carpenter } from "@/lib/leads";
import { Combobox } from "./Combobox";
import { DatePicker } from "./DatePicker";
import { inputCls, labelCls } from "./ui";

export const SLOT_SUGGESTIONS = ["Immediate", "9 AM - 12 PM", "12 PM - 3 PM", "3 PM - 6 PM", "6 PM - 9 PM"];

const AREA_OPTIONS = sortByPriority(HYDERABAD_AREAS).map((a) => ({ value: a.name, label: a.name, hint: a.pincode ? `${a.pincode}` : undefined }));
const SERVICE_OPTIONS = [
  ...CARPENTER_SERVICES.map((s) => ({ value: s.title, label: s.title, hint: `From ${s.startingPrice}` })),
  { value: "Interior quote", label: "Interior quote" },
];
const SLOT_OPTIONS = SLOT_SUGGESTIONS.map((s) => ({ value: s, label: s }));

/** Customer + visit fields shared by "New booking" and the booking edit form. */
export function LeadFields({
  carpenters,
  v = {},
}: {
  carpenters: Carpenter[];
  v?: Partial<{
    name: string;
    phone: string;
    area: string | null;
    address: string | null;
    service: string | null;
    sub_service: string | null;
    visit_date: string | null;
    visit_slot: string | null;
    carpenter_id: number | null;
  }>;
}) {
  const carpenterOptions = [
    { value: "", label: "Not assigned" },
    ...carpenters.map((c) => ({
      value: String(c.id),
      label: c.active ? c.name : `${c.name} (inactive)`,
      hint: c.phone ?? undefined,
    })),
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div>
        <label className={labelCls} htmlFor="name">Customer name *</label>
        <input id="name" name="name" required maxLength={80} defaultValue={v.name ?? ""} className={inputCls} />
      </div>
      <div>
        <label className={labelCls} htmlFor="phone">Mobile *</label>
        <input id="phone" name="phone" required inputMode="tel" maxLength={20} defaultValue={v.phone ?? ""} className={inputCls} />
      </div>
      <div>
        <label className={labelCls} htmlFor="area">Area</label>
        <Combobox id="area" name="area" options={AREA_OPTIONS} defaultValue={v.area ?? ""} placeholder="Choose area" allowCustom clearable />
      </div>
      <div>
        <label className={labelCls} htmlFor="address">Address / society</label>
        <input id="address" name="address" maxLength={300} defaultValue={v.address ?? ""} className={inputCls} />
      </div>
      <div>
        <label className={labelCls} htmlFor="service">Service</label>
        <Combobox id="service" name="service" options={SERVICE_OPTIONS} defaultValue={v.service ?? ""} placeholder="Choose service" allowCustom clearable />
      </div>
      <div>
        <label className={labelCls} htmlFor="sub_service">What work exactly</label>
        <input
          id="sub_service"
          name="sub_service"
          maxLength={200}
          placeholder="e.g. 2 hinges + kitchen drawer channel"
          defaultValue={v.sub_service ?? ""}
          className={inputCls}
        />
      </div>
      <div>
        <label className={labelCls} htmlFor="visit_date">Visit date</label>
        <DatePicker id="visit_date" name="visit_date" defaultValue={v.visit_date?.slice(0, 10) ?? ""} />
      </div>
      <div>
        <label className={labelCls} htmlFor="visit_slot">Visit time</label>
        <Combobox id="visit_slot" name="visit_slot" options={SLOT_OPTIONS} defaultValue={v.visit_slot ?? ""} placeholder="Choose time" allowCustom clearable />
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls} htmlFor="carpenter_id">Carpenter assigned</label>
        <Combobox
          id="carpenter_id"
          name="carpenter_id"
          options={carpenterOptions}
          defaultValue={v.carpenter_id ? String(v.carpenter_id) : ""}
          placeholder="Not assigned"
          searchable
        />
      </div>
    </div>
  );
}

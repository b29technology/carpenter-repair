import { HYDERABAD_AREAS } from "@/data/areas";
import { CARPENTER_SERVICES } from "@/data/services";
import type { Carpenter } from "@/lib/leads";
import { inputCls, labelCls } from "./ui";

export const SLOT_SUGGESTIONS = [
  "Immediate",
  "9 AM - 12 PM",
  "12 PM - 3 PM",
  "3 PM - 6 PM",
  "6 PM - 9 PM",
];

/** Customer + visit fields shared by "Add booking" and the booking edit form. */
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
        <input id="area" name="area" list="area-list" maxLength={100} defaultValue={v.area ?? ""} className={inputCls} />
        <datalist id="area-list">
          {HYDERABAD_AREAS.map((a) => (
            <option key={a.slug} value={a.name} />
          ))}
        </datalist>
      </div>
      <div>
        <label className={labelCls} htmlFor="address">Address / society</label>
        <input id="address" name="address" maxLength={300} defaultValue={v.address ?? ""} className={inputCls} />
      </div>
      <div>
        <label className={labelCls} htmlFor="service">Service</label>
        <input id="service" name="service" list="service-list" maxLength={150} defaultValue={v.service ?? ""} className={inputCls} />
        <datalist id="service-list">
          {CARPENTER_SERVICES.map((s) => (
            <option key={s.slug} value={s.title} />
          ))}
          <option value="Interior quote" />
        </datalist>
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
        <input id="visit_date" name="visit_date" type="date" defaultValue={v.visit_date?.slice(0, 10) ?? ""} className={inputCls} />
      </div>
      <div>
        <label className={labelCls} htmlFor="visit_slot">Visit time</label>
        <input id="visit_slot" name="visit_slot" list="slot-list" maxLength={60} defaultValue={v.visit_slot ?? ""} className={inputCls} />
        <datalist id="slot-list">
          {SLOT_SUGGESTIONS.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls} htmlFor="carpenter_id">Carpenter assigned</label>
        <select id="carpenter_id" name="carpenter_id" defaultValue={v.carpenter_id ?? ""} className={inputCls}>
          <option value="">Not assigned</option>
          {carpenters.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
              {c.active ? "" : " (inactive)"}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

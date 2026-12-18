"use client";

import { useState, type ReactNode } from "react";

/** Filtr sklepu (05.02): Wszystko / Książki / Szkolenia, krótkie przenikanie listy. */
export function ShopFilter({
  filters,
  label,
  items,
}: {
  filters: { value: string; label: string }[];
  label: string;
  items: { kind: string; node: ReactNode }[];
}) {
  const [active, setActive] = useState("");
  const shown = items.filter((i) => !active || i.kind === active);
  return (
    <div>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2.5">
        {filters.map((f) => (
          <button key={f.value} type="button" className="chip" aria-pressed={active === f.value} onClick={() => setActive(f.value)}>
            {f.label}
          </button>
        ))}
      </div>
      <ul key={active} className="panel-in mt-8 space-y-6">
        {shown.map((i, n) => (
          <li key={n}>{i.node}</li>
        ))}
      </ul>
    </div>
  );
}

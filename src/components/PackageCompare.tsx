import { COMPARE, PACKAGES, PACKAGE_ORDER, money } from "@/lib/pricing";

function Value({ v }: { v: boolean | string }) {
  if (v === true)
    return (
      <span aria-label="Included" className="inline-block size-3 bg-acid outline-[3px] outline-ink" />
    );
  if (v === false)
    return (
      <span aria-label="Not included" className="text-faint">
        —
      </span>
    );
  return <span className="font-semibold text-ink">{v}</span>;
}

/** Side-by-side matrix of the three packages. Server component — no JS shipped. */
export default function PackageCompare() {
  return (
    <div className="overflow-x-auto border-[3px] border-ink">
      <table className="w-full min-w-[36rem] border-collapse font-mono text-[0.72rem]">
        <thead>
          <tr className="bg-sunken">
            <th
              scope="col"
              className="border-b-[3px] border-ink p-3 text-left text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-faint"
            >
              Feature
            </th>
            {PACKAGE_ORDER.map((id) => {
              const p = PACKAGES[id];
              return (
                <th
                  key={id}
                  scope="col"
                  className={`border-b-[3px] border-l-[3px] border-ink p-3 text-center ${
                    p.featured ? "bg-blue text-[var(--on-blue)]" : ""
                  }`}
                >
                  <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.1em]">
                    {p.name}
                  </span>
                  <span className="mt-1 block font-display text-2xl font-black tracking-[-0.04em] tabular-nums">
                    {money(p.price)}
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {COMPARE.map((row) => (
            <tr key={row.feature} className="border-b border-ink/25 last:border-b-0">
              <th scope="row" className="bg-panel p-3 text-left font-normal text-mute">
                {row.feature}
              </th>
              {row.values.map((v, i) => (
                <td
                  key={PACKAGE_ORDER[i]}
                  className={`border-l-[3px] border-ink p-3 text-center ${
                    PACKAGES[PACKAGE_ORDER[i]].featured ? "bg-blue/10" : "bg-panel"
                  }`}
                >
                  <Value v={v} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

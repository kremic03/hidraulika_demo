import { AnimatedCounter } from "./AnimatedCounter";

const stats = [
  {
    target: 25,
    suffix: "+",
    label: "godina iskustva",
    sub: "u prodaji i servisu creva",
  },
  {
    target: 5000,
    suffix: "+",
    label: "metara mesečno",
    sub: "isporučenih creva po meri",
  },
  {
    target: 98,
    suffix: "%",
    label: "zadovoljnih klijenata",
    sub: "koji se vraćaju i preporučuju",
  },
];

/** Tri velika animirana statistička broja (na tamnoj pozadini). */
export function AboutStats() {
  return (
    <div className="flex flex-col gap-1">
      {stats.map((s) => (
        <div
          key={s.label}
          className="border-b border-[oklch(0.4_0.012_60)] py-[26px] last:border-0"
        >
          <AnimatedCounter
            target={s.target}
            suffix={s.suffix}
            className="block font-head text-[clamp(3.25rem,2rem+6vw,5.5rem)] font-extrabold leading-[0.9] text-primary"
          />
          <div className="mt-1.5 font-head text-[15px] font-bold uppercase tracking-[0.08em] text-on-dark">
            {s.label}
          </div>
          <div className="mt-0.5 text-fluid-sm text-on-dark-muted">{s.sub}</div>
        </div>
      ))}
    </div>
  );
}

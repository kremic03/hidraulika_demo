/** Presek creva izveden čistim CSS-om (bez slika): zid, ojačanje (spirala),
 *  liner i otvor, plus drugi manji presek u pozadini i monospace spec-labele. */

function Cross({ className }: { className?: string }) {
  return (
    <div className={className}>
      {/* zid */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 38% 32%, oklch(0.42 0.012 60), oklch(0.27 0.012 60))",
          boxShadow:
            "0 40px 80px -30px rgba(0,0,0,0.5), inset 0 4px 14px rgba(255,255,255,0.06)",
        }}
      />
      {/* ojačanje / spirala */}
      <div
        className="absolute rounded-full"
        style={{
          inset: "11%",
          background:
            "repeating-conic-gradient(oklch(0.66 0.17 48) 0deg 6deg, oklch(0.58 0.16 45) 6deg 12deg)",
        }}
      />
      {/* liner */}
      <div
        className="absolute rounded-full"
        style={{ inset: "17%", background: "oklch(0.30 0.012 60)" }}
      />
      {/* otvor / bore */}
      <div
        className="absolute rounded-full"
        style={{
          inset: "24%",
          background:
            "radial-gradient(circle at 42% 38%, oklch(0.93 0.006 75), oklch(0.80 0.01 75))",
          boxShadow: "inset 0 8px 28px rgba(0,0,0,0.22)",
        }}
      />
    </div>
  );
}

const specTag =
  "absolute z-[3] whitespace-nowrap rounded-sm border border-border bg-[oklch(0.99_0.006_75/0.7)] px-[9px] py-1 font-mono text-[11px] tracking-[0.04em] text-muted-foreground";

export function HoseCrossSection() {
  return (
    <>
      {/* pozadinski, manji presek za dubinu */}
      <Cross className="absolute left-[22%] top-[24%] aspect-square w-[min(300px,26vw)] opacity-55 [filter:saturate(0.7)]" />
      {/* glavni presek */}
      <Cross className="absolute left-1/2 top-1/2 aspect-square w-[min(440px,38vw)] -translate-x-1/2 -translate-y-1/2" />

      {/* spec labele */}
      <div className={`${specTag} right-[4%] top-[16%]`}>
        Priključci ·{" "}
        <b className="font-semibold text-foreground">čelik / inox / mesing</b>
      </div>
      <div className={`${specTag} -right-[2%] top-[47%]`}>
        Izrada · <b className="font-semibold text-foreground">po meri</b>
      </div>
      <div className={`${specTag} bottom-[16%] right-[8%]`}>
        Servis · <b className="font-semibold text-foreground">hidraulična creva</b>
      </div>
    </>
  );
}

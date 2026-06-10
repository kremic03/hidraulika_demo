import { Reveal } from "./Reveal";
import applications from "@/data/applications.json";

/** Dve kolone primena (Prehrambena / Tehnička), svaka stavka sa levim
 *  amber akcent borderom i hover pomakom udesno. */
export function ApplicationColumns() {
  return (
    <div className="grid gap-10 md:grid-cols-2 md:gap-14">
      {applications.map((col) => (
        <Reveal key={col.id} className="app-col">
          <h3 className="mb-1.5 text-fluid-h3">{col.naziv}</h3>
          <p className="mb-6 text-fluid-body text-muted-foreground">
            {col.opis}
          </p>
          <ul className="flex flex-col gap-3">
            {col.stavke.map((s) => (
              <li
                key={s.naslov}
                className="rounded-sm border border-l-[3px] border-border border-l-primary bg-card px-5 py-4 transition-transform duration-200 hover:translate-x-1.5"
              >
                <div className="font-medium">{s.naslov}</div>
                <div className="mt-0.5 text-fluid-sm text-muted-foreground">
                  {s.opis}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}

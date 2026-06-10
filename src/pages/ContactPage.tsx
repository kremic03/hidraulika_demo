import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ContactCards } from "@/components/common/ContactCards";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProducts } from "@/hooks/useProducts";
import company from "@/data/company.json";

const schema = z.object({
  ime: z.string().min(2, "Unesite ime i prezime."),
  email: z.string().email("Unesite ispravan email."),
  telefon: z.string().optional(),
  proizvod: z.string().optional(),
  poruka: z.string().min(10, "Poruka treba da ima bar 10 karaktera."),
});

type FormValues = z.infer<typeof schema>;

export function ContactPage() {
  const products = useProducts();
  const [searchParams] = useSearchParams();
  const preselected = searchParams.get("proizvod") ?? undefined;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { proizvod: preselected },
  });

  const onSubmit = async (values: FormValues) => {
    // Demo: nema backenda — simuliramo slanje i prikazujemo potvrdu.
    await new Promise((r) => setTimeout(r, 600));
    console.info("Upit (demo):", values);
    toast.success("Hvala! Vaš upit je zabeležen.", {
      description: "Ovo je demo — poruka se ne šalje na server.",
    });
    reset({ proizvod: preselected });
  };

  return (
    <section className="section-y">
      <Container>
        <SectionHeading
          eyebrow="Kontakt"
          title="Zatražite ponudu"
          description="Javite nam dimenzije, medij i potrebne dužine — vraćamo se sa ponudom istog radnog dana."
          className="mb-10 sm:mb-14"
        />

        <ContactCards />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_360px] lg:gap-10">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 rounded border border-t-[3px] border-border border-t-primary bg-card p-6 sm:p-8"
            noValidate
          >
            <h3 className="text-fluid-h3">Pošaljite upit</h3>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="ime">Ime i prezime</Label>
                <Input
                  id="ime"
                  {...register("ime")}
                  placeholder="Petar Petrović"
                />
                {errors.ime && (
                  <p className="text-xs text-destructive">
                    {errors.ime.message}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="vas@email.rs"
                />
                {errors.email && (
                  <p className="text-xs text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="telefon">Telefon (opciono)</Label>
                <Input
                  id="telefon"
                  {...register("telefon")}
                  placeholder="+381 ..."
                />
              </div>
              <div className="space-y-1.5">
                <Label>Proizvod od interesa (opciono)</Label>
                <Select
                  value={watch("proizvod") ?? ""}
                  onValueChange={(v) => setValue("proizvod", v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Izaberite proizvod" />
                  </SelectTrigger>
                  <SelectContent>
                    {products.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="poruka">Poruka</Label>
              <Textarea
                id="poruka"
                rows={5}
                {...register("poruka")}
                placeholder="Potreban mi je prečnik 75 mm, dužina 25 m, za usis tečnosti..."
              />
              {errors.poruka && (
                <p className="text-xs text-destructive">
                  {errors.poruka.message}
                </p>
              )}
            </div>

            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting ? "Slanje..." : "Pošalji upit"}
            </Button>
          </form>

          <aside className="rounded border border-border bg-surface p-6">
            <h3 className="text-fluid-h3">Izrada po meri</h3>
            <p className="mt-3 text-fluid-body text-muted-foreground">
              Izrađujemo creva po Vašem zahtevu — i dužinu i priključke (čelik,
              inox, mesing). Za upit pozovite ili pišite na Viber i WhatsApp:{" "}
              {company.viberWhatsapp}.
            </p>
            <div className="mt-6 flex aspect-video items-center justify-center rounded border border-border bg-card text-sm text-muted-foreground">
              Mapa (placeholder za demo)
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}

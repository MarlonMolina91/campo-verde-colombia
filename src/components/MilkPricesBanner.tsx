import { useState } from "react";
import { ChevronDown, ExternalLink, Milk } from "lucide-react";
import { Button } from "@/components/ui/button";

const sourceUrl = "https://www.fedegan.org.co/precio-internacional-al-productor-de-leche-comparado-us-x-litro";
const tableauUrl = "https://public.tableau.com/views/Precio_internacional_productor_leche_comparado/Dashboard1?:showVizHome=no&:embed=true&:tabs=no&:toolbar=yes&:language=es-ES";

const MilkPricesBanner = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section aria-labelledby="milk-prices-title" className="border-y border-primary/15 bg-primary/5 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-primary p-3 text-primary-foreground">
              <Milk className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-widest text-primary">Referencia de mercado · Fedegán</p>
              <h2 id="milk-prices-title" className="font-heading text-xl font-bold text-foreground md:text-2xl">
                Precios internacionales al productor de leche
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                Consulta el comparativo publicado por Fedegán en su tablero de Tableau.
                Los valores de esta fuente están en dólares estadounidenses por litro (US$/litro), no en pesos colombianos.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Button onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls="milk-prices-dashboard">
              {expanded ? "Ocultar tablero" : "Ver tablero de precios"}
              <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
            </Button>
            <Button variant="outline" asChild>
              <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
                Consultar Fedegán <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
        {expanded && (
          <div id="milk-prices-dashboard" className="mt-6 overflow-hidden rounded-2xl border border-primary/15 bg-card shadow-soft">
            <div className="border-b px-5 py-4 text-sm text-muted-foreground">
              Contenido externo de Tableau Public. Si el tablero muestra un error o no carga, consulta la fuente en Fedegán.
              La fecha y el período de los datos son los que indica el tablero; no son cotizaciones en tiempo real.
            </div>
            <div className="overflow-x-auto">
              <iframe
                src={tableauUrl}
                title="Tableau de Fedegán: precio internacional al productor de leche (US$/litro)"
                className="block h-[900px] w-full min-w-[850px] border-0"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MilkPricesBanner;
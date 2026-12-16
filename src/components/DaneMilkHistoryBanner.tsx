import { useState } from "react";
import { ChevronDown, ExternalLink, FileText, LineChart as LineChartIcon } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";

const sourceUrl = "https://www.dane.gov.co/index.php/estadisticas-por-tema/agropecuario/sistema-de-informacion-de-precios-sipsa/mayoristas-boletin-mensual-1/boletin-mensual-precios-de-leche-en-finca-historicos";

const regions = {
  costaCaribe: "Costa Caribe",
  antioquiaEjeCafetero: "Antioquia y Eje Cafetero",
  boyacaCundinamarca: "Boyacá y Cundinamarca",
  caucaNarinoValle: "Cauca, Nariño y Valle del Cauca",
  restoPais: "Resto del país",
} as const;

type RegionKey = keyof typeof regions;

const monthlyPrices: Array<{
  month: string;
  shortMonth: string;
  bulletinUrl: string;
  prices: Record<RegionKey, number>;
}> = [
  { month: "Enero", shortMonth: "Ene", bulletinUrl: "https://www.dane.gov.co/files/operaciones/SIPSA/bol-SIPSALeche-ene2026.pdf", prices: { costaCaribe: 2005, antioquiaEjeCafetero: 2114, boyacaCundinamarca: 2116, caucaNarinoValle: 2009, restoPais: 1925 } },
  { month: "Febrero", shortMonth: "Feb", bulletinUrl: "https://www.dane.gov.co/files/operaciones/SIPSA/bol-SIPSALeche-feb2026.pdf", prices: { costaCaribe: 2079, antioquiaEjeCafetero: 2116, boyacaCundinamarca: 2132, caucaNarinoValle: 2021, restoPais: 1929 } },
  { month: "Marzo", shortMonth: "Mar", bulletinUrl: "https://www.dane.gov.co/files/operaciones/SIPSA/bol-SIPSALeche-mar2026.pdf", prices: { costaCaribe: 2053, antioquiaEjeCafetero: 2121, boyacaCundinamarca: 2134, caucaNarinoValle: 2005, restoPais: 1902 } },
  { month: "Abril", shortMonth: "Abr", bulletinUrl: "https://www.dane.gov.co/files/operaciones/SIPSA/bol-SIPSALeche-abr2026.pdf", prices: { costaCaribe: 2038, antioquiaEjeCafetero: 2132, boyacaCundinamarca: 2134, caucaNarinoValle: 2004, restoPais: 1908 } },
  { month: "Mayo", shortMonth: "May", bulletinUrl: "https://www.dane.gov.co/files/operaciones/SIPSA/bol-SIPSALeche-may2026.pdf", prices: { costaCaribe: 2057, antioquiaEjeCafetero: 2136, boyacaCundinamarca: 2145, caucaNarinoValle: 1983, restoPais: 1909 } },
  { month: "Junio", shortMonth: "Jun", bulletinUrl: "https://www.dane.gov.co/files/operaciones/SIPSA/bol-SIPSALeche-jun2026.pdf", prices: { costaCaribe: 1952, antioquiaEjeCafetero: 2140, boyacaCundinamarca: 2153, caucaNarinoValle: 1976, restoPais: 1914 } },
  { month: "Julio", shortMonth: "Jul", bulletinUrl: "https://www.dane.gov.co/files/operaciones/SIPSA/bol-SIPSALeche-jul2026.pdf", prices: { costaCaribe: 1960, antioquiaEjeCafetero: 2139, boyacaCundinamarca: 2166, caucaNarinoValle: 1982, restoPais: 1929 } },
  { month: "Agosto", shortMonth: "Ago", bulletinUrl: "https://www.dane.gov.co/files/operaciones/SIPSA/bol-SIPSALeche-ago2026.pdf", prices: { costaCaribe: 1973, antioquiaEjeCafetero: 2157, boyacaCundinamarca: 2178, caucaNarinoValle: 1999, restoPais: 1936 } },
  { month: "Septiembre", shortMonth: "Sep", bulletinUrl: "https://www.dane.gov.co/files/operaciones/SIPSA/bol-SIPSALeche-sep2026.pdf", prices: { costaCaribe: 2033, antioquiaEjeCafetero: 2172, boyacaCundinamarca: 2208, caucaNarinoValle: 2024, restoPais: 1973 } },
  { month: "Octubre", shortMonth: "Oct", bulletinUrl: "https://www.dane.gov.co/files/operaciones/SIPSA/bol-SIPSALeche-oct2026.pdf", prices: { costaCaribe: 2024, antioquiaEjeCafetero: 2184, boyacaCundinamarca: 2224, caucaNarinoValle: 2049, restoPais: 1987 } },
];

const formatPrice = (value: number) => `$${new Intl.NumberFormat("es-CO").format(value)}`;

const DaneMilkHistoryBanner = () => {
  const [expanded, setExpanded] = useState(false);
  const [region, setRegion] = useState<RegionKey>("boyacaCundinamarca");

  const chartData = monthlyPrices.map((item) => ({
    month: item.shortMonth,
    price: item.prices[region],
  }));
  const latestPrice = monthlyPrices[monthlyPrices.length - 1].prices[region];

  return (
    <section aria-labelledby="dane-milk-history-title" className="border-b border-primary/15 bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-primary/10 p-3 text-primary">
              <LineChartIcon className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-widest text-primary">Precios en finca · DANE · SIPSA</p>
              <h2 id="dane-milk-history-title" className="font-heading text-xl font-bold text-foreground md:text-2xl">
                Precio de leche cruda en finca · 2026
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                Consulta los promedios mensuales de las cinco macrorregiones lecheras, en pesos colombianos por litro.
                La fuente publica actualmente los datos de enero a octubre de 2026.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Button onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls="dane-milk-history-dashboard">
              {expanded ? "Ocultar histórico" : "Ver histórico 2026"}
              <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
            </Button>
            <Button variant="outline" asChild>
              <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
                Consultar DANE <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        {expanded && (
          <div id="dane-milk-history-dashboard" className="mt-6 overflow-hidden rounded-2xl border border-primary/15 bg-card shadow-soft">
            <div className="flex flex-col gap-4 border-b px-5 py-4 md:flex-row md:items-end md:justify-between">
              <div>
                <label htmlFor="dane-region" className="mb-2 block text-sm font-semibold text-foreground">
                  Macrorregión lechera
                </label>
                <select
                  id="dane-region"
                  value={region}
                  onChange={(event) => setRegion(event.target.value as RegionKey)}
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:w-80"
                >
                  {Object.entries(regions).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </div>
              <div className="md:text-right">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Octubre de 2026</p>
                <p className="font-heading text-2xl font-bold text-primary">{formatPrice(latestPrice)} <span className="text-sm font-medium text-muted-foreground">/ litro</span></p>
              </div>
            </div>

            <div className="px-3 pb-2 pt-6 sm:px-5">
              <div className="h-[320px] w-full" role="img" aria-label={`Evolución mensual del precio de leche en ${regions[region]} durante 2026`}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 10, right: 20, left: 4, bottom: 4 }}>
                    <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} tickLine={false} axisLine={{ stroke: "hsl(var(--border))" }} />
                    <YAxis
                      domain={[1800, 2300]}
                      ticks={[1800, 1900, 2000, 2100, 2200, 2300]}
                      tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                      tickLine={false}
                      axisLine={false}
                      width={58}
                      tickFormatter={(value) => formatPrice(Number(value))}
                    />
                    <Tooltip
                      formatter={(value) => [`${formatPrice(Number(value))} / litro`, regions[region]]}
                      contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "0.75rem", color: "hsl(var(--foreground))" }}
                      labelFormatter={(label) => `${label} de 2026`}
                    />
                    <Line type="monotone" dataKey="price" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4, fill: "hsl(var(--primary))", strokeWidth: 0 }} activeDot={{ r: 6 }} isAnimationActive={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="px-2 text-xs text-muted-foreground">Escala del gráfico: $1.800 a $2.300 por litro. Pasa el cursor o toca un punto para consultar el valor.</p>
            </div>

            <div className="overflow-x-auto px-5 pb-5 pt-4">
              <table className="w-full min-w-[520px] border-collapse text-sm">
                <caption className="mb-3 text-left font-semibold text-foreground">Valores mensuales y boletines oficiales</caption>
                <thead>
                  <tr className="border-y text-left text-muted-foreground">
                    <th scope="col" className="py-3 pr-4 font-medium">Mes</th>
                    <th scope="col" className="py-3 pr-4 font-medium">Precio por litro</th>
                    <th scope="col" className="py-3 font-medium">Documento DANE</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyPrices.map((item) => (
                    <tr key={item.month} className="border-b last:border-0">
                      <th scope="row" className="py-3 pr-4 text-left font-medium">{item.month} de 2026</th>
                      <td className="py-3 pr-4 font-semibold text-primary">{formatPrice(item.prices[region])}</td>
                      <td className="py-3">
                        <a href={item.bulletinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-foreground underline decoration-primary/40 underline-offset-4 hover:text-primary">
                          <FileText className="h-4 w-4" aria-hidden="true" /> Abrir boletín técnico
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Fuente: DANE, SIPSA-L, gráfico 1 de cada boletín técnico. Son precios promedio observados en finca, no cotizaciones en tiempo real ni el precio del Sistema de Pago de Leche Cruda al Productor.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DaneMilkHistoryBanner;

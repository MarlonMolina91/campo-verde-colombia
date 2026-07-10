import { Sprout, Truck, Store, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const roles = [
  {
    icon: Sprout,
    title: "Campesinos",
    description: "Publica tus productos agrícolas directamente, establece tus precios y conecta con compradores de todo el país.",
    color: "primary",
    features: ["Publicación gratuita", "Precios justos", "Pagos seguros"],
    cta: "Vender productos",
  },
  {
    icon: Truck,
    title: "Transportadores",
    description: "Cotiza fletes, optimiza tus rutas y genera ingresos transportando productos del campo a la ciudad.",
    color: "accent",
    features: ["Rutas optimizadas", "Cotizaciones rápidas", "Pagos garantizados"],
    cta: "Ofrecer transporte",
  },
  {
    icon: Store,
    title: "Compradores",
    description: "Accede a productos frescos directo del campo. Mayoristas y clientes finales encuentran lo mejor aquí.",
    color: "secondary",
    features: ["Productos frescos", "Mejores precios", "Entrega confiable"],
    cta: "Comprar ahora",
  },
];

const HowItWorks = () => {
  return (
    <section id="como-funciona" className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-primary/10 text-primary font-medium px-4 py-1.5 rounded-full text-sm mb-4">
            ¿Cómo funciona?
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
            Una plataforma, tres soluciones
          </h2>
          <p className="text-muted-foreground text-lg">
            ConectAgro conecta a todos los actores del comercio agrícola colombiano en un solo lugar.
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {roles.map((role, index) => (
            <div
              key={role.title}
              className="bg-card rounded-2xl p-8 shadow-card hover:shadow-strong transition-all duration-300 hover:-translate-y-1 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                role.color === "primary" ? "bg-primary/10" :
                role.color === "accent" ? "bg-accent/10" :
                "bg-secondary/50"
              }`}>
                <role.icon className={`w-8 h-8 ${
                  role.color === "primary" ? "text-primary" :
                  role.color === "accent" ? "text-accent" :
                  "text-secondary-foreground"
                }`} />
              </div>

              {/* Content */}
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                {role.title}
              </h3>
              <p className="text-muted-foreground mb-6">
                {role.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {role.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary">
                {role.cta}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

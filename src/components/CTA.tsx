import { Button } from "@/components/ui/button";
import { ArrowRight, Sprout } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-foreground/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary-foreground/5 rounded-full translate-x-1/3 translate-y-1/3" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Icon */}
          <div className="w-16 h-16 bg-primary-foreground/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Sprout className="w-8 h-8 text-primary-foreground" />
          </div>

          {/* Content */}
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-6">
            Únete a la revolución del comercio agrícola
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Miles de colombianos ya están transformando la manera de comercializar productos del campo. 
            Sé parte del cambio.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="secondary" size="xl">
              Crear cuenta gratis
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="heroOutline" size="xl">
              Conocer más
            </Button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12 pt-8 border-t border-primary-foreground/20">
            <div className="text-center">
              <p className="font-heading font-bold text-2xl text-primary-foreground">32</p>
              <p className="text-primary-foreground/70 text-sm">Departamentos</p>
            </div>
            <div className="w-px h-8 bg-primary-foreground/20" />
            <div className="text-center">
              <p className="font-heading font-bold text-2xl text-primary-foreground">10,000+</p>
              <p className="text-primary-foreground/70 text-sm">Transacciones</p>
            </div>
            <div className="w-px h-8 bg-primary-foreground/20" />
            <div className="text-center">
              <p className="font-heading font-bold text-2xl text-primary-foreground">98%</p>
              <p className="text-primary-foreground/70 text-sm">Satisfacción</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;

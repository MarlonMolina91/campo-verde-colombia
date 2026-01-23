import { MapPin, Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: 1,
    name: "Café Premium Huila",
    category: "Café",
    price: 45000,
    unit: "kg",
    location: "Huila",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=300&fit=crop",
    seller: "Finca La Esperanza",
  },
  {
    id: 2,
    name: "Aguacate Hass",
    category: "Frutas",
    price: 8500,
    unit: "kg",
    location: "Antioquia",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=300&fit=crop",
    seller: "Asociación Campesina",
  },
  {
    id: 3,
    name: "Plátano Hartón",
    category: "Frutas",
    price: 2800,
    unit: "kg",
    location: "Meta",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop",
    seller: "Finca Los Llanos",
  },
  {
    id: 4,
    name: "Papa Criolla",
    category: "Tubérculos",
    price: 3200,
    unit: "kg",
    location: "Boyacá",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1518977676601-b53f82ber60f?w=400&h=300&fit=crop",
    seller: "Cooperativa Boyacá",
  },
  {
    id: 5,
    name: "Yuca Fresca",
    category: "Tubérculos",
    price: 2100,
    unit: "kg",
    location: "Córdoba",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=300&fit=crop",
    seller: "Finca San José",
  },
  {
    id: 6,
    name: "Mango Tommy",
    category: "Frutas",
    price: 4500,
    unit: "kg",
    location: "Tolima",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=300&fit=crop",
    seller: "Hacienda El Mango",
  },
];

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(price);
};

const FeaturedProducts = () => {
  return (
    <section id="productos" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="inline-block bg-primary/10 text-primary font-medium px-4 py-1.5 rounded-full text-sm mb-4">
              Productos Destacados
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground">
              Frescos del campo colombiano
            </h2>
          </div>
          <Button variant="outline" size="lg">
            Ver todos los productos
          </Button>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                  {product.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-heading font-semibold text-lg text-foreground">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1 text-secondary-foreground">
                    <Star className="w-4 h-4 fill-secondary text-secondary" />
                    <span className="text-sm font-medium">{product.rating}</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-3">
                  {product.seller}
                </p>

                <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
                  <MapPin className="w-4 h-4" />
                  {product.location}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-heading font-bold text-xl text-primary">
                      {formatPrice(product.price)}
                    </span>
                    <span className="text-muted-foreground text-sm">/{product.unit}</span>
                  </div>
                  <Button size="sm">
                    <ShoppingCart className="w-4 h-4" />
                    Agregar
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

import { Button } from "@/components/ui/button";
import { Sprout, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, role, signOut } = useAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
      {/* Colombia stripe */}
      <div className="colombia-stripe" />
      
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Sprout className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-xl text-foreground">ConectAgro</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#inicio" className="text-muted-foreground hover:text-primary transition-colors font-medium">
              Inicio
            </a>
            <a href="#como-funciona" className="text-muted-foreground hover:text-primary transition-colors font-medium">
              Cómo Funciona
            </a>
            <a href="#productos" className="text-muted-foreground hover:text-primary transition-colors font-medium">
              Productos
            </a>
            <a href="#contacto" className="text-muted-foreground hover:text-primary transition-colors font-medium">
              Contacto
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link to={role === "admin" ? "/admin" : "/dashboard"}>
                  <Button variant="ghost">Mi Panel</Button>
                </Link>
                <Button variant="outline" onClick={() => signOut()}>Cerrar Sesión</Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost">Iniciar Sesión</Button>
                </Link>
                <Link to="/register">
                  <Button>Registrarse</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col gap-4">
              <a href="#inicio" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Inicio
              </a>
              <a href="#como-funciona" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Cómo Funciona
              </a>
              <a href="#productos" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Productos
              </a>
              <a href="#contacto" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Contacto
              </a>
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                {user ? (
                  <>
                    <Link to={role === "admin" ? "/admin" : "/dashboard"}>
                      <Button variant="ghost" className="w-full">Mi Panel</Button>
                    </Link>
                    <Button variant="outline" className="w-full" onClick={() => signOut()}>Cerrar Sesión</Button>
                  </>
                ) : (
                  <>
                    <Link to="/login">
                      <Button variant="ghost" className="w-full">Iniciar Sesión</Button>
                    </Link>
                    <Link to="/register">
                      <Button className="w-full">Registrarse</Button>
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

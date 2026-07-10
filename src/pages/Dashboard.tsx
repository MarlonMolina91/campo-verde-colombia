import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sprout, Truck, ShoppingCart, Clock, CheckCircle, XCircle, LogOut, ArrowLeft } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, profile, role, isLoading, isApproved, signOut } = useAuth();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/login");
    }
  }, [user, isLoading, navigate]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const roleIcons = {
    productor: <Sprout className="w-6 h-6" />,
    transportador: <Truck className="w-6 h-6" />,
    comprador: <ShoppingCart className="w-6 h-6" />,
    admin: <Sprout className="w-6 h-6" />,
  };

  const roleLabels = {
    productor: "Productor Agrícola",
    transportador: "Transportador",
    comprador: "Comprador",
    admin: "Administrador",
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Colombia stripe */}
      <div className="colombia-stripe" />

      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Sprout className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-xl">ConectAgro</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Inicio
              </Button>
            </Link>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Welcome Card */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  {role && roleIcons[role]}
                </div>
                <div>
                  <CardTitle className="font-heading text-2xl">
                    ¡Hola, {profile?.nombre_completo}!
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2 mt-1">
                    {role && <Badge variant="secondary">{roleLabels[role]}</Badge>}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Approval Status Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {isApproved ? (
                  <>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Cuenta Aprobada
                  </>
                ) : (
                  <>
                    <Clock className="w-5 h-5 text-yellow-500" />
                    Pendiente de Aprobación
                  </>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isApproved ? (
                <p className="text-muted-foreground">
                  Tu cuenta ha sido verificada. Ya puedes usar todas las funcionalidades de la plataforma.
                </p>
              ) : (
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    Tu registro está siendo revisado por un administrador. Te notificaremos cuando tu cuenta sea aprobada.
                  </p>
                  <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                    <p className="text-sm text-yellow-700 dark:text-yellow-400">
                      Mientras tanto, puedes explorar la plataforma pero no podrás publicar productos ni realizar transacciones.
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Profile Info Card */}
          <Card>
            <CardHeader>
              <CardTitle>Tu Información</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Cédula</p>
                    <p className="font-medium">{profile?.cedula}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Teléfono</p>
                    <p className="font-medium">{profile?.telefono}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Dirección</p>
                  <p className="font-medium">{profile?.direccion}</p>
                </div>
                {(profile?.departamento || profile?.municipio) && (
                  <div className="grid grid-cols-2 gap-4">
                    {profile?.departamento && (
                      <div>
                        <p className="text-sm text-muted-foreground">Departamento</p>
                        <p className="font-medium">{profile.departamento}</p>
                      </div>
                    )}
                    {profile?.municipio && (
                      <div>
                        <p className="text-sm text-muted-foreground">Municipio</p>
                        <p className="font-medium">{profile.municipio}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Coming Soon Features */}
          {isApproved && (
            <Card>
              <CardHeader>
                <CardTitle>Próximamente</CardTitle>
                <CardDescription>Funcionalidades que estarán disponibles pronto</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  {role === "productor" && (
                    <>
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Sprout className="w-5 h-5 text-primary" />
                        <span>Publicar productos agrícolas</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Clock className="w-5 h-5 text-primary" />
                        <span>Gestionar inventario</span>
                      </div>
                    </>
                  )}
                  {role === "transportador" && (
                    <>
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Truck className="w-5 h-5 text-primary" />
                        <span>Cotizar servicios de transporte</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Clock className="w-5 h-5 text-primary" />
                        <span>Ver solicitudes de flete</span>
                      </div>
                    </>
                  )}
                  {role === "comprador" && (
                    <>
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <ShoppingCart className="w-5 h-5 text-primary" />
                        <span>Explorar catálogo de productos</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <Clock className="w-5 h-5 text-primary" />
                        <span>Realizar pedidos</span>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

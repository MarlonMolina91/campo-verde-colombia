import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sprout, Truck, ShoppingCart, ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type UserRole = "productor" | "transportador" | "comprador";

interface FormData {
  email: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
  nombre_completo: string;
  cedula: string;
  telefono: string;
  direccion: string;
  departamento: string;
  municipio: string;
}

const Register = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
    confirmPassword: "",
    role: "productor",
    nombre_completo: "",
    cedula: "",
    telefono: "",
    direccion: "",
    departamento: "",
    municipio: "",
  });

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const roleIcons = {
    productor: <Sprout className="w-8 h-8" />,
    transportador: <Truck className="w-8 h-8" />,
    comprador: <ShoppingCart className="w-8 h-8" />,
  };

  const roleLabels = {
    productor: "Productor Agrícola",
    transportador: "Transportador",
    comprador: "Comprador",
  };

  const roleDescriptions = {
    productor: "Oferta tus productos agrícolas directamente",
    transportador: "Cotiza servicios de transporte y flete",
    comprador: "Compra productos frescos del campo",
  };

  const handleNextStep = () => {
    if (step === 1 && !formData.role) {
      toast({ title: "Selecciona un tipo de usuario", variant: "destructive" });
      return;
    }
    if (step === 2) {
      if (!formData.email || !formData.password || !formData.confirmPassword) {
        toast({ title: "Completa todos los campos", variant: "destructive" });
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        toast({ title: "Las contraseñas no coinciden", variant: "destructive" });
        return;
      }
      if (formData.password.length < 6) {
        toast({ title: "La contraseña debe tener al menos 6 caracteres", variant: "destructive" });
        return;
      }
    }
    setStep((prev) => prev + 1);
  };

  const handlePrevStep = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    if (!formData.nombre_completo || !formData.cedula || !formData.telefono || !formData.direccion) {
      toast({ title: "Completa todos los campos obligatorios", variant: "destructive" });
      return;
    }

    setIsLoading(true);

    try {
      // 1. Create user account
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: window.location.origin,
        },
      });

      if (authError) throw authError;

      if (!authData.user) {
        throw new Error("No se pudo crear el usuario");
      }

      // 2. Create profile
      const { error: profileError } = await supabase.from("profiles").insert({
        user_id: authData.user.id,
        nombre_completo: formData.nombre_completo,
        cedula: formData.cedula,
        telefono: formData.telefono,
        direccion: formData.direccion,
        departamento: formData.departamento || null,
        municipio: formData.municipio || null,
        is_approved: false,
      });

      if (profileError) throw profileError;

      // 3. Assign role
      const { error: roleError } = await supabase.from("user_roles").insert({
        user_id: authData.user.id,
        role: formData.role,
      });

      if (roleError) throw roleError;

      toast({
        title: "¡Registro exitoso!",
        description: "Revisa tu correo para verificar tu cuenta. Un administrador aprobará tu registro pronto.",
      });

      navigate("/login");
    } catch (error: any) {
      console.error("Registration error:", error);
      toast({
        title: "Error en el registro",
        description: error.message || "Ocurrió un error inesperado",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Colombia stripe */}
      <div className="colombia-stripe fixed top-0 left-0 right-0" />

      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <Sprout className="w-7 h-7 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="font-heading text-2xl">Registro en ConectAgro</CardTitle>
          <CardDescription>
            {step === 1 && "Selecciona tu tipo de usuario"}
            {step === 2 && "Crea tu cuenta"}
            {step === 3 && "Completa tu información"}
          </CardDescription>
          {/* Progress indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 w-12 rounded-full transition-colors ${
                  s <= step ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Step 1: Role Selection */}
          {step === 1 && (
            <RadioGroup
              value={formData.role}
              onValueChange={(value) => updateFormData("role", value)}
              className="grid gap-4"
            >
              {(["productor", "transportador", "comprador"] as UserRole[]).map((roleType) => (
                <div key={roleType} className="relative">
                  <RadioGroupItem
                    value={roleType}
                    id={roleType}
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor={roleType}
                    className="flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:bg-muted"
                  >
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                      {roleIcons[roleType]}
                    </div>
                    <div>
                      <p className="font-heading font-semibold">{roleLabels[roleType]}</p>
                      <p className="text-sm text-muted-foreground">{roleDescriptions[roleType]}</p>
                    </div>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          )}

          {/* Step 2: Account Creation */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@correo.com"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  value={formData.password}
                  onChange={(e) => updateFormData("password", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Repite tu contraseña"
                  value={formData.confirmPassword}
                  onChange={(e) => updateFormData("confirmPassword", e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 3: Personal Information */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombre_completo">Nombre Completo *</Label>
                <Input
                  id="nombre_completo"
                  placeholder="Tu nombre completo"
                  value={formData.nombre_completo}
                  onChange={(e) => updateFormData("nombre_completo", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cedula">Cédula de Ciudadanía *</Label>
                <Input
                  id="cedula"
                  placeholder="1234567890"
                  value={formData.cedula}
                  onChange={(e) => updateFormData("cedula", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telefono">Teléfono *</Label>
                <Input
                  id="telefono"
                  placeholder="3001234567"
                  value={formData.telefono}
                  onChange={(e) => updateFormData("telefono", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="direccion">Dirección *</Label>
                <Input
                  id="direccion"
                  placeholder="Tu dirección completa"
                  value={formData.direccion}
                  onChange={(e) => updateFormData("direccion", e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="departamento">Departamento</Label>
                  <Input
                    id="departamento"
                    placeholder="Ej: Antioquia"
                    value={formData.departamento}
                    onChange={(e) => updateFormData("departamento", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="municipio">Municipio</Label>
                  <Input
                    id="municipio"
                    placeholder="Ej: Medellín"
                    value={formData.municipio}
                    onChange={(e) => updateFormData("municipio", e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between gap-4">
            {step > 1 ? (
              <Button variant="outline" onClick={handlePrevStep} disabled={isLoading}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Anterior
              </Button>
            ) : (
              <Link to="/">
                <Button variant="ghost">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Inicio
                </Button>
              </Link>
            )}

            {step < 3 ? (
              <Button onClick={handleNextStep}>
                Siguiente
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Registrando...
                  </>
                ) : (
                  "Completar Registro"
                )}
              </Button>
            )}
          </div>

          {step === 1 && (
            <p className="text-center text-sm text-muted-foreground">
              ¿Ya tienes cuenta?{" "}
              <Link to="/login" className="text-primary hover:underline">
                Inicia sesión
              </Link>
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;

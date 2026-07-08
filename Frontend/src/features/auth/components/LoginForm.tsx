import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Send, Lock } from "lucide-react";
import { loginSchema, type LoginFormValues } from "../schemas/auth.schema";
import { useAuthStore } from "../store/useAuthStore";

export const LoginForm = () => {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  // Iniciar sesión y redirigir al panel de administración
  const onSubmit = async (values: LoginFormValues) => {
    try {
      await login(values);
      navigate("/registerkb");
    } catch (err) {
      setError("password", {
        message: err instanceof Error ? err.message : "No se pudo iniciar sesión",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="relative w-full max-w-sm rounded-3xl bg-background border border-border p-8 sm:p-10 shadow-elegant"
    >
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-gold">
        <Lock className="h-6 w-6 text-charcoal" />
      </div>

      <h1 className="font-serif text-2xl sm:text-3xl mb-6 text-charcoal text-center">
        Acceso administrador
      </h1>

      <label htmlFor="password" className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
        Contraseña
      </label>
      <input
        id="password"
        type="password"
        autoComplete="current-password"
        {...register("password")}
        placeholder="••••••••"
        className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition"
      />

      {errors.password && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {errors.password.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-shimmer mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-gold px-6 py-4 text-sm font-medium text-charcoal shadow-gold hover:shadow-elegant transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none"
      >
        <Send className="h-4 w-4" />
        Iniciar sesión
      </button>
    </form>
  );
};

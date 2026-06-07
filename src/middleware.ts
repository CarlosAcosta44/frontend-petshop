import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Rutas públicas que no requieren autenticación
const publicRoutes = ["/login"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Excluir archivos estáticos y API routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Comprobar si hay token en las cookies (idealmente) o dejar pasar si es client-side auth.
  // Nota: Al usar localStorage, el middleware de Edge no puede leerlo directamente.
  // Sin embargo, podemos proteger la ruta principal y dejar que el cliente valide.
  // Para una protección real de SSR, el token debería estar en cookies.
  
  // Por ahora, como estamos basando auth en localStorage (client-side),
  // el middleware de Next.js no puede bloquear eficazmente sin cookies.
  // Pero lo dejamos preparado por si migramos el token a cookies.
  
  // Redirigir la raíz / a /dashboard o /login
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};

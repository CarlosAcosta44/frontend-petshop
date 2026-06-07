"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { LogOut, User, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  return (
    <header className="h-16 bg-slate-900/40 backdrop-blur-xl border-b border-slate-800/60 flex items-center justify-between px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        {/* Aquí podría ir un buscador o migas de pan (breadcrumbs) */}
        <h2 className="text-lg font-medium text-slate-200 hidden sm:block">Panel de Control</h2>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-200">
          <Bell className="w-5 h-5" />
        </Button>

        <div className="h-8 w-px bg-slate-800/60 mx-1"></div>

        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end hidden sm:flex">
            <span className="text-sm font-medium text-slate-200">
              {user?.first_name} {user?.last_name}
            </span>
            <span className="text-xs text-indigo-400 capitalize">
              {user?.role === "admin" ? "Administrador" : "Empleado"}
            </span>
          </div>
          
          <div className="h-9 w-9 rounded-full bg-slate-800 ring-2 ring-indigo-500/30 flex items-center justify-center overflow-hidden">
            <User className="w-5 h-5 text-slate-400" />
          </div>

          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleLogout}
            className="text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors ml-1"
            title="Cerrar sesión"
          >
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}

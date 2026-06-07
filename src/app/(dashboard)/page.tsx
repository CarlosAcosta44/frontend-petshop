"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { Loader2, DollarSign, Package, TrendingUp, Users } from "lucide-react";

import { StatsCard } from "@/components/dashboard/StatsCard";
import { SalesChart } from "@/components/dashboard/Charts/SalesChart";
import { TopProductsChart } from "@/components/dashboard/Charts/TopProductsChart";

export default function DashboardPage() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-slate-100">Resumen General</h1>
        <p className="text-slate-400">Aquí tienes un vistazo rápido de cómo va el negocio hoy.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Ingresos Totales"
          value="$12,345"
          icon={<DollarSign className="w-6 h-6" />}
          trend="up"
          trendValue="12.5%"
          colorClass="text-emerald-400 bg-emerald-500/10 ring-emerald-500/30 shadow-emerald-500/10"
        />
        <StatsCard
          title="Productos en Stock"
          value="842"
          icon={<Package className="w-6 h-6" />}
          trend="neutral"
          trendValue="0%"
          colorClass="text-indigo-400 bg-indigo-500/10 ring-indigo-500/30 shadow-indigo-500/10"
        />
        <StatsCard
          title="Ventas Mensuales"
          value="345"
          icon={<TrendingUp className="w-6 h-6" />}
          trend="up"
          trendValue="8.2%"
          colorClass="text-purple-400 bg-purple-500/10 ring-purple-500/30 shadow-purple-500/10"
        />
        <StatsCard
          title="Clientes Nuevos"
          value="64"
          icon={<Users className="w-6 h-6" />}
          trend="down"
          trendValue="2.1%"
          colorClass="text-pink-400 bg-pink-500/10 ring-pink-500/30 shadow-pink-500/10"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <SalesChart data={[]} />
        <TopProductsChart data={[]} />
      </div>
    </div>
  );
}

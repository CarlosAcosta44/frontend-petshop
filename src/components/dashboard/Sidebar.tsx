"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Tags,
  Truck,
  ShoppingCart,
  PieChart,
  PawPrint,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Inventario", href: "/products", icon: Package },
  { name: "Categorías", href: "/categories", icon: Tags },
  { name: "Proveedores", href: "/suppliers", icon: Truck },
  { name: "Ventas", href: "/sales", icon: ShoppingCart },
  { name: "Reportes", href: "/reports", icon: PieChart },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col w-64 bg-slate-900/40 backdrop-blur-xl border-r border-slate-800/60 min-h-screen">
      <div className="h-16 flex items-center px-6 border-b border-slate-800/60">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-500/20 p-2 rounded-lg ring-1 ring-indigo-500/30">
            <PawPrint className="w-6 h-6 text-indigo-400" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            PetShop
          </span>
        </div>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-indigo-500/10 text-indigo-400 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] ring-1 ring-indigo-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              )}
            >
              <item.icon
                className={cn(
                  "flex-shrink-0 w-5 h-5 transition-colors",
                  isActive ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300"
                )}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800/60">
        <div className="bg-slate-800/30 rounded-xl p-4 ring-1 ring-white/5">
          <p className="text-xs text-slate-400 text-center">
            PetShop Inventory <br /> v1.0.0 Pro
          </p>
        </div>
      </div>
    </div>
  );
}

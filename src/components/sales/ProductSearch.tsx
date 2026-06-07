"use client";

import { useState } from "react";
import { Search, Plus } from "lucide-react";
import { Product } from "@/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/store/useCartStore";

interface ProductSearchProps {
  products: Product[];
}

export function ProductSearch({ products }: ProductSearchProps) {
  const [query, setQuery] = useState("");
  const addItem = useCartStore((s) => s.addItem);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) && p.stock > 0
  );

  const formatPrice = (price: string | number) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(Number(price));

  return (
    <div className="flex flex-col h-full">
      {/* Search Input */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
        <Input
          placeholder="Buscar producto por nombre..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9 bg-slate-950/50 border-slate-800 focus-visible:ring-indigo-500 text-slate-100 placeholder:text-slate-600"
        />
      </div>

      {/* Products Grid */}
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 ? (
          <div className="h-40 flex items-center justify-center text-slate-500 text-sm">
            {query ? "No se encontraron productos." : "No hay productos disponibles."}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="group flex items-center justify-between gap-3 p-3 rounded-lg bg-slate-900/40 border border-slate-800/60 hover:border-indigo-500/40 hover:bg-slate-800/50 transition-all cursor-pointer"
                onClick={() => addItem(product)}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200 truncate">{product.name}</p>
                  <p className="text-xs text-indigo-400 font-semibold mt-0.5">{formatPrice(product.price)}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge
                      variant="outline"
                      className={
                        product.stock <= product.min_stock
                          ? "text-red-400 border-red-500/20 bg-red-500/10 text-[10px] px-1.5 py-0"
                          : "text-emerald-400 border-emerald-500/20 bg-emerald-500/10 text-[10px] px-1.5 py-0"
                      }
                    >
                      Stock: {product.stock}
                    </Badge>
                  </div>
                </div>
                <Button
                  size="icon"
                  className="h-8 w-8 flex-shrink-0 bg-indigo-600 hover:bg-indigo-500 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    addItem(product);
                  }}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

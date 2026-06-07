"use client";

import { useEffect, useState } from "react";
import { History } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";

import { productService } from "@/services/productService";
import { saleService } from "@/services/saleService";
import { useCartStore } from "@/store/useCartStore";
import { Product } from "@/types";

import { ProductSearch } from "@/components/sales/ProductSearch";
import { Cart } from "@/components/sales/Cart";
import { Button } from "@/components/ui/button";

export default function SalesPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const total = useCartStore((s) => s.total);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await productService.getAll();
        setProducts(response.results ?? (response as any));
      } catch {
        toast.error("Error cargando productos.");
      } finally {
        setIsLoadingProducts(false);
      }
    };
    load();
  }, []);

  const handleCheckout = async () => {
    if (items.length === 0) {
      toast.error("El carrito está vacío.");
      return;
    }

    try {
      setIsProcessing(true);
      await saleService.createSale({
        items: items.map((i) => ({
          product: i.product.id,
          quantity: i.quantity,
          unit_price: Number(i.product.price),
        })),
      });

      toast.success("¡Venta registrada exitosamente!");
      clearCart();

      // Refrescar stock de productos
      const response = await productService.getAll();
      setProducts(response.results ?? (response as any));
    } catch (error: any) {
      const errMsg = error.response?.data?.detail || "Error al procesar la venta.";
      toast.error(errMsg);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col h-full gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-100">Punto de Venta</h1>
          <p className="text-slate-400 mt-1">Selecciona productos del catálogo para registrar una venta.</p>
        </div>
        <Link href="/sales/history">
          <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-slate-100 gap-2">
            <History className="h-4 w-4" />
            Ver Historial
          </Button>
        </Link>
      </div>

      {/* POS Layout: 2 cols */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 flex-1 min-h-0">
        {/* Left: Product catalog */}
        <div className="lg:col-span-3 bg-slate-900/40 backdrop-blur-xl border border-slate-800/60 rounded-2xl p-5 flex flex-col min-h-[500px]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-200">Catálogo de Productos</h2>
            {isLoadingProducts && (
              <span className="text-xs text-slate-500 animate-pulse">Cargando...</span>
            )}
          </div>
          <ProductSearch products={products} />
        </div>

        {/* Right: Cart */}
        <div className="lg:col-span-2 flex flex-col min-h-[500px]">
          <Cart onCheckout={handleCheckout} isProcessing={isProcessing} />
        </div>
      </div>
    </div>
  );
}

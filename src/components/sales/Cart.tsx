"use client";

import { Minus, Plus, Trash2, ShoppingCart, CheckCircle, Loader2 } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface CartProps {
  onCheckout: () => Promise<void>;
  isProcessing: boolean;
}

export function Cart({ onCheckout, isProcessing }: CartProps) {
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const total = useCartStore((s) => s.total);
  const clearCart = useCartStore((s) => s.clearCart);

  const formatPrice = (amount: number) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="flex flex-col h-full bg-slate-900/40 backdrop-blur-xl border border-slate-800/60 rounded-2xl overflow-hidden">
      {/* Cart Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/60">
        <div className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5 text-indigo-400" />
          <h2 className="font-semibold text-slate-200">Carrito</h2>
          {items.length > 0 && (
            <span className="bg-indigo-500/20 text-indigo-400 text-xs font-bold px-2 py-0.5 rounded-full ring-1 ring-indigo-500/30">
              {items.reduce((s, i) => s + i.quantity, 0)} items
            </span>
          )}
        </div>
        {items.length > 0 && (
          <button
            onClick={clearCart}
            className="text-xs text-slate-500 hover:text-red-400 transition-colors"
          >
            Vaciar
          </button>
        )}
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-12">
            <div className="bg-slate-800/50 p-5 rounded-full mb-4">
              <ShoppingCart className="h-8 w-8 text-slate-600" />
            </div>
            <p className="text-sm text-slate-400">El carrito está vacío</p>
            <p className="text-xs text-slate-600 mt-1">Haz clic en un producto para agregarlo</p>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.product.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-800/60"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-200 truncate">{item.product.name}</p>
                <p className="text-xs text-indigo-400">
                  {formatPrice(Number(item.product.price))} c/u
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                  className="h-6 w-6 rounded-md bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-slate-300 transition-colors"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-6 text-center text-sm font-semibold text-slate-200">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                  disabled={item.quantity >= item.product.stock}
                  className="h-6 w-6 rounded-md bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-slate-300 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>

              {/* Subtotal + Delete */}
              <div className="text-right min-w-[70px]">
                <p className="text-sm font-semibold text-slate-200">{formatPrice(item.subtotal)}</p>
              </div>
              <button
                onClick={() => removeItem(item.product.id)}
                className="text-slate-600 hover:text-red-400 transition-colors ml-1"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Cart Footer */}
      {items.length > 0 && (
        <div className="px-5 py-4 border-t border-slate-800/60 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-slate-400 text-sm">Subtotal</span>
            <span className="text-slate-300 font-medium">{formatPrice(total())}</span>
          </div>
          <Separator className="bg-slate-800" />
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-slate-100">Total</span>
            <span className="text-xl font-bold text-indigo-400">{formatPrice(total())}</span>
          </div>
          <Button
            onClick={onCheckout}
            disabled={isProcessing}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold shadow-lg shadow-indigo-900/30 h-12 text-base"
          >
            {isProcessing ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Procesando...
              </>
            ) : (
              <>
                <CheckCircle className="mr-2 h-5 w-5" />
                Confirmar Venta
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}

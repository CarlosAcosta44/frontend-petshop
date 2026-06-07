"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ReceiptText, ChevronDown } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";

import { saleService } from "@/services/saleService";
import { Sale } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function SalesHistoryPage() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    const load = async () => {
      try {
        const response = await saleService.getSales();
        setSales(response.results ?? (response as any));
      } catch {
        toast.error("Error cargando historial de ventas.");
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  const formatDate = (dateStr: string) =>
    new Intl.DateTimeFormat("es-CO", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(dateStr));

  const formatPrice = (price: string | number) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(Number(price));

  // Paginación
  const totalPages = Math.ceil(sales.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentSales = sales.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/sales">
          <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-200 hover:bg-slate-800">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-slate-100">Historial de Ventas</h1>
          <p className="text-slate-400 mt-1">Registro de todas las transacciones realizadas.</p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-4 backdrop-blur-xl">
          <p className="text-xs text-slate-400">Total de Ventas</p>
          <p className="text-2xl font-bold text-slate-100 mt-1">{sales.length}</p>
        </div>
        <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-4 backdrop-blur-xl">
          <p className="text-xs text-slate-400">Ingresos Totales</p>
          <p className="text-2xl font-bold text-indigo-400 mt-1">
            {formatPrice(sales.reduce((acc, s) => acc + Number(s.total), 0))}
          </p>
        </div>
        <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-4 backdrop-blur-xl">
          <p className="text-xs text-slate-400">Venta Promedio</p>
          <p className="text-2xl font-bold text-purple-400 mt-1">
            {sales.length > 0
              ? formatPrice(sales.reduce((acc, s) => acc + Number(s.total), 0) / sales.length)
              : formatPrice(0)}
          </p>
        </div>
      </div>

      {/* Sales Table */}
      {isLoading ? (
        <div className="h-48 flex items-center justify-center bg-slate-900/20 rounded-xl border border-slate-800/60">
          <p className="text-slate-400 animate-pulse">Cargando historial...</p>
        </div>
      ) : sales.length === 0 ? (
        <div className="h-48 flex flex-col items-center justify-center bg-slate-900/20 rounded-xl border border-slate-800/60 border-dashed">
          <ReceiptText className="h-10 w-10 text-slate-600 mb-3" />
          <p className="text-slate-400">No hay ventas registradas aún.</p>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-800/60 bg-slate-900/40 backdrop-blur-xl overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-950/50">
              <TableRow className="border-slate-800/60 hover:bg-transparent">
                <TableHead className="text-slate-400">ID</TableHead>
                <TableHead className="text-slate-400">Fecha</TableHead>
                <TableHead className="text-slate-400">Vendedor</TableHead>
                <TableHead className="text-slate-400">Items</TableHead>
                <TableHead className="text-slate-400">Total</TableHead>
                <TableHead className="text-slate-400 w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentSales.map((sale) => (
                <>
                  <TableRow
                    key={sale.id}
                    className="border-slate-800/60 hover:bg-slate-800/30 cursor-pointer transition-colors"
                    onClick={() => setExpandedId(expandedId === sale.id ? null : sale.id)}
                  >
                    <TableCell className="font-mono text-slate-400 text-xs">#{sale.id}</TableCell>
                    <TableCell className="text-slate-300 text-sm">{formatDate(sale.created_at)}</TableCell>
                    <TableCell className="text-slate-300 text-sm">{sale.created_by_name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-indigo-400 border-indigo-500/20 bg-indigo-500/10">
                        {sale.items.length} {sale.items.length === 1 ? "item" : "items"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-emerald-400 font-semibold">{formatPrice(sale.total)}</TableCell>
                    <TableCell>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-500 transition-transform ${expandedId === sale.id ? "rotate-180" : ""}`}
                      />
                    </TableCell>
                  </TableRow>

                  {/* Expanded Detail */}
                  {expandedId === sale.id && (
                    <TableRow key={`${sale.id}-detail`} className="border-slate-800/60 bg-slate-950/30 hover:bg-slate-950/30">
                      <TableCell colSpan={6} className="p-0">
                        <div className="px-6 py-4 space-y-2">
                          <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">Detalle de productos</p>
                          {sale.items.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between py-1.5 border-b border-slate-800/40 last:border-0">
                              <span className="text-sm text-slate-300">{item.product_name}</span>
                              <div className="flex items-center gap-6 text-sm">
                                <span className="text-slate-500">{item.quantity} × {formatPrice(item.unit_price)}</span>
                                <span className="text-slate-200 font-medium w-24 text-right">{formatPrice(item.subtotal)}</span>
                              </div>
                            </div>
                          ))}
                          {sale.notes && (
                            <p className="text-xs text-slate-500 mt-2 italic">Nota: {sale.notes}</p>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-slate-400 pt-2">
          <div>
            Mostrando {startIndex + 1} a {Math.min(startIndex + itemsPerPage, sales.length)} de {sales.length} ventas
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="bg-transparent border-slate-800 text-slate-300 hover:bg-slate-800"
            >
              Anterior
            </Button>
            <span>Página {currentPage} de {totalPages}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="bg-transparent border-slate-800 text-slate-300 hover:bg-slate-800"
            >
              Siguiente
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

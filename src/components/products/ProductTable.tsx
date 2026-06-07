"use client";

import { useState } from "react";
import { MoreHorizontal, Pencil, Trash2, AlertTriangle } from "lucide-react";

import { Product } from "@/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

export function ProductTable({ products, onEdit, onDelete }: ProductTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Lógica de paginación simple
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = products.slice(startIndex, startIndex + itemsPerPage);

  const formatPrice = (price: string | number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(Number(price));
  };

  return (
    <div className="space-y-4">
      <div className="rounded-md border border-slate-800/60 bg-slate-900/40 backdrop-blur-xl overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-950/50">
            <TableRow className="border-slate-800/60 hover:bg-transparent">
              <TableHead className="text-slate-400">ID</TableHead>
              <TableHead className="text-slate-400">Nombre</TableHead>
              <TableHead className="text-slate-400">Precio</TableHead>
              <TableHead className="text-slate-400">Stock</TableHead>
              <TableHead className="text-slate-400 text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentProducts.length === 0 ? (
              <TableRow className="border-slate-800/60 hover:bg-slate-800/30">
                <TableCell colSpan={5} className="h-24 text-center text-slate-500">
                  No hay productos en el inventario.
                </TableCell>
              </TableRow>
            ) : (
              currentProducts.map((product) => (
                <TableRow
                  key={product.id}
                  className="border-slate-800/60 hover:bg-slate-800/30 transition-colors"
                >
                  <TableCell className="font-medium text-slate-300">
                    #{product.id}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-slate-200">{product.name}</span>
                      {product.description && (
                        <span className="text-xs text-slate-500 truncate max-w-[200px]">
                          {product.description}
                        </span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-300">
                    {formatPrice(product.price)}
                  </TableCell>
                  <TableCell>
                    {product.stock <= product.min_stock ? (
                      <Badge variant="destructive" className="bg-red-500/10 text-red-400 ring-1 ring-red-500/20 hover:bg-red-500/20 gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        {product.stock} (Bajo)
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-emerald-400 border-emerald-500/20 bg-emerald-500/10">
                        {product.stock}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0 text-slate-400 hover:text-slate-200 hover:bg-slate-800">
                          <span className="sr-only">Abrir menú</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-slate-900 border-slate-800 text-slate-200">
                        <DropdownMenuItem 
                          onClick={() => onEdit(product)}
                          className="hover:bg-slate-800 cursor-pointer focus:bg-slate-800 focus:text-slate-100"
                        >
                          <Pencil className="mr-2 h-4 w-4 text-indigo-400" />
                          <span>Editar</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => onDelete(product.id)}
                          className="hover:bg-red-500/10 cursor-pointer focus:bg-red-500/10 focus:text-red-400 text-red-400"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          <span>Eliminar</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Controles de Paginación */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-slate-400 pt-2">
          <div>
            Mostrando {startIndex + 1} a {Math.min(startIndex + itemsPerPage, products.length)} de {products.length} productos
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
            <span className="px-2">
              Página {currentPage} de {totalPages}
            </span>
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

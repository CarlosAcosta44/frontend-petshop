"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { Product } from "@/types";

const productSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio"),
  description: z.string().optional(),
  price: z.preprocess(
    (val) => Number(val),
    z.number().min(0.01, "El precio debe ser mayor a 0")
  ),
  stock: z.preprocess(
    (val) => Number(val),
    z.number().min(0, "El stock no puede ser negativo")
  ),
  min_stock: z.preprocess(
    (val) => Number(val),
    z.number().min(0, "El stock mínimo no puede ser negativo")
  ),
  category: z.string().optional().nullable(),
});

type ProductFormValues = z.infer<typeof productSchema>;

type ProductPayload = Omit<Partial<Product>, 'id' | 'category'> & { category?: number | null };

interface ProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: Product | null;
  onSubmit: (data: ProductPayload) => Promise<void>;
  isLoading?: boolean;
}

export function ProductDialog({
  open,
  onOpenChange,
  product,
  onSubmit,
  isLoading,
}: ProductDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      stock: 0,
      min_stock: 5,
      category: "",
    },
  });

  useEffect(() => {
    if (product) {
      reset({
        name: product.name,
        description: product.description || "",
        price: Number(product.price),
        stock: product.stock,
        min_stock: product.min_stock,
        category: product.category ? String(product.category) : "",
      });
    } else {
      reset({
        name: "",
        description: "",
        price: 0,
        stock: 0,
        min_stock: 5,
        category: "",
      });
    }
  }, [product, reset, open]);

  const handleFormSubmit = async (values: ProductFormValues) => {
    const payload: ProductPayload = {
      name: values.name,
      description: values.description,
      price: values.price,
      stock: values.stock,
      min_stock: values.min_stock,
    };
    
    if (values.category && values.category.trim() !== "") {
      payload.category = Number(values.category);
    } else {
      payload.category = null;
    }

    await onSubmit(payload);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-slate-900 border-slate-800 text-slate-100 sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {product ? "Editar Producto" : "Nuevo Producto"}
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            {product
              ? "Modifica los detalles del producto seleccionado."
              : "Ingresa los detalles para agregar un nuevo producto al inventario."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-slate-300">Nombre</Label>
            <Input
              id="name"
              {...register("name")}
              className="bg-slate-950 border-slate-800 focus-visible:ring-indigo-500"
            />
            {errors.name && (
              <p className="text-xs text-red-400">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-slate-300">Descripción</Label>
            <Textarea
              id="description"
              {...register("description")}
              className="bg-slate-950 border-slate-800 focus-visible:ring-indigo-500 resize-none"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price" className="text-slate-300">Precio ($)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                {...register("price")}
                className="bg-slate-950 border-slate-800 focus-visible:ring-indigo-500"
              />
              {errors.price && (
                <p className="text-xs text-red-400">{errors.price.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="category" className="text-slate-300">Categoría (ID)</Label>
              <Input
                id="category"
                placeholder="Opcional"
                {...register("category")}
                className="bg-slate-950 border-slate-800 focus-visible:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="stock" className="text-slate-300">Stock Actual</Label>
              <Input
                id="stock"
                type="number"
                {...register("stock")}
                className="bg-slate-950 border-slate-800 focus-visible:ring-indigo-500"
              />
              {errors.stock && (
                <p className="text-xs text-red-400">{errors.stock.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="min_stock" className="text-slate-300">Stock Mínimo</Label>
              <Input
                id="min_stock"
                type="number"
                {...register("min_stock")}
                className="bg-slate-950 border-slate-800 focus-visible:ring-indigo-500"
              />
              {errors.min_stock && (
                <p className="text-xs text-red-400">{errors.min_stock.message}</p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="bg-transparent border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-slate-100"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-900/20"
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {product ? "Guardar Cambios" : "Crear Producto"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

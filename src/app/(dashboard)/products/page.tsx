"use client";

import { useEffect, useState } from "react";
import { Plus, PackageSearch, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { ProductTable } from "@/components/products/ProductTable";
import { ProductDialog } from "@/components/products/ProductDialog";
import { productService } from "@/services/productService";
import { Product } from "@/types";

type ProductPayload = Omit<Partial<Product>, 'id' | 'category'> & { category?: number | null };


export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Dialog State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Fetch initial data
  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const response = await productService.getAll();
      // getAll returns a PaginatedResponse, extract results
      setProducts(response.results ?? (response as any));
    } catch (error) {
      console.error("Error cargando productos:", error);
      toast.error("No se pudieron cargar los productos.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handlers
  const handleCreateNew = () => {
    setSelectedProduct(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("¿Estás seguro de eliminar este producto?")) return;
    
    try {
      await productService.delete(id);
      toast.success("Producto eliminado.");
      fetchProducts();
    } catch (error) {
      console.error(error);
      toast.error("Error al eliminar el producto.");
    }
  };

  const handleSubmit = async (data: ProductPayload) => {
    try {
      setIsSaving(true);
      if (selectedProduct) {
        // Edit mode
        await productService.update(selectedProduct.id, data);
        toast.success("Producto actualizado exitosamente.");
      } else {
        // Create mode — use FormData for multipart support
        const formData = new FormData();
        Object.entries(data).forEach(([k, v]) => {
          if (v !== null && v !== undefined && v !== "") formData.append(k, String(v));
        });
        await productService.create(formData);
        toast.success("Producto creado exitosamente.");
      }
      setIsDialogOpen(false);
      fetchProducts();
    } catch (error: any) {
      console.error(error);
      const errMsg = error.response?.data?.detail || "Ocurrió un error al guardar.";
      toast.error(errMsg);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-100">Inventario</h1>
          <p className="text-slate-400 mt-1">Gestiona todos los productos de la tienda.</p>
        </div>
        <Button 
          onClick={handleCreateNew}
          className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-900/20"
        >
          <Plus className="mr-2 h-4 w-4" />
          Nuevo Producto
        </Button>
      </div>

      {/* Content */}
      <div className="relative">
        {isLoading ? (
          <div className="h-64 flex flex-col items-center justify-center bg-slate-900/20 rounded-lg border border-slate-800/60 backdrop-blur-sm">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-4" />
            <p className="text-slate-400">Cargando inventario...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center bg-slate-900/20 rounded-lg border border-slate-800/60 border-dashed">
            <div className="bg-slate-800/50 p-4 rounded-full mb-4">
              <PackageSearch className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-200">Inventario Vacío</h3>
            <p className="text-sm text-slate-500 max-w-sm text-center mt-1">
              Aún no tienes productos registrados. Haz clic en "Nuevo Producto" para empezar.
            </p>
          </div>
        ) : (
          <ProductTable 
            products={products} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
          />
        )}
      </div>

      {/* Modal */}
      <ProductDialog 
        open={isDialogOpen} 
        onOpenChange={setIsDialogOpen}
        product={selectedProduct}
        onSubmit={handleSubmit}
        isLoading={isSaving}
      />
    </div>
  );
}

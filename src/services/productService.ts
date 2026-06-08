import api from "@/lib/api";
import { Product, PaginatedResponse } from "@/types";

export interface ProductFilters {
  page?: number;
  page_size?: number;
  search?: string;
  category?: number;
  is_active?: boolean;
  ordering?: string;
}

export const productService = {
  getAll: async (filters: ProductFilters = {}): Promise<PaginatedResponse<Product>> => {
    const { data } = await api.get<PaginatedResponse<Product>>("/products/", { params: filters });
    return data;
  },

  getById: async (id: number): Promise<Product> => {
    const { data } = await api.get<Product>(`/products/${id}/`);
    return data;
  },

  getLowStock: async (): Promise<Product[]> => {
    const { data } = await api.get<Product[]>("/products/low-stock/");
    return data;
  },

  create: async (product: FormData): Promise<Product> => {
    const { data } = await api.post<Product>("/products/", product, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  },

  update: async (id: number, product: FormData | Record<string, any>): Promise<Product> => {
    const { data } = await api.patch<Product>(`/products/${id}/`, product);
    return data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/products/${id}/`);
  },
};

import api from "@/lib/api";
import { Sale, SaleItem, PaginatedResponse } from "@/types";

export interface CreateSalePayload {
  notes?: string;
  items: {
    product: number;
    quantity: number;
    unit_price: number;
  }[];
}

export const saleService = {
  getSales: async (): Promise<PaginatedResponse<Sale>> => {
    const { data } = await api.get<PaginatedResponse<Sale>>("/sales/");
    return data;
  },

  getSaleById: async (id: number): Promise<Sale> => {
    const { data } = await api.get<Sale>(`/sales/${id}/`);
    return data;
  },

  createSale: async (payload: CreateSalePayload): Promise<Sale> => {
    const { data } = await api.post<Sale>("/sales/", payload);
    return data;
  },
};

import api from "@/lib/api";
import { DashboardStats, SalesByMonth, TopProduct } from "@/types";

export const reportService = {
  getDashboardStats: async (): Promise<DashboardStats> => {
    const { data } = await api.get<DashboardStats>("/reports/dashboard/");
    return data;
  },

  getSalesByMonth: async (): Promise<SalesByMonth[]> => {
    const { data } = await api.get<SalesByMonth[]>("/reports/sales-by-month/");
    return data;
  },

  getTopProducts: async (): Promise<TopProduct[]> => {
    const { data } = await api.get<TopProduct[]>("/reports/top-products/");
    return data;
  },

  getStockValue: async (): Promise<{ total_value: string }> => {
    const { data } = await api.get<{ total_value: string }>("/reports/stock-value/");
    return data;
  },
};
